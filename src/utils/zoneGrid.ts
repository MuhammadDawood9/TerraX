import { MAPLIBRE_CONFIG } from '../config/maplibre';

// Zone grid configuration - 100m x 100m cells
const ZONE_SIZE = 0.001; // ~100m grid cells (0.001 degrees ≈ 111m at equator)

// Lahore city bounds
const LAHORE_BOUNDS = {
  north: 31.6340,
  south: 31.4085,
  east: 74.4712,
  west: 74.2461,
};

export interface ZoneCell {
  id: string;
  bounds: {
    north: number;
    south: number;
    east: number;
    west: number;
  };
  center: {
    latitude: number;
    longitude: number;
  };
  owner: string | null;
  status: 'unclaimed' | 'claimed' | 'enemy';
}

/**
 * Generate zone ID from GPS coordinates
 * Format: "latCell_lonCell" (e.g., "31520_74358")
 */
export const getZoneIdFromCoords = (latitude: number, longitude: number): string => {
  const latCell = Math.floor(latitude / ZONE_SIZE);
  const lonCell = Math.floor(longitude / ZONE_SIZE);
  return `${latCell}_${lonCell}`;
};

/**
 * Get zone bounds from zone ID
 */
export const getZoneBoundsFromId = (zoneId: string): ZoneCell['bounds'] => {
  const [latCell, lonCell] = zoneId.split('_').map(Number);
  const south = latCell * ZONE_SIZE;
  const west = lonCell * ZONE_SIZE;
  
  return {
    north: south + ZONE_SIZE,
    south,
    east: west + ZONE_SIZE,
    west,
  };
};

/**
 * Generate zone grid for Lahore
 * @param userZones - Array of zone IDs owned by current user
 * @param enemyZones - Array of zone IDs owned by other users
 */
export const generateZoneGrid = (userZones: string[] = [], enemyZones: string[] = []): ZoneCell[] => {
  const zones: ZoneCell[] = [];
  
  // Generate grid cells for Lahore
  for (let lat = LAHORE_BOUNDS.south; lat < LAHORE_BOUNDS.north; lat += ZONE_SIZE) {
    for (let lng = LAHORE_BOUNDS.west; lng < LAHORE_BOUNDS.east; lng += ZONE_SIZE) {
      const zoneId = getZoneIdFromCoords(lat + ZONE_SIZE / 2, lng + ZONE_SIZE / 2);
      
      let status: 'unclaimed' | 'claimed' | 'enemy' = 'unclaimed';
      let owner: string | null = null;
      
      if (userZones.includes(zoneId)) {
        status = 'claimed';
        owner = 'user';
      } else if (enemyZones.includes(zoneId)) {
        status = 'enemy';
        owner = 'enemy';
      }
      
      zones.push({
        id: zoneId,
        bounds: {
          north: lat + ZONE_SIZE,
          south: lat,
          east: lng + ZONE_SIZE,
          west: lng,
        },
        center: {
          latitude: lat + ZONE_SIZE / 2,
          longitude: lng + ZONE_SIZE / 2,
        },
        owner,
        status,
      });
    }
  }
  
  return zones;
};

/**
 * Get zone color based on status
 */
export const getZoneColor = (status: 'unclaimed' | 'claimed' | 'enemy'): string => {
  switch (status) {
    case 'claimed':
      return '#cdff49'; // User's zones - lime green
    case 'enemy':
      return '#ff4757'; // Enemy zones - red
    case 'unclaimed':
    default:
      return '#747d8c'; // Unclaimed - gray
  }
};

/**
 * Get zone opacity based on status
 */
export const getZoneOpacity = (status: 'unclaimed' | 'claimed' | 'enemy'): number => {
  switch (status) {
    case 'claimed':
      return 0.4;
    case 'enemy':
      return 0.3;
    case 'unclaimed':
    default:
      return 0.15;
  }
};

/**
 * Convert zone to GeoJSON polygon for MapLibre
 */
export const zoneToGeoJSON = (zone: ZoneCell) => {
  return {
    type: 'Feature' as const,
    properties: {
      id: zone.id,
      status: zone.status,
      owner: zone.owner,
    },
    geometry: {
      type: 'Polygon' as const,
      coordinates: [[
        [zone.bounds.west, zone.bounds.south],
        [zone.bounds.east, zone.bounds.south],
        [zone.bounds.east, zone.bounds.north],
        [zone.bounds.west, zone.bounds.north],
        [zone.bounds.west, zone.bounds.south],
      ]],
    },
  };
};

/**
 * Convert zones array to GeoJSON FeatureCollection for MapLibre
 */
export const zonesToGeoJSON = (zones: ZoneCell[]) => {
  return {
    type: 'FeatureCollection' as const,
    features: zones.map(zoneToGeoJSON),
  };
};

/**
 * Get zones within viewport bounds (for performance optimization)
 */
export const getZonesInBounds = (
  zones: ZoneCell[],
  bounds: { north: number; south: number; east: number; west: number }
): ZoneCell[] => {
  return zones.filter(zone => 
    zone.center.latitude >= bounds.south &&
    zone.center.latitude <= bounds.north &&
    zone.center.longitude >= bounds.west &&
    zone.center.longitude <= bounds.east
  );
};

/**
 * Check if a GPS point is within a zone
 */
export const isPointInZone = (
  latitude: number,
  longitude: number,
  zone: ZoneCell
): boolean => {
  return (
    latitude >= zone.bounds.south &&
    latitude <= zone.bounds.north &&
    longitude >= zone.bounds.west &&
    longitude <= zone.bounds.east
  );
};

/**
 * Get all zones that a GPS point array passes through
 * Requires minimum 2 GPS points per zone to claim
 */
export const getZonesFromGPSPoints = (
  gpsPoints: Array<{ latitude: number; longitude: number }>
): string[] => {
  const zoneCounts = new Map<string, number>();
  
  // Count how many GPS points fall in each zone
  gpsPoints.forEach(point => {
    const zoneId = getZoneIdFromCoords(point.latitude, point.longitude);
    zoneCounts.set(zoneId, (zoneCounts.get(zoneId) || 0) + 1);
  });
  
  // Only return zones with at least 2 GPS points (anti-cheat)
  return Array.from(zoneCounts.entries())
    .filter(([_, count]) => count >= 2)
    .map(([zoneId, _]) => zoneId);
};

/**
 * Calculate zone statistics
 */
export const calculateZoneStats = (zones: ZoneCell[]) => {
  const claimed = zones.filter(z => z.status === 'claimed').length;
  const enemy = zones.filter(z => z.status === 'enemy').length;
  const unclaimed = zones.filter(z => z.status === 'unclaimed').length;
  const total = zones.length;
  
  return {
    claimed,
    enemy,
    unclaimed,
    total,
    claimedPercentage: (claimed / total) * 100,
    enemyPercentage: (enemy / total) * 100,
    unclaimedPercentage: (unclaimed / total) * 100,
  };
};
