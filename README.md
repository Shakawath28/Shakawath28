# Shakawat Hossain Tamim

**Urban & Regional Planning student, CUET, Bangladesh | GIS, Remote Sensing & Google Earth Engine**

I work with GIS and Remote Sensing, using spatial analysis, statistics and coding to study real-world problems.

### Experience

- **Flood:** flood mapping with Sentinel-1 radar, flood risk mapping, and post-flood recovery with night-time lights
- **Landslide:** vulnerability mapping with Shannon entropy, and evacuation and emergency route analysis (published)
- **Air quality:** Sentinel-5P pollution analysis and hotspot mapping in Chattogram
- **Heat:** land surface temperature mapping
- **Urban change:** built-up area change from Landsat images
- **Field work:** field survey and data checking for the Chattogram Metropolitan Master Plan (2024–2041), CDA

### Skills

| Area | Tools |
|---|---|
| **GIS** | ArcGIS Pro · ArcMap · QGIS |
| **Remote sensing** | Google Earth Engine (GEE) · ERDAS Imagine |
| **Visualization** | Google Earth Pro · Google Earth Studio |
| **Programming** | JavaScript (GEE) · Python |

### Award

Champion, GIS Case Competition, MIST Environment Fest 2025

### Contents

| Section | What is inside |
|---|---|
| [Publication](#publication) | Journal paper with link |
| [Course Project](#course-project) | Flood and landslide projects, with maps and code |
| [GEE Script](#gee-script) | Google Earth Engine code |
| [Coding](#coding) | JavaScript practice |

---

## Publication

**Optimizing Evacuation and Emergency Access Routes for Landslide Resilience: A Decadal Incidental Analysis in Chattogram, Bangladesh**<br>
Moshfiqur Robin, Sajib Sarker, Shajahan Alam, **Shakawat Hossain**<br>
*BAUET Journal*, Volume 5, Issue 1, 2025 · [Read the paper (DOI)](https://doi.org/10.59321/BAUETJ.V5I1.8)

---

## Course Project

### 1. Flood Risk Mapping of Bandarban District

<img src="Course_Project/Bandarban_Flood_Risk_Mapping/flood_risk_map.png" alt="Flood risk map of Bandarban District" width="300">

Weighted overlay of six factors: elevation, slope, distance to stream, land cover, drainage density and precipitation.<br>
**Result:** about 14% of the district is at high flood risk and about 45% at moderate risk.<br>
[Project page](Course_Project/Bandarban_Flood_Risk_Mapping) · [Poster (PDF)](Course_Project/Bandarban_Flood_Risk_Mapping/Bandarban_Flood_Risk_Poster.pdf)

### 2. Flood Detection and Recovery Assessment, Bhola District

<img src="Course_Project/Bhola_Flood_Detection_and_Recovery/flood_and_recovery_maps.png" alt="Flood map and night-light recovery map of Bhola" width="600">

Sentinel-1 radar to detect flooding in June 2025, and VIIRS night-time lights to measure recovery against population, wealth and road density.<br>
**Result:** about 221 km² of flooding detected, mostly in the south. By early 2026, lights had become brighter again at 42% of the sample points.<br>
[Project page](Course_Project/Bhola_Flood_Detection_and_Recovery) · [Code](GEE_Script/bhola_flood_detection_and_recovery.js) · [Earth Engine (older version)](https://code.earthengine.google.com/a736dae1a2ceb0be35d2c5e9e64346e9)

### 3. Landslide Hazard Zoning, Chattogram–Rangamati Highway

<img src="Course_Project/Landslide_Vulnerability_Shannon_Entropy/factor_maps.jpg" alt="Eight landslide factor maps of the highway corridor" width="600">

Eight terrain and environmental factors along the highway corridor, weighted with Shannon entropy and combined in ArcGIS Pro.<br>
[Project page](Course_Project/Landslide_Vulnerability_Shannon_Entropy) · [Code](Course_Project/Landslide_Vulnerability_Shannon_Entropy/shannon_entropy_landslide.py)

---

## GEE Script

| Script | Data | Link |
|---|---|---|
| SO₂ over Bangladesh, 2021–2025 | Sentinel-5P | [Code](GEE_Script/so2_bangladesh_sentinel5p.js) |
| Flood detection and recovery, Bhola | Sentinel-1, VIIRS | [Code](GEE_Script/bhola_flood_detection_and_recovery.js) · [Earth Engine (older version)](https://code.earthengine.google.com/a736dae1a2ceb0be35d2c5e9e64346e9) |
| Land surface temperature | See script | [Earth Engine](https://code.earthengine.google.com/df76762580f04e8748e3920d4827ebb3) |

---

## Coding

**[JavaScript](Coding/JavaScript):** variables, conditionals, loops, arrays, functions and objects.
