import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Platform } from 'react-native';
import { MAPLIBRE_CONFIG } from '../config/maplibre';
import { Run } from '../types';
import MapLibreGL from '../components/MapLibreWrapper';

export default function RunDetailsScreen({ route, navigation }: any) {
  const { run } = route.params as { run: Run };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', { 
      weekday: 'long',
      month: 'long', 
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const formatTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    
    if (hours > 0) {
      return `${hours}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    }
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const formatPace = (pace: number) => {
    const mins = Math.floor(pace);
    const secs = Math.round((pace - mins) * 60);
    return `${mins}'${secs.toString().padStart(2, '0')}"`;
  };

  // Calculate map bounds
  const coordinates = run.gpsPoints.map(p => [p.longitude, p.latitude]);
  const centerCoordinate = coordinates.length > 0 
    ? coordinates[Math.floor(coordinates.length / 2)]
    : [MAPLIBRE_CONFIG.lahoreCoords.longitude, MAPLIBRE_CONFIG.lahoreCoords.latitude];

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity 
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Run Details</Text>
        <TouchableOpacity style={styles.shareButton}>
          <Text style={styles.shareIcon}>↗</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content}>
        {/* Map */}
        <View style={styles.mapContainer}>
          {Platform.OS !== 'web' && MapLibreGL ? (
            <MapLibreGL.MapView
              style={styles.map}
              styleURL={MAPLIBRE_CONFIG.styleURL}
              logoEnabled={false}
              attributionEnabled={false}
            >
              <MapLibreGL.Camera
                centerCoordinate={centerCoordinate}
                zoomLevel={14}
              />

              {/* Route Polyline */}
              {run.gpsPoints.length > 1 && (
                <MapLibreGL.ShapeSource
                  id="routeSource"
                  shape={{
                    type: 'Feature',
                    properties: {},
                    geometry: {
                      type: 'LineString',
                      coordinates: coordinates,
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

              {/* Start Point */}
              {run.gpsPoints.length > 0 && (
                <MapLibreGL.PointAnnotation
                  id="startPoint"
                  coordinate={[run.gpsPoints[0].longitude, run.gpsPoints[0].latitude]}
                >
                  <View style={styles.startMarker}>
                    <Text style={styles.markerText}>S</Text>
                  </View>
                </MapLibreGL.PointAnnotation>
              )}

              {/* End Point */}
              {run.gpsPoints.length > 0 && (
                <MapLibreGL.PointAnnotation
                  id="endPoint"
                  coordinate={[
                    run.gpsPoints[run.gpsPoints.length - 1].longitude,
                    run.gpsPoints[run.gpsPoints.length - 1].latitude
                  ]}
                >
                  <View style={styles.endMarker}>
                    <Text style={styles.markerText}>E</Text>
                  </View>
                </MapLibreGL.PointAnnotation>
              )}
            </MapLibreGL.MapView>
          ) : (
            <View style={[styles.map, styles.webPlaceholder]}>
              <Text style={styles.webText}>📍 Run Route</Text>
              <Text style={styles.webSubtext}>Map view available on mobile</Text>
            </View>
          )}
        </View>

        {/* Date */}
        <View style={styles.dateContainer}>
          <Text style={styles.dateText}>{formatDate(run.startedAt)}</Text>
        </View>

        {/* Main Stats */}
        <View style={styles.mainStats}>
          <View style={styles.mainStatCard}>
            <Text style={styles.mainStatLabel}>Distance</Text>
            <Text style={styles.mainStatValue}>{(run.distance / 1000).toFixed(2)}</Text>
            <Text style={styles.mainStatUnit}>kilometers</Text>
          </View>
          <View style={styles.mainStatCard}>
            <Text style={styles.mainStatLabel}>Duration</Text>
            <Text style={styles.mainStatValue}>{formatTime(run.duration)}</Text>
            <Text style={styles.mainStatUnit}>time</Text>
          </View>
        </View>

        {/* Secondary Stats */}
        <View style={styles.statsGrid}>
          <View style={styles.statCard}>
            <Text style={styles.statLabel}>Avg Pace</Text>
            <Text style={styles.statValue}>{formatPace(run.avgPace)}</Text>
            <Text style={styles.statUnit}>per km</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statLabel}>Zones Captured</Text>
            <Text style={styles.statValue}>{run.zonesCaptured.length}</Text>
            <Text style={styles.statUnit}>zones</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statLabel}>Calories</Text>
            <Text style={styles.statValue}>{Math.round(run.distance * 0.06)}</Text>
            <Text style={styles.statUnit}>kcal</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statLabel}>Avg Speed</Text>
            <Text style={styles.statValue}>
              {((run.distance / 1000) / (run.duration / 3600)).toFixed(1)}
            </Text>
            <Text style={styles.statUnit}>km/h</Text>
          </View>
        </View>

        {/* GPS Points Info */}
        <View style={styles.infoCard}>
          <Text style={styles.infoTitle}>📍 GPS Tracking</Text>
          <Text style={styles.infoText}>
            {run.gpsPoints.length} GPS points recorded
          </Text>
          <Text style={styles.infoSubtext}>
            Average accuracy: High
          </Text>
        </View>
      </ScrollView>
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
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 50,
    paddingBottom: 15,
    backgroundColor: '#1a1a1a',
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#2a2a2a',
    justifyContent: 'center',
    alignItems: 'center',
  },
  backIcon: {
    fontSize: 24,
    color: '#FFFFFF',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  shareButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#2a2a2a',
    justifyContent: 'center',
    alignItems: 'center',
  },
  shareIcon: {
    fontSize: 20,
    color: '#FFFFFF',
  },
  content: {
    flex: 1,
  },
  mapContainer: {
    height: 300,
    backgroundColor: '#1a1a1a',
  },
  map: {
    flex: 1,
  },
  startMarker: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#4ade80',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 3,
    borderColor: '#FFFFFF',
  },
  endMarker: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#ff4757',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 3,
    borderColor: '#FFFFFF',
  },
  markerText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: 'bold',
  },
  dateContainer: {
    padding: 20,
    backgroundColor: '#1a1a1a',
    borderBottomWidth: 1,
    borderBottomColor: '#2a2a2a',
  },
  dateText: {
    fontSize: 14,
    color: '#999',
    textAlign: 'center',
  },
  mainStats: {
    flexDirection: 'row',
    padding: 20,
    gap: 15,
  },
  mainStatCard: {
    flex: 1,
    backgroundColor: '#1a1a1a',
    borderRadius: 12,
    padding: 20,
    alignItems: 'center',
  },
  mainStatLabel: {
    fontSize: 12,
    color: '#999',
    marginBottom: 10,
    textTransform: 'uppercase',
  },
  mainStatValue: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#cdff49',
    marginBottom: 5,
  },
  mainStatUnit: {
    fontSize: 12,
    color: '#999',
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 20,
    gap: 15,
  },
  statCard: {
    width: '47%',
    backgroundColor: '#1a1a1a',
    borderRadius: 12,
    padding: 15,
    alignItems: 'center',
  },
  statLabel: {
    fontSize: 11,
    color: '#999',
    marginBottom: 8,
    textTransform: 'uppercase',
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  statUnit: {
    fontSize: 11,
    color: '#999',
  },
  infoCard: {
    margin: 20,
    backgroundColor: '#1a1a1a',
    borderRadius: 12,
    padding: 20,
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
    marginBottom: 10,
  },
  infoText: {
    fontSize: 14,
    color: '#FFFFFF',
    marginBottom: 5,
  },
  infoSubtext: {
    fontSize: 12,
    color: '#999',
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
