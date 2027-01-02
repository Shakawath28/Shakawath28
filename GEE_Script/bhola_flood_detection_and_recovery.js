// =====================================================================
// Flood Detection and Recovery Assessment, Bhola District, Bangladesh
// Part A: flood detection with Sentinel-1 (May vs June 2025)
// Part B: recovery with VIIRS night-time lights, and OLS regression
//
// Paste this script into the Google Earth Engine Code Editor and press Run.
// =====================================================================


// #####################################################################
// PART A: FLOOD DETECTION
// #####################################################################

// ---------------------------
// 1. Study area
// ---------------------------
// Public district boundary (FAO GAUL 2015), so no private asset is needed.
// To use your own boundary, replace "aoi" with your FeatureCollection.
var aoi = ee.FeatureCollection('FAO/GAUL/2015/level2')
  .filter(ee.Filter.eq('ADM0_NAME', 'Bangladesh'))
  .filter(ee.Filter.eq('ADM2_NAME', 'Bhola'));
print('Study area (must contain 1 feature):', aoi);

var Bhola = aoi.geometry();
Map.centerObject(Bhola, 10);
Map.addLayer(Bhola, {color: 'red'}, 'Bhola', false);

// ---------------------------
// 2. Load Sentinel-1 and reduce speckle
// ---------------------------
var SMOOTHING_RADIUS = 50; // meters

// Smooth each image first, so that single noisy pixels
// do not control the minimum composite in step 3.
function smooth(image) {
  return image.focalMean(SMOOTHING_RADIUS, 'circle', 'meters');
}

var s1 = ee.ImageCollection('COPERNICUS/S1_GRD')
  .filter(ee.Filter.eq('instrumentMode', 'IW'))
  .filter(ee.Filter.listContains('transmitterReceiverPolarisation', 'VV'))
  .filter(ee.Filter.listContains('transmitterReceiverPolarisation', 'VH'))
  .filter(ee.Filter.eq('orbitProperties_pass', 'DESCENDING'))
  .filter(ee.Filter.eq('resolution_meters', 10))
  .filterBounds(Bhola)
  .select(['VV', 'VH']);

// ---------------------------
// 3. Images before and after the flood
// ---------------------------
// The end date in filterDate is not included, so use the first day
// of the next month to cover the whole month.
var beforeCol = s1.filterDate('2025-05-01', '2025-06-01');
var afterCol  = s1.filterDate('2025-06-01', '2025-07-01');
print('Number of images before the flood:', beforeCol.size());
print('Number of images after the flood:', afterCol.size());

// Before: median = normal condition.
// After: minimum = largest flood extent, because water looks dark in radar.
var before = beforeCol.map(smooth).median().clip(Bhola);
var after  = afterCol.map(smooth).min().clip(Bhola);

// ---------------------------
// 4. Flood mask from the VV and VH ratio
// ---------------------------
// Backscatter is in dB (negative values). A ratio above 1 means the
// surface became darker. The 1.25 threshold follows the UN-SPIDER practice.
var VH_THRESHOLD = 1.25;
var VV_THRESHOLD = 1.2;

var ratioVH = after.select('VH').divide(before.select('VH'));
var ratioVV = after.select('VV').divide(before.select('VV'));
var floodRaw = ratioVH.gt(VH_THRESHOLD).and(ratioVV.gt(VV_THRESHOLD));

// ---------------------------
// 5. Clean the flood mask
// ---------------------------
// Remove permanent water. Two datasets are combined, because clouds can
// hide parts of the rivers in the Landsat-based JRC data:
// - ESA WorldCover 2021, class 80 (permanent water, from Sentinel-1 and 2)
// - JRC Global Surface Water (water for 10 or more months a year)
var worldCoverWater = ee.ImageCollection('ESA/WorldCover/v200').first()
  .select('Map').unmask(80).eq(80); // no data = open sea, so it counts as water
var jrcWater = ee.Image('JRC/GSW1_4/GlobalSurfaceWater')
  .select('seasonality').unmask(0).gte(10);
var permanentWater = worldCoverWater.or(jrcWater);
var flooded = floodRaw.and(permanentWater.not());
flooded = flooded.updateMask(flooded);
var floodedOverview = flooded; // used only to draw the zoomed-out map

// Remove very small patches (fewer than 8 connected pixels).
flooded = flooded.updateMask(flooded.connectedPixelCount(25).gte(8));

