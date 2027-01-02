# Flood Detection and Recovery Assessment, Bhola District

**Aim:** map flooding in Bhola in June 2025 and see how recovery relates to population, wealth and roads.

## Method

1. **Flood detection:** smooth the Sentinel-1 VV and VH images, then compare the May 2025 median with the June 2025 minimum (ratio thresholds: VH 1.25, VV 1.2). Permanent water and very small patches are removed.
2. **Recovery index:** compare VIIRS night-time lights before the flood, after it, and in early 2026. Pixels that are less than half land are removed.
3. **Regression:** relate the recovery index to population density, relative wealth and road density (OLS).

## Recovery results

![Map of the night-light recovery index in Bhola, and its relation with relative wealth](recovery_map_and_wealth.png)

Recovery index = (January–March 2026 − August–October 2025) ÷ baseline. A value above 0 means the lights became brighter again.

- The index is above 0 at 142 of 336 sample points (42%). The median is −0.04.
- Wealthier places recovered slightly more.
- Population shows no clear relation with recovery.

| Factor | Coefficient | 95% confidence interval |
|---|---|---|
| Relative wealth index | 0.133 | 0.058 to 0.208 |
| Population (per person in a 100 m pixel) | 0.002 | −0.004 to 0.007 |

OLS regression, n = 336, R² = 0.06, robust (HC3) intervals. The two factors explain only a small part of the recovery.

These results use January–June 2025 as the baseline. The current script ends the baseline on 31 May 2025 and removes river pixels, which are still in this map. Road density is left out because it was above 0 at only 3 points.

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
- Flooded rice fields can look like flood water in radar images.
- The flood map has not been checked against field data.

## Links

- [Code in this repository](../../GEE_Script/bhola_flood_detection_and_recovery.js)
- [Open in Google Earth Engine](https://code.earthengine.google.com/a736dae1a2ceb0be35d2c5e9e64346e9)
- [Report (PDF)](https://github.com/user-attachments/files/26639454/Assignment_9.Shakawat_Hossain.pdf)
