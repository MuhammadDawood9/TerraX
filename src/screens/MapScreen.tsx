import React, { useState } from 'react';
import { View, StyleSheet, TouchableOpacity, Text, Alert, Platform } from 'react-native';
import { MAPLIBRE_CONFIG } from '../config/maplibre';
import { generateZoneGrid, zonesToGeoJSON } from '../utils/zoneGrid';
import MapLibreGL from '../components/MapLibreWrapper';

export default function MapScreen({ navigation }: any) {
  const [isTracking, setIsTracking] = useState(false);
  const [distance, setDistance] = useState(0);
  const [duration, setDuration] = useState(0);
  // Sample zones for demo (replace with real data from Firestore)
  const [zoneGrid] = useState(generateZoneGrid(
    ['31520_74358', '31521_74359'], // User's zones
    ['31519_74357', '31522_74360']  // Enemy zones
  ));

  const handleStartRun = () => {
    // Navigate to ActiveRunScreen
    if (navigation) {
      navigation.navigate('ActiveRun');
    } else {
      Alert.alert('Run Started', 'GPS tracking will be available on mobile app');
    }
  };

  const handleStopRun = () => {
    setIsTracking(false);
    Alert.alert('Run Complete', 'Run saved successfully!');
  };

  return (
    <View style={styles.container}>
      {/* MapLibre GL Map with Zone Grid - Native Only */}
      {Platform.OS !== 'web' && MapLibreGL ? (
        <MapLibreGL.MapView
          style={styles.map}
          styleURL={MAPLIBRE_CONFIG.styleURL}
          logoEnabled={false}
          attributionEnabled={false}
        >
          <MapLibreGL.Camera
            centerCoordinate={[MAPLIBRE_CONFIG.lahoreCoords.longitude, MAPLIBRE_CONFIG.lahoreCoords.latitude]}
            zoomLevel={12}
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
                  0.4,
                  ['==', ['get', 'status'], 'enemy'],
                  0.3,
                  0.15
                ],
              }}
            />
            <MapLibreGL.LineLayer
              id="zoneGridBorder"
              style={{
                lineColor: 'rgba(255, 255, 255, 0.2)',
                lineWidth: 1,
              }}
            />
          </MapLibreGL.ShapeSource>
        </MapLibreGL.MapView>
      ) : (
        <View style={[styles.map, styles.webPlaceholder]}>
          <Text style={styles.webText}>🗺️ Map View</Text>
          <Text style={styles.webSubtext}>Map features available on mobile app</Text>
        </View>
      )}

      {/* Stats Overlay */}
      {isTracking && (
        <View style={styles.statsOverlay}>
          <View style={styles.statCard}>
            <Text style={styles.statLabel}>Distance</Text>
            <Text style={styles.statValue}>{distance.toFixed(2)} km</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statLabel}>Time</Text>
            <Text style={styles.statValue}>{Math.floor(duration / 60)}:{(duration % 60).toString().padStart(2, '0')}</Text>
          </View>
        </View>
      )}

      {/* Controls */}
      <View style={styles.controls}>
        <TouchableOpacity
          style={[styles.button, isTracking && styles.buttonStop]}
          onPress={isTracking ? handleStopRun : handleStartRun}
        >
          <Text style={styles.buttonText}>
            {isTracking ? 'Stop Run' : 'Start Run'}
          </Text>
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
  map: {
    flex: 1,
  },
  statsOverlay: {
    position: 'absolute',
    top: 60,
    left: 20,
    right: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  statCard: {
    backgroundColor: 'rgba(205, 255, 73, 0.1)',
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: 'rgba(205, 255, 73, 0.2)',
    flex: 1,
    marginHorizontal: 8,
  },
  statLabel: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.6)',
    marginBottom: 4,
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#cdff49',
  },
  controls: {
    position: 'absolute',
    bottom: 40,
    left: 20,
    right: 20,
  },
  button: {
    backgroundColor: '#cdff49',
    padding: 20,
    borderRadius: 30,
    alignItems: 'center',
  },
  buttonStop: {
    backgroundColor: '#FF3B30',
  },
  buttonText: {
    color: '#000000',
    fontSize: 18,
    fontWeight: 'bold',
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
