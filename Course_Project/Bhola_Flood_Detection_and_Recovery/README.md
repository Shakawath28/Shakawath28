# Flood Detection and Recovery Assessment, Bhola District

**Aim:** map flooding in Bhola in June 2025 and see how recovery relates to population, wealth and roads.

## Method

1. **Flood detection:** compare Sentinel-1 VV and VH images from May and June 2025.
2. **Recovery index:** compare VIIRS night-time lights before the flood, after it, and in early 2026.
3. **Regression:** relate the recovery index to population density, relative wealth and road density (OLS).

## Data

| Data | Source |
|---|---|
| Radar images | Sentinel-1 GRD |
| Night-time lights | NASA VIIRS VNP46A2 |
| Population | WorldPop |
| Wealth | Meta Relative Wealth Index |
| Roads | GHSL built-up characteristics |

## Links

- [Code in this repository](../../GEE_Script/bhola_flood_detection_and_recovery.js)
- [Open in Google Earth Engine](https://code.earthengine.google.com/a736dae1a2ceb0be35d2c5e9e64346e9)
- [Report (PDF)](https://github.com/user-attachments/files/26639454/Assignment_9.Shakawat_Hossain.pdf)
