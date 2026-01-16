import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, ActivityIndicator } from 'react-native';
import { auth } from '../config/firebase';
import { getUserRuns } from '../services/runService';
import { Run } from '../types';

export default function RunHistoryScreen({ navigation }: any) {
  const [runs, setRuns] = useState<Run[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadRuns();
  }, []);

  const loadRuns = async () => {
    if (!auth.currentUser) return;
    
    try {
      const userRuns = await getUserRuns(auth.currentUser.uid, 50);
      setRuns(userRuns);
    } catch (error) {
      console.error('Failed to load runs:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric',
      year: 'numeric'
    });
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

  const renderRun = ({ item }: { item: Run }) => (
    <TouchableOpacity
      style={styles.runCard}
      onPress={() => navigation.navigate('RunDetails', { run: item })}
    >
      <View style={styles.runHeader}>
        <View style={styles.runIcon}>
          <Text style={styles.runIconText}>🏃</Text>
        </View>
        <View style={styles.runInfo}>
          <Text style={styles.runDate}>{formatDate(item.startedAt)}</Text>
          <Text style={styles.runTime}>{formatTime(item.duration)}</Text>
        </View>
        <View style={styles.runArrow}>
          <Text style={styles.arrowText}>→</Text>
        </View>
      </View>

      <View style={styles.runStats}>
        <View style={styles.runStat}>
          <Text style={styles.statLabel}>Distance</Text>
          <Text style={styles.statValue}>{(item.distance / 1000).toFixed(2)} km</Text>
        </View>
        <View style={styles.runStat}>
          <Text style={styles.statLabel}>Avg Pace</Text>
          <Text style={styles.statValue}>{formatPace(item.avgPace)}/km</Text>
        </View>
        <View style={styles.runStat}>
          <Text style={styles.statLabel}>Zones</Text>
          <Text style={styles.statValue}>{item.zonesCaptured.length}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#cdff49" />
        <Text style={styles.loadingText}>Loading runs...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity 
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Run History</Text>
        <View style={styles.placeholder} />
      </View>

      <View style={styles.summary}>
        <View style={styles.summaryItem}>
          <Text style={styles.summaryValue}>{runs.length}</Text>
          <Text style={styles.summaryLabel}>Total Runs</Text>
        </View>
        <View style={styles.summaryItem}>
          <Text style={styles.summaryValue}>
            {(runs.reduce((sum, run) => sum + run.distance, 0) / 1000).toFixed(1)}
          </Text>
          <Text style={styles.summaryLabel}>Total km</Text>
        </View>
        <View style={styles.summaryItem}>
          <Text style={styles.summaryValue}>
            {runs.reduce((sum, run) => sum + run.zonesCaptured.length, 0)}
          </Text>
          <Text style={styles.summaryLabel}>Zones Captured</Text>
        </View>
      </View>

      <FlatList
        data={runs}
        renderItem={renderRun}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyIcon}>🏃</Text>
            <Text style={styles.emptyText}>No runs yet</Text>
            <Text style={styles.emptySubtext}>Start your first run to see it here!</Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
  },
  loadingContainer: {
    flex: 1,
    backgroundColor: '#000000',
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    color: '#FFFFFF',
    marginTop: 10,
    fontSize: 16,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 50,
    paddingBottom: 20,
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
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  placeholder: {
    width: 40,
  },
  summary: {
    flexDirection: 'row',
    backgroundColor: '#1a1a1a',
    paddingVertical: 20,
    paddingHorizontal: 20,
    marginBottom: 10,
  },
  summaryItem: {
    flex: 1,
    alignItems: 'center',
  },
  summaryValue: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#cdff49',
    marginBottom: 5,
  },
  summaryLabel: {
    fontSize: 12,
    color: '#999',
  },
  listContent: {
    padding: 15,
  },
  runCard: {
    backgroundColor: '#1a1a1a',
    borderRadius: 12,
    padding: 15,
    marginBottom: 15,
  },
  runHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  runIcon: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#2a2a2a',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  runIconText: {
    fontSize: 24,
  },
  runInfo: {
    flex: 1,
  },
  runDate: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  runTime: {
    fontSize: 14,
    color: '#999',
  },
  runArrow: {
    width: 30,
    height: 30,
    justifyContent: 'center',
    alignItems: 'center',
  },
  arrowText: {
    fontSize: 20,
    color: '#666',
  },
  runStats: {
    flexDirection: 'row',
    gap: 15,
  },
  runStat: {
    flex: 1,
    backgroundColor: '#2a2a2a',
    borderRadius: 8,
    padding: 10,
    alignItems: 'center',
  },
  statLabel: {
    fontSize: 11,
    color: '#999',
    marginBottom: 4,
  },
  statValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  emptyContainer: {
    alignItems: 'center',
    paddingVertical: 60,
  },
  emptyIcon: {
    fontSize: 60,
    marginBottom: 20,
  },
  emptyText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#FFFFFF',
    marginBottom: 8,
  },
  emptySubtext: {
    fontSize: 14,
    color: '#999',
  },
});
