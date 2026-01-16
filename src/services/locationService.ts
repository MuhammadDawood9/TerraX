import * as Location from 'expo-location';
import { GpsPoint } from '../types';

class LocationService {
  private subscription: Location.LocationSubscription | null = null;
  private gpsPoints: GpsPoint[] = [];
  private isTracking = false;

  async requestPermissions(): Promise<boolean> {
    const { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== 'granted') {
      return false;
    }

    const { status: backgroundStatus } = await Location.requestBackgroundPermissionsAsync();
    return backgroundStatus === 'granted';
  }

  async startTracking(onLocationUpdate: (point: GpsPoint) => void): Promise<void> {
    if (this.isTracking) return;

    this.isTracking = true;
    this.gpsPoints = [];

    this.subscription = await Location.watchPositionAsync(
      {
        accuracy: Location.Accuracy.BestForNavigation,
        timeInterval: 3000, // 3 seconds
        distanceInterval: 5, // 5 meters
      },
      (location) => {
        const point: GpsPoint = {
          latitude: location.coords.latitude,
          longitude: location.coords.longitude,
          timestamp: location.timestamp,
          accuracy: location.coords.accuracy || undefined,
        };
        
        this.gpsPoints.push(point);
        onLocationUpdate(point);
      }
    );
  }

  stopTracking(): GpsPoint[] {
    if (this.subscription) {
      this.subscription.remove();
      this.subscription = null;
    }
    this.isTracking = false;
    return [...this.gpsPoints];
  }

  getGpsPoints(): GpsPoint[] {
    return [...this.gpsPoints];
  }

  async getCurrentLocation(): Promise<Location.LocationObject> {
    return await Location.getCurrentPositionAsync({
      accuracy: Location.Accuracy.High,
    });
  }
}

export default new LocationService();