Map.addLayer(ratioVH, {min: 0, max: 2}, 'VH ratio', false);
Map.addLayer(ratioVV, {min: 0, max: 2}, 'VV ratio', false);
Map.addLayer(permanentWater.selfMask().clip(Bhola), {palette: ['08306b']}, 'Permanent water', false);
// Earth Engine calculates map layers at the zoom level of the screen, not at 10 m.
// When zoomed out, the small-patch filter hides almost all flooded areas.
// - Overview layer: no small-patch filter, for an approximate zoomed-out view.
// - Final layer: turn it on and zoom in to level 14 or more to see it correctly.
// The area in step 6 and the export in step 7 always use 10 m pixels.
Map.addLayer(floodedOverview, {palette: ['0000FF']}, 'Flooded area (overview, approximate)');
Map.addLayer(flooded, {palette: ['FF00FF']}, 'Flooded area (final, zoom in to 14+)', false);

// ---------------------------
// 6. Flooded area
// ---------------------------
var floodedArea = flooded.multiply(ee.Image.pixelArea()).rename('area')
  .reduceRegion({
    reducer: ee.Reducer.sum(),
    geometry: Bhola,
    scale: 10,
    maxPixels: 1e13,
    tileScale: 4
  });
var floodedArea_km2 = ee.Number(floodedArea.get('area')).divide(1e6);
print('Total flooded area (km2):', floodedArea_km2);

// ---------------------------
// 7. Export the flood map
// ---------------------------
Export.image.toDrive({
  image: flooded.toByte(),
  description: 'Bhola_Flood_VV_VH_June2025',
  scale: 10,
  region: Bhola,
  maxPixels: 1e13
});


// #####################################################################
// PART B: FLOOD RECOVERY
// #####################################################################

// ==========================================
// 8. Process NASA VNP46A2 NTL Data
// ==========================================
var ntlCol = ee.ImageCollection("NASA/VIIRS/002/VNP46A2")
  .select('Gap_Filled_DNB_BRDF_Corrected_NTL');

// Helper function to calculate mean NTL for a specific time window
function getMeanNTL(start, end) {
  return ntlCol.filterDate(start, end).mean().clip(Bhola);
}

// Define the three temporal windows for the flood event
var pre  = getMeanNTL('2025-01-01', '2025-06-01'); // Baseline, ends before the June flood
var post = getMeanNTL('2025-08-01', '2025-11-01'); // Immediate aftermath
var rec  = getMeanNTL('2026-01-01', '2026-04-01'); // Recovery period

// Calculate NTL Recovery Index: (Recovery - Post-flood) / Pre-flood
// An offset of 0.1 is added to the denominator to prevent division by zero errors
var ntlRecoveryAll = rec.subtract(post)
  .divide(pre.add(0.1))
  .rename('NTL_Recovery');

// Remove the rivers. This dataset also has values over water, and the
// district boundary includes rivers. A 500 m night-light pixel is kept
// only if at least half of it is land.
var MIN_LAND_SHARE = 0.5;
var ntlProjection = ntlCol.first().projection();
var landShare = permanentWater.not()
  .reduceResolution({reducer: ee.Reducer.mean(), maxPixels: 4096})
  .reproject(ntlProjection);
var landMask = landShare.gte(MIN_LAND_SHARE);

// Keep the original 500 m pixels, so the map looks the same at every zoom level.
var ntlRecovery = ntlRecoveryAll
  .reproject(ntlProjection)
  .updateMask(landMask);


// ==========================================
// 9. Process Independent Variables (X)
// ==========================================

// Variable 1: Population (WorldPop 2020, people per 100 m pixel)
var pop = ee.ImageCollection("WorldPop/GP/100m/pop")
  .filter(ee.Filter.eq('country', 'BGD'))
  .filter(ee.Filter.eq('year', 2020))
  .mean();
var popDensity = pop.rename('PopDensity').clip(Bhola);

// Variable 2: Wealth Index (Meta RWI)
// Note: We keep this as a FeatureCollection of points. We will extract the 'rwi' 
// property directly during the sampling phase instead of converting it to an image.
var rwi = ee.FeatureCollection("projects/sat-io/open-datasets/facebook/relative_wealth_index")
  .filterBounds(Bhola);

