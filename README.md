# Seasonal Atmospheric SO₂ Analysis over Nepal (2025)

**Author:** Bhattarai, C. (2026)  
**Platform:** Google Earth Engine (GEE)  
**Programming Language:** JavaScript  
**Study Area:** Nepal  
**Satellite Dataset:** Sentinel-5P TROPOMI OFFL L3 SO₂

## 1. Project Overview

This project investigates the seasonal distribution of atmospheric sulfur dioxide (SO₂) over Nepal using satellite observations from the Sentinel-5P TROPOMI instrument.

Google Earth Engine is used to process satellite observations, calculate seasonal mean SO₂ column number density, visualize spatial patterns, and export geospatial datasets for further analysis.

The study covers four seasonal periods spanning December 2024 to November 2025.

## 2. Research Objectives

1. Assess the spatial distribution of atmospheric SO₂ concentrations across Nepal.
2. Examine seasonal variations in SO₂ column number density during winter, pre-monsoon, monsoon, and post-monsoon periods.
3. Generate seasonal geospatial datasets to support further atmospheric and environmental analysis.

## 3. Seasonal Study Periods

| Season | Study Period |
|---|---|
| Winter | December 2024 – February 2025 |
| Pre-Monsoon | March – May 2025 |
| Monsoon | June – September 2025 |
| Post-Monsoon | October – November 2025 |

## 4. Dataset Information

**Dataset:** COPERNICUS/S5P/OFFL/L3_SO2

**Satellite:** Sentinel-5P  
**Instrument:** TROPOMI  
**Product:** Offline Level-3 Sulfur Dioxide  
**Selected Band:** SO2_column_number_density  
**Measurement Unit:** mol/m²

Dataset access: https://developers.google.com/earth-engine/datasets/catalog/COPERNICUS_S5P_OFFL_L3_SO2

## 5. Methodology

The analysis follows these processing steps:

1. Import Nepal's administrative boundary from Google Earth Engine assets.
2. Load Sentinel-5P OFFL L3 SO₂ image collection.
3. Filter satellite observations by spatial extent and seasonal dates.
4. Extract the SO₂ column number density band.
5. Calculate the seasonal mean for each observation period.
6. Clip the resulting images to Nepal's national boundary.
7. Visualize seasonal SO₂ distributions using a consistent color scale.
8. Combine four seasonal images into a multi-band raster.
9. Export seasonal GeoTIFF datasets to Google Drive.

## 6. Repository Structure

```text
Nepal-Seasonal-SO2-Analysis-2025/
│
├── README.md
├── gee_code/
│   └── Nepal_Seasonal_SO2_2025.js
├── figures/
│   └── README.md
├── outputs/
│   └── README.md
└── CITATION.cff
```

## 7. Google Earth Engine Implementation

The JavaScript implementation is available in:

`gee_code/Nepal_Seasonal_SO2_2025.js`

To reproduce the analysis:

1. Open https://code.earthengine.google.com/
2. Import the Nepal boundary asset or replace the asset path with your own.
3. Copy the JavaScript source code into the GEE Code Editor.
4. Run the script.
5. Review seasonal image counts and map layers.
6. Start the required export tasks from the Tasks panel.

**Note:** Access to the referenced Nepal boundary asset requires appropriate Google Earth Engine permissions.

## 8. Outputs

The script generates five GeoTIFF export tasks:

- Winter 2024–2025 SO₂
- Pre-Monsoon 2025 SO₂
- Monsoon 2025 SO₂
- Post-Monsoon 2025 SO₂
- Four-season multi-band SO₂ composite

The outputs are configured for Google Drive export at a nominal scale of 3,500 metres and CRS EPSG:4326.

## 9. Important Considerations

- Seasonal averages represent mean satellite-observed column number density, not ground-level SO₂ concentrations.
- The seasonal composites are not equivalent to surface air-quality measurements.
- Cloud screening, retrieval quality filtering, and valid observation coverage should be considered in more detailed analyses.
- The visualization range is a display setting and does not represent an official SO₂ pollution classification.
- Seasonal comparisons should consider differences in valid satellite observations and sampling coverage.

## 10. Author and Citation

Bhattarai, C. (2026). *Seasonal Atmospheric SO₂ Analysis over Nepal (2025)*. Google Earth Engine JavaScript project. GitHub.

## 11. License

This project is intended for educational, research, and scientific applications. Refer to the repository license for reuse conditions.

## 12. Acknowledgements

- European Space Agency (ESA)
- Copernicus Sentinel-5P mission
- Google Earth Engine
