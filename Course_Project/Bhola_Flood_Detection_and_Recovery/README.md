# Flood Detection and Recovery Assessment, Bhola District

**Aim:** map flooding in Bhola in June 2025 and see how recovery relates to population, wealth and roads.

## Method

1. **Flood detection:** smooth the Sentinel-1 VV and VH images, then compare the May 2025 median with the June 2025 minimum (ratio thresholds: VH 1.25, VV 1.2). Permanent water and very small patches are removed.
2. **Recovery index:** compare VIIRS night-time lights before the flood, after it, and in early 2026.
3. **Regression:** relate the recovery index to population density, relative wealth and road density (OLS).

## Data

| Data | Source |
|---|---|
| Radar images | Sentinel-1 GRD |
| Permanent water | JRC Global Surface Water |
| District boundary | FAO GAUL 2015 |
| Night-time lights | NASA VIIRS VNP46A2 |
| Population | WorldPop |
| Wealth | Meta Relative Wealth Index |
| Roads | GHSL built-up characteristics |

## Limitations

- Flooded rice fields can look like flood water in radar images.
- The flood map has not been checked against field data.

## Links

- [Code in this repository](../../GEE_Script/bhola_flood_detection_and_recovery.js)
- [Open in Google Earth Engine](https://code.earthengine.google.com/a736dae1a2ceb0be35d2c5e9e64346e9)
- [Report (PDF)](https://github.com/user-attachments/files/26639454/Assignment_9.Shakawat_Hossain.pdf)
