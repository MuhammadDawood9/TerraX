// MapLibre GL configuration for OpenStreetMap

export const MAPLIBRE_CONFIG = {
  // OpenStreetMap tile server (free)
  styleURL: 'https://demotiles.maplibre.org/style.json',
  
  // Alternative OSM styles (you can switch to these):
  // styleURL: 'https://tiles.openfreemap.org/styles/liberty',
  // styleURL: 'https://tiles.openfreemap.org/styles/positron',
  
  // Default map settings
  defaultZoom: 15,
  defaultPitch: 0,
  defaultBearing: 0,
  
  // Lahore coordinates (center of the city)
  lahoreCoords: {
    latitude: 31.5204,
    longitude: 74.3587,
  },
  
  // Zone grid settings
  zoneSize: 0.001, // ~100m grid cells
  zoneGridOpacity: 0.3,
  
  // Map style colors
  colors: {
    userZones: '#cdff49',      // Lime green for user's zones
    enemyZones: '#ff4757',     // Red for enemy zones
    unclaimedZones: '#747d8c', // Gray for unclaimed zones
    routeLine: '#cdff49',      // Lime green for run route
    userLocation: '#cdff49',   // Lime green for user marker
  },
};

// Custom dark map style (optional - for dark theme)
export const DARK_MAP_STYLE = {
  version: 8,
  sources: {
    'osm-tiles': {
      type: 'raster',
      tiles: [
        'https://a.tile.openstreetmap.org/{z}/{x}/{y}.png',
        'https://b.tile.openstreetmap.org/{z}/{x}/{y}.png',
        'https://c.tile.openstreetmap.org/{z}/{x}/{y}.png',
      ],
      tileSize: 256,
      attribution: '© OpenStreetMap contributors',
    },
  },
  layers: [
    {
      id: 'osm-tiles-layer',
      type: 'raster',
      source: 'osm-tiles',
      minzoom: 0,
      maxzoom: 19,
    },
  ],
};

// Map bounds for Lahore
export const LAHORE_BOUNDS = {
  north: 31.6340,
  south: 31.4085,
  east: 74.4712,
  west: 74.2461,
};
