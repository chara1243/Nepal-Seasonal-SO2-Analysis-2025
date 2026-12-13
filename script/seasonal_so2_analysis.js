
// ============================================================
// PROJECT: Seasonal Atmospheric SO2 Analysis over Nepal (2025)
// AUTHOR: Bhattarai, C. (2026)
// PLATFORM: Google Earth Engine
// DATASET: Sentinel-5P OFFL L3 SO2
// STUDY AREA: Nepal
// ============================================================

// ------------------------------------------------------------
// 1. LOAD NEPAL BOUNDARY
// ------------------------------------------------------------

var ROI = ee.FeatureCollection(
  "projects/mygeepr/assets/Nepal"
);

Map.centerObject(ROI, 7);

Map.addLayer(
  ROI,
  {color: 'white', fillColor: '00000000'},
  'Nepal Boundary'
);

// ------------------------------------------------------------
// 2. DEFINE SEASONAL PERIODS
// End dates are exclusive in GEE filterDate()
// ------------------------------------------------------------

var seasons = {
  winter: {
    start: '2024-12-01',
    end: '2025-03-01',
    name: 'Winter'
  },

  premonsoon: {
    start: '2025-03-01',
    end: '2025-06-01',
    name: 'Pre-Monsoon'
  },

  monsoon: {
    start: '2025-06-01',
    end: '2025-10-01',
    name: 'Monsoon'
  },

  postmonsoon: {
    start: '2025-10-01',
    end: '2025-12-01',
    name: 'Post-Monsoon'
  }
};

// ------------------------------------------------------------
// 3. VISUALIZATION PARAMETERS
// Units: mol/m²
// ------------------------------------------------------------

var vizParams = {
  min: 0,
  max: 0.001,
  palette: [
    'black',
    'blue',
    'purple',
    'cyan',
    'green',
    'yellow',
    'red'
  ]
};

// ------------------------------------------------------------
// 4. FUNCTION TO CALCULATE SEASONAL MEAN SO2
// ------------------------------------------------------------

function getSeasonalMean(seasonInfo) {

  var collection = ee.ImageCollection(
    "COPERNICUS/S5P/OFFL/L3_SO2"
  )
    .filterDate(
      seasonInfo.start,
      seasonInfo.end
    )
    .filterBounds(ROI.geometry())
    .select('SO2_column_number_density');

  // Print seasonal image count
  print(
    seasonInfo.name + ' image count:',
    collection.size()
  );

  // Calculate seasonal mean
  var meanImage = collection
    .mean()
    .clip(ROI)
    .rename('SO2_column_number_density')
    .set({
      'season': seasonInfo.name,
      'start_date': seasonInfo.start,
      'end_date_exclusive': seasonInfo.end,
      'year': 2025,
      'dataset': 'Sentinel-5P OFFL L3 SO2'
    });

  return meanImage;
}

// ------------------------------------------------------------
// 5. CALCULATE SEASONAL SO2 MEANS
// ------------------------------------------------------------

var winterSO2 = getSeasonalMean(seasons.winter);

var premonsoonSO2 = getSeasonalMean(
  seasons.premonsoon
);

var monsoonSO2 = getSeasonalMean(
  seasons.monsoon
);

var postmonsoonSO2 = getSeasonalMean(
  seasons.postmonsoon
);

// ------------------------------------------------------------
// 6. DISPLAY SEASONAL SO2 MAPS
// ------------------------------------------------------------

Map.addLayer(
  winterSO2,
  vizParams,
  'SO2 - Winter 2024-2025'
);

Map.addLayer(
  premonsoonSO2,
  vizParams,
  'SO2 - Pre-Monsoon 2025',
  false
);

Map.addLayer(
  monsoonSO2,
  vizParams,
  'SO2 - Monsoon 2025',
  false
);

Map.addLayer(
  postmonsoonSO2,
  vizParams,
  'SO2 - Post-Monsoon 2025',
  false
);

// ------------------------------------------------------------
// 7. CREATE MULTI-BAND SEASONAL STACK
// ------------------------------------------------------------

var seasonalStack = ee.Image.cat([
  winterSO2.rename('winter'),
  premonsoonSO2.rename('premonsoon'),
  monsoonSO2.rename('monsoon'),
  postmonsoonSO2.rename('postmonsoon')
]).float();

print(
  'Seasonal SO2 multi-band image:',
  seasonalStack
);

// ------------------------------------------------------------
// 8. EXPORT WINTER SO2
// ------------------------------------------------------------

Export.image.toDrive({
  image: winterSO2,
  description: 'SO2_Nepal_Winter_2024_2025',
  folder: 'Nepal_SO2_Seasonal',
  scale: 3500,
  region: ROI.geometry(),
  maxPixels: 1e13,
  fileFormat: 'GeoTIFF',
  crs: 'EPSG:4326'
});

// ------------------------------------------------------------
// 9. EXPORT PRE-MONSOON SO2
// ------------------------------------------------------------

Export.image.toDrive({
  image: premonsoonSO2,
  description: 'SO2_Nepal_PreMonsoon_2025',
  folder: 'Nepal_SO2_Seasonal',
  scale: 3500,
  region: ROI.geometry(),
  maxPixels: 1e13,
  fileFormat: 'GeoTIFF',
  crs: 'EPSG:4326'
});

// ------------------------------------------------------------
// 10. EXPORT MONSOON SO2
// ------------------------------------------------------------

Export.image.toDrive({
  image: monsoonSO2,
  description: 'SO2_Nepal_Monsoon_2025',
  folder: 'Nepal_SO2_Seasonal',
  scale: 3500,
  region: ROI.geometry(),
  maxPixels: 1e13,
  fileFormat: 'GeoTIFF',
  crs: 'EPSG:4326'
});

// ------------------------------------------------------------
// 11. EXPORT POST-MONSOON SO2
// ------------------------------------------------------------

Export.image.toDrive({
  image: postmonsoonSO2,
  description: 'SO2_Nepal_PostMonsoon_2025',
  folder: 'Nepal_SO2_Seasonal',
  scale: 3500,
  region: ROI.geometry(),
  maxPixels: 1e13,
  fileFormat: 'GeoTIFF',
  crs: 'EPSG:4326'
});

// ------------------------------------------------------------
// 12. EXPORT MULTI-BAND SEASONAL STACK
// ------------------------------------------------------------

Export.image.toDrive({
  image: seasonalStack,
  description: 'SO2_Nepal_AllSeasons_Stack_2025',
  folder: 'Nepal_SO2_Seasonal',
  scale: 3500,
  region: ROI.geometry(),
  maxPixels: 1e13,
  fileFormat: 'GeoTIFF',
  crs: 'EPSG:4326'
});

// ============================================================
// END OF SCRIPT
// ============================================================
