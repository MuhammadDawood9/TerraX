import React, { useState, useEffect, useRef } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, StatusBar, Alert, Platform } from 'react-native';
import locationService from '../services/locationService';
import { saveRun } from '../services/runService';
import { auth } from '../config/firebase';
import { GpsPoint } from '../types';
import { wp, hp, rf, spacing, safeAreaTop } from '../utils/responsive';
import { calculateDistance } from '../utils/zoneUtils';
import { MAPLIBRE_CONFIG } from '../config/maplibre';
import MapLibreGL from '../components/MapLibreWrapper';
import { generateZoneGrid, zonesToGeoJSON } from '../utils/zoneGrid';

// Set MapLibre access token
MapLibreGL.setAccessToken(null);

export default function ActiveRunScreen({ navigation }: any) {
  const [isRunning, setIsRunning] = useState(true);
  const [isPaused, setIsPaused] = useState(false);
  const [gpsPoints, setGpsPoints] = useState<GpsPoint[]>([]);
  const [distance, setDistance] = useState(0);
  const [duration, setDuration] = useState(0);
  const [avgPace, setAvgPace] = useState(0);
  const [currentLocation, setCurrentLocation] = useState<{ latitude: number; longitude: number } | null>(null);
  const [showCoachingTip, setShowCoachingTip] = useState(false);
  const [coachingMessage, setCoachingMessage] = useState('');
  const [userZones, setUserZones] = useState<string[]>([]);
  const [zoneGrid, setZoneGrid] = useState(generateZoneGrid());
  const [currentSpeed, setCurrentSpeed] = useState(0); // m/s
  
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const mapRef = useRef<MapLibreGL.MapView>(null);
  const cameraRef = useRef<MapLibreGL.Camera>(null);

  useEffect(() => {
    startRun();
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  useEffect(() => {
    // Check pace and show coaching tips
    if (gpsPoints.length > 10 && avgPace > 0) {
      if (avgPace < 4) { // Very fast pace (< 4 min/km)
        setCoachingMessage("Too Fast, Too Soon\nYou're starting out a bit too fast. Try easing into your pace to avoid early fatigue.");
        setShowCoachingTip(true);
        setTimeout(() => setShowCoachingTip(false), 5000);
      }
    }
  }, [avgPace, gpsPoints.length]);

  const startRun = async () => {
    try {
      const hasPermission = await locationService.requestPermissions();
      if (!hasPermission) {
        Alert.alert('Permission Required', 'Location permission is needed to track your run');
        navigation.goBack();
        return;
      }

      // Start GPS tracking
      await locationService.startTracking((point) => {
        if (!isPaused) {
          setGpsPoints(prev => {
            const newPoints = [...prev, point];
            
            // Calculate distance and speed
            if (newPoints.length > 1) {
              const lastPoint = newPoints[newPoints.length - 2];
              const dist = calculateDistance(lastPoint, point);
              const timeDiff = (point.timestamp - lastPoint.timestamp) / 1000; // seconds
              const speed = timeDiff > 0 ? dist / timeDiff : 0;
              
              setDistance(prevDist => prevDist + dist);
              setCurrentSpeed(speed);
            }

            // Update current location
            setCurrentLocation({
              latitude: point.latitude,
              longitude: point.longitude,
            });

            return newPoints;
          });
        }
      });

      // Start timer
      timerRef.current = setInterval(() => {
        setDuration(prev => {
          const newDuration = prev + 1;
          // Calculate avg pace (min/km)
          if (distance > 0) {
            const pace = newDuration / 60 / (distance / 1000);
            setAvgPace(pace);
          }
          return newDuration;
        });
      }, 1000);

    } catch (error) {
      console.error('Error starting run:', error);
      Alert.alert('Error', 'Failed to start run tracking');
    }
  };

  const handlePause = () => {
    if (isPaused) {
      // Resume
      timerRef.current = setInterval(() => {
        setDuration(prev => prev + 1);
      }, 1000);
      setIsPaused(false);
    } else {
      // Pause
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
      setIsPaused(true);
    }
  };

  const handleStop = async () => {
    Alert.alert(
      'End Run',
      'Are you sure you want to end this run?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'End Run',
          style: 'destructive',
          onPress: async () => {
            // Stop tracking
            if (timerRef.current) clearInterval(timerRef.current);
            const finalPoints = locationService.stopTracking();
            
            // Save run
            if (auth.currentUser && finalPoints.length > 0) {
              try {
                await saveRun(auth.currentUser.uid, finalPoints);
                Alert.alert('Success', 'Run saved successfully!');
                navigation.navigate('Home');
              } catch (error) {
                console.error('Error saving run:', error);
                Alert.alert('Error', 'Failed to save run');
              }
            } else {
              navigation.goBack();
            }
          },
        },
      ]
    );
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const formatPace = (pace: number) => {
    const mins = Math.floor(pace);
    const secs = Math.round((pace - mins) * 60);
    return `${mins}'${secs.toString().padStart(2, '0')}"`;
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#000000" />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={handleStop}>
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.menuButton}>
          <Text style={styles.menuIcon}>⋯</Text>
        </TouchableOpacity>
      </View>

      {/* Map */}
      <View style={styles.mapContainer}>
        {Platform.OS !== 'web' && MapLibreGL ? (
          <MapLibreGL.MapView
            ref={mapRef}
            style={styles.map}
            styleURL={MAPLIBRE_CONFIG.styleURL}
            logoEnabled={false}
            attributionEnabled={false}
          >
            <MapLibreGL.Camera
              ref={cameraRef}
              centerCoordinate={currentLocation ? [currentLocation.longitude, currentLocation.latitude] : [MAPLIBRE_CONFIG.lahoreCoords.longitude, MAPLIBRE_CONFIG.lahoreCoords.latitude]}
              zoomLevel={MAPLIBRE_CONFIG.defaultZoom}
              followUserLocation={!isPaused}
              followUserMode="normal"
            />

            <MapLibreGL.UserLocation
              visible={true}
              showsUserHeadingIndicator={true}
            />

            {/* Zone Grid Overlay */}
            <MapLibreGL.ShapeSource
              id="zoneGrid"
              shape={zonesToGeoJSON(zoneGrid)}
            >
              <MapLibreGL.FillLayer
                id="zoneGridFill"
                style={{
                  fillColor: [
                    'case',
                    ['==', ['get', 'status'], 'claimed'],
                    '#cdff49',
                    ['==', ['get', 'status'], 'enemy'],
                    '#ff4757',
                    '#747d8c'
                  ],
                  fillOpacity: [
                    'case',
                    ['==', ['get', 'status'], 'claimed'],
                    0.3,
                    ['==', ['get', 'status'], 'enemy'],
                    0.2,
                    0.1
                  ],
                }}
              />
              <MapLibreGL.LineLayer
                id="zoneGridBorder"
                style={{
                  lineColor: 'rgba(255, 255, 255, 0.1)',
                  lineWidth: 0.5,
                }}
              />
            </MapLibreGL.ShapeSource>

            {/* Route Polyline */}
            {gpsPoints.length > 1 && (
              <MapLibreGL.ShapeSource
                id="routeSource"
                shape={{
                  type: 'Feature',
                  properties: {},
                  geometry: {
                    type: 'LineString',
                    coordinates: gpsPoints.map(p => [p.longitude, p.latitude]),
                  },
                }}
              >
                <MapLibreGL.LineLayer
                  id="routeLine"
                  style={{
                    lineColor: '#cdff49',
                    lineWidth: 4,
                    lineCap: 'round',
                    lineJoin: 'round',
                  }}
                />
              </MapLibreGL.ShapeSource>
            )}
          </MapLibreGL.MapView>
        ) : (
          <View style={[styles.map, styles.webPlaceholder]}>
            <Text style={styles.webText}>🏃 Active Run</Text>
            <Text style={styles.webSubtext}>GPS tracking available on mobile</Text>
          </View>
        )}

        {/* Coaching Tip */}
        {showCoachingTip && (
          <View style={styles.coachingTip}>
            <View style={styles.tipIcon}>
              <Text style={styles.tipIconText}>💡</Text>
            </View>
            <View style={styles.tipContent}>
              <Text style={styles.tipTitle}>Too Fast, Too Soon</Text>
              <Text style={styles.tipMessage}>
                You're starting out a bit too fast. Try easing into your pace to avoid early fatigue.
              </Text>
            </View>
          </View>
        )}
      </View>

      {/* Stats Grid */}
      <View style={styles.statsContainer}>
        <View style={styles.statsRow}>
          <View style={styles.statCard}>
            <Text style={styles.statLabel}>AVG Pace</Text>
            <Text style={styles.statValue}>
              {avgPace > 0 ? formatPace(avgPace) : "0'00\""} <Text style={styles.statUnit}>km</Text>
            </Text>
          </View>
          
          <View style={[styles.statCard, styles.statCardHighlight]}>
            <Text style={styles.statLabel}>Distance</Text>
            <Text style={styles.statValue}>
              {(distance / 1000).toFixed(2)} <Text style={styles.statUnit}>km</Text>
            </Text>
          </View>
          
          <View style={styles.statCard}>
            <Text style={styles.statLabel}>Calories</Text>
            <Text style={styles.statValue}>
              {Math.round(distance * 0.06)} <Text style={styles.statUnit}>kcal</Text>
            </Text>
          </View>
        </View>

        <View style={styles.statsRow}>
          <View style={styles.statCard}>
            <Text style={styles.statLabel}>Time</Text>
            <Text style={styles.statValue}>{formatTime(duration)}</Text>
          </View>
          
          <View style={styles.statCard}>
            <Text style={styles.statLabel}>Speed</Text>
            <Text style={styles.statValue}>
              {(currentSpeed * 3.6).toFixed(1)} <Text style={styles.statUnit}>km/h</Text>
            </Text>
          </View>
          
          <View style={styles.statCard}>
            <Text style={styles.statLabel}>Zones</Text>
            <Text style={styles.statValue}>
              {userZones.length} <Text style={styles.statUnit}>captured</Text>
            </Text>
          </View>
        </View>
      </View>

      {/* Controls */}
      <View style={styles.controls}>
        <TouchableOpacity style={styles.controlButton} disabled>
          <Text style={styles.controlIcon}>↺</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={[styles.pauseButton, isPaused && styles.pauseButtonActive]} 
          onPress={handlePause}
        >
          <Text style={styles.pauseIcon}>{isPaused ? '▶' : '⏸'}</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.controlButton} onPress={handleStop}>
          <Text style={styles.controlIcon}>⏹</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
    paddingTop: safeAreaTop + spacing.md,
    paddingBottom: spacing.md,
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 10,
  },
  backButton: {
    width: wp(12),
    height: wp(12),
    borderRadius: wp(6),
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  backIcon: {
    fontSize: rf(24),
    color: '#FFFFFF',
  },
  menuButton: {
    width: wp(12),
    height: wp(12),
    borderRadius: wp(6),
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  menuIcon: {
    fontSize: rf(24),
    color: '#FFFFFF',
  },
  mapContainer: {
    flex: 1,
    position: 'relative',
  },
  map: {
    flex: 1,
  },
  mapPlaceholder: {
    flex: 1,
    backgroundColor: '#1a1a1a',
    justifyContent: 'center',
    alignItems: 'center',
  },
  placeholderText: {
    color: '#FFFFFF',
    fontSize: rf(16),
  },
  locationMarker: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#cdff49',
    borderWidth: 3,
    borderColor: '#FFFFFF',
  },
  coachingTip: {
    position: 'absolute',
    top: safeAreaTop + hp(8),
    left: spacing.lg,
    right: spacing.lg,
    flexDirection: 'row',
    backgroundColor: 'rgba(0, 0, 0, 0.85)',
    borderRadius: wp(4),
    padding: spacing.md,
    borderWidth: 1,
    borderColor: 'rgba(205, 255, 73, 0.3)',
  },
  tipIcon: {
    width: wp(10),
    height: wp(10),
    borderRadius: wp(5),
    backgroundColor: 'rgba(205, 255, 73, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.md,
  },
  tipIconText: {
    fontSize: rf(20),
  },
  tipContent: {
    flex: 1,
  },
  tipTitle: {
    fontSize: rf(14),
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: spacing.xs,
  },
  tipMessage: {
    fontSize: rf(12),
    color: 'rgba(255, 255, 255, 0.7)',
    lineHeight: rf(16),
  },
  statsContainer: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.lg,
  },
  statsRow: {
    flexDirection: 'row',
    marginBottom: spacing.md,
    gap: spacing.sm,
  },
  statCard: {
    flex: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: wp(3),
    padding: spacing.md,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  statCardHighlight: {
    backgroundColor: 'rgba(205, 255, 73, 0.1)',
    borderColor: 'rgba(205, 255, 73, 0.3)',
  },
  statLabel: {
    fontSize: rf(11),
    color: 'rgba(255, 255, 255, 0.6)',
    marginBottom: spacing.xs,
  },
  statValue: {
    fontSize: rf(18),
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  statUnit: {
    fontSize: rf(12),
    fontWeight: 'normal',
    color: 'rgba(255, 255, 255, 0.6)',
  },
  controls: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.xxl,
    gap: spacing.lg,
  },
  controlButton: {
    width: wp(15),
    height: wp(15),
    borderRadius: wp(7.5),
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  controlIcon: {
    fontSize: rf(24),
    color: '#FFFFFF',
  },
  pauseButton: {
    width: wp(20),
    height: wp(20),
    borderRadius: wp(10),
    backgroundColor: '#cdff49',
    justifyContent: 'center',
    alignItems: 'center',
  },
  pauseButtonActive: {
    backgroundColor: '#cdff49',
  },
  pauseIcon: {
    fontSize: rf(32),
    color: '#000000',
  },
  webPlaceholder: {
    backgroundColor: '#1a1a1a',
    justifyContent: 'center',
    alignItems: 'center',
  },
  webText: {
    fontSize: 48,
    color: '#cdff49',
    marginBottom: 16,
  },
  webSubtext: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.6)',
  },
});