// Variable 3: Road Density (GHSL)
var ghsl = ee.ImageCollection("JRC/GHSL/P2023A/GHS_BUILT_C").first();
// Value 5 represents Road surfaces / Open spaces in this dataset
// Average the 10 m pixels when the data is used at 100 m. Without this step,
// most roads are skipped and the road density is 0 almost everywhere.
var roads = ghsl.select('built_characteristics').eq(5)
  .reduceResolution({reducer: ee.Reducer.mean(), maxPixels: 1024});
// Calculate the mean density of roads within a 500-meter circular kernel
var roadDensity = roads.reduceNeighborhood({
  reducer: ee.Reducer.mean(),
  kernel: ee.Kernel.circle(500, 'meters'),
}).rename('RoadDensity').clip(Bhola);


// ==========================================
// 10. Data Sampling & Preparation
// ==========================================

// Create a multi-band image (stack) of the raster variables
// Note: Wealth is excluded here because it will be pulled from the RWI points directly
var stack = ntlRecovery
  .addBands(popDensity)
  .addBands(roadDensity)
  // Light levels in the three periods, to check later if very dark places
  // (where the index is mostly noise) affect the result.
  .addBands(pre.rename('NTL_Pre'))
  .addBands(post.rename('NTL_Post'))
  .addBands(rec.rename('NTL_Rec'));

// Sample the raster stack at the exact locations of the RWI wealth points
var regressionData = stack.sampleRegions({
  collection: rwi,       // Use the RWI point locations as anchors
  properties: ['rwi'],   // Extract the raw wealth score directly from the point data
  scale: 100,            // Sample at 100m resolution (matches WorldPop)
  geometries: true       // Keep spatial coordinates for potential spatial analysis later
}).map(function(f) {
  // Add a 'constant' column filled with 1s. This is required by the OLS regression
  // algorithm to calculate the Y-intercept (β0).
  return f.set('constant', 1);
}).filter(ee.Filter.notNull(['NTL_Recovery', 'PopDensity', 'rwi', 'RoadDensity'])); 
// Drop any row that contains missing data to ensure the regression runs smoothly


// ==========================================
// 11. Ordinary Least Squares (OLS) Regression
// ==========================================

// Run Linear Regression: NTL_Recovery ~ PopDensity + rwi + RoadDensity
var result = regressionData.reduceColumns({
  reducer: ee.Reducer.linearRegression({numX: 4, numY: 1}),
  // The order here is critical: [X1, X2, X3, X4, Y]
  selectors: ['constant', 'PopDensity', 'rwi', 'RoadDensity', 'NTL_Recovery']
});


// ==========================================
// 12. Output & Visualization
// ==========================================

// Extract the calculated coefficients matrix and transpose it for easier reading
var coefficients = ee.Array(result.get('coefficients')).transpose();

print('--- Regression Results ---');
print('Number of sample points:', regressionData.size());
print('Sample points with a road density above 0:', regressionData.filter(ee.Filter.gt('RoadDensity', 0)).size());
print('RMS residual:', ee.Array(result.get('residuals')).get([0]));
print('Intercept (β0):', coefficients.get([0,0]));
print('PopDensity Coeff (β1):', coefficients.get([0,1]));
print('Wealth (RWI) Coeff (β2):', coefficients.get([0,2])); 
print('RoadDensity Coeff (β3):', coefficients.get([0,3]));

// Add raster layers to the map for visual inspection
// They are off at first, so that they do not cover the flood map.
Map.addLayer(ntlRecovery, {min: -0.5, max: 0.5, palette: ['b2182b', 'f7f7f7', '2166ac']}, 'NTL Recovery Index (land only)', false);
Map.addLayer(popDensity, {min: 0, max: 50, palette: ['white', 'purple']}, 'Population Density', false);
// (Wealth image is no longer visualized here as it remains a point collection)


// ==========================================
// 13. Data Export
// ==========================================
// Export the final compiled data table to Google Drive for external analysis (e.g., Python/R)
Export.table.toDrive({
  collection: regressionData,
  description: 'Bhola_SocioEconomic_Recovery_Table',
  fileFormat: 'CSV'
});

// Export the recovery index itself (real values, land only).
Export.image.toDrive({
  image: ntlRecovery.toFloat(),
  description: 'Bhola_NTL_Recovery_Index',
  region: Bhola,
  scale: 500,
  maxPixels: 1e13
});
