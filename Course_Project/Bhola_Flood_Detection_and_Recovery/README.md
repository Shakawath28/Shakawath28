# Flood Detection and Recovery Assessment, Bhola District

**Aim:** map flooding in Bhola in June 2025 and see how recovery relates to population, wealth and roads.

## Method

1. **Flood detection:** smooth the Sentinel-1 VV and VH images, then compare the May 2025 median with the June 2025 minimum (ratio thresholds: VH 1.25, VV 1.2). Permanent water and very small patches are removed.
2. **Recovery index:** compare VIIRS night-time lights before the flood, after it, and in early 2026. Pixels that are less than half land are removed.
3. **Regression:** relate the recovery index to population density, relative wealth and road density (OLS).

## Results

![Flooded share and night-light recovery index in Bhola District](flood_and_recovery_maps.png)

### Flood, June 2025

- **Detected flooded area: about 221 km².**
- About three quarters of it lies in the south, between 22.0°N and 22.4°N.
- The result comes from 10 images in May and 4 images in June 2025.

### Recovery

Recovery index = (January–March 2026 − August–October 2025) ÷ (January–May 2025 + 0.1). A value above 0 means the lights became brighter again.

- The index is above 0 at 120 of 284 sample points (42%), and the median is −0.03. Most places had not become brighter again by early 2026.
- Wealthier places recovered slightly more, but this relation is weak. It is no longer clear when the two most densely populated points are left out.
- Population shows no clear relation with recovery.

| Factor | Coefficient | 95% confidence interval |
|---|---|---|
| Relative wealth index | 0.091 | 0.006 to 0.175 |
| Population (per person in a 100 m pixel) | 0.002 | −0.003 to 0.008 |

OLS regression, n = 284, R² = 0.05, robust (HC3) intervals. Road density is left out because it was above 0 at only 16 points.

**Data:** [recovery_sample_points.csv](recovery_sample_points.csv)

## Data

| Data | Source |
|---|---|
| Radar images | Sentinel-1 GRD |
| Permanent water | ESA WorldCover 2021, JRC Global Surface Water |
| District boundary | FAO GAUL 2015 |
| Night-time lights | NASA VIIRS VNP46A2 |
| Population | WorldPop |
| Wealth | Meta Relative Wealth Index |
| Roads | GHSL built-up characteristics |

## Limitations

- Night-time lights also change with the seasons, not only with flood recovery.
- Flooded rice fields and tidal water can look like flood water in radar images, so the flooded area may be too high.
- The flood map has not been checked against field data.
- Most of rural Bhola is very dark at night, so small changes in light can move the index a lot.

## Links

- [Code in this repository](../../GEE_Script/bhola_flood_detection_and_recovery.js)
- [Open in Google Earth Engine (older version)](https://code.earthengine.google.com/a736dae1a2ceb0be35d2c5e9e64346e9)
- [Report (PDF)](https://github.com/user-attachments/files/26639454/Assignment_9.Shakawat_Hossain.pdf)
