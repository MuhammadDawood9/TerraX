import { GpsPoint } from '../types';

const ZONE_SIZE = 0.001; // ~100m grid cells

/**
 * Convert GPS coordinates to zone ID
 */
export const getZoneId = (latitude: number, longitude: number): string => {
  const latCell = Math.floor(latitude / ZONE_SIZE);
  const lonCell = Math.floor(longitude / ZONE_SIZE);
  return `${latCell}_${lonCell}`;
};

/**
 * Get zone bounds from zone ID
 */
export const getZoneBounds = (zoneId: string) => {
  const [latCell, lonCell] = zoneId.split('_').map(Number);
  return {
    minLat: latCell * ZONE_SIZE,
    maxLat: (latCell + 1) * ZONE_SIZE,
    minLon: lonCell * ZONE_SIZE,
    maxLon: (lonCell + 1) * ZONE_SIZE,
  };
};

/**
 * Calculate zones captured during a run
 */
export const calculateCapturedZones = (gpsPoints: GpsPoint[]): string[] => {
  const zoneCounts = new Map<string, number>();
  
  gpsPoints.forEach(point => {
    const zoneId = getZoneId(point.latitude, point.longitude);
    zoneCounts.set(zoneId, (zoneCounts.get(zoneId) || 0) + 1);
  });

  // Filter zones where user spent >= 2 GPS points (roughly 6-10 seconds)
  return Array.from(zoneCounts.entries())
    .filter(([_, count]) => count >= 2)
    .map(([zoneId]) => zoneId);
};

/**
 * Calculate distance between two GPS points (Haversine formula)
 */
export const calculateDistance = (point1: GpsPoint, point2: GpsPoint): number => {
  const R = 6371e3; // Earth radius in meters
  const φ1 = (point1.latitude * Math.PI) / 180;
  const φ2 = (point2.latitude * Math.PI) / 180;
  const Δφ = ((point2.latitude - point1.latitude) * Math.PI) / 180;
  const Δλ = ((point2.longitude - point1.longitude) * Math.PI) / 180;

  const a =
    Math.sin(Δφ / 2) * Math.sin(Δφ / 2) +
    Math.cos(φ1) * Math.cos(φ2) * Math.sin(Δλ / 2) * Math.sin(Δλ / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

  return R * c;
};

/**
 * Calculate total distance from GPS points
 */
export const calculateTotalDistance = (gpsPoints: GpsPoint[]): number => {
  let total = 0;
  for (let i = 1; i < gpsPoints.length; i++) {
    total += calculateDistance(gpsPoints[i - 1], gpsPoints[i]);
  }
  return total;
};

/**
 * Validate GPS points for anti-cheat (max speed check)
 */
export const validateGpsPoints = (gpsPoints: GpsPoint[]): boolean => {
  const MAX_SPEED = 15; // m/s (roughly 54 km/h)
  
  for (let i = 1; i < gpsPoints.length; i++) {
    const distance = calculateDistance(gpsPoints[i - 1], gpsPoints[i]);
    const timeDiff = (gpsPoints[i].timestamp - gpsPoints[i - 1].timestamp) / 1000;
    const speed = distance / timeDiff;
    
    if (speed > MAX_SPEED) {
      return false;
    }
  }
  return true;
};
