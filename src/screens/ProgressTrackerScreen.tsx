import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, StatusBar } from 'react-native';
import { auth, db } from '../config/firebase';
import { collection, query, getDocs, doc, getDoc } from 'firebase/firestore';
import { wp, hp, rf, spacing, safeAreaTop } from '../utils/responsive';

interface Challenge {
  id: string;
  title: string;
  type: 'distance' | 'time' | 'pace';
  targetValue: number;
  currentValue: number;
  unit: string;
  lastActivity: string;
  completed: boolean;
  pace?: number;
  distance?: number;
  time?: number;
}

export default function ProgressTrackerScreen({ navigation }: any) {
  const [activeTab, setActiveTab] = useState<'push' | 'goals' | 'overview'>('goals');
  const [challenges, setChallenges] = useState<Challenge[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadChallenges();
  }, []);

  const loadChallenges = async () => {
    try {
      if (!auth.currentUser) return;

      // Get user's runs
      const runsQuery = query(collection(db, 'users', auth.currentUser.uid, 'runs'));
      const runsSnapshot = await getDocs(runsQuery);
      const runs = runsSnapshot.docs.map(doc => doc.data());

      // Calculate stats
      const totalDistance = runs.reduce((sum, run) => sum + (run.distance || 0), 0);
      const totalTime = runs.reduce((sum, run) => sum + (run.duration || 0), 0);
      const avgPace = runs.length > 0 ? totalTime / (totalDistance / 1000) : 0;

      // Get recent run
      const recentRun = runs.length > 0 ? runs[0] : null;
      const lastActivity = recentRun ? getTimeAgo(recentRun.startedAt) : 'No activity';

      // Define challenges with calculated progress
      const challengesList: Challenge[] = [
        {
          id: '1',
          title: 'Crack the 60-Minute 5K',
          type: 'time',
          targetValue: 3600, // 60 minutes in seconds
          currentValue: recentRun?.duration || 0,
          unit: 'min',
          lastActivity,
          completed: recentRun && recentRun.distance >= 5000 && recentRun.duration <= 3600,
          pace: 8.5,
          distance: (recentRun?.distance || 0) / 1000,
          time: recentRun?.duration ? Math.floor(recentRun.duration / 3600) : 1,
        },
        {
          id: '2',
          title: 'Weekly Pace Challenge',
          type: 'distance',
          targetValue: 10000, // 10 km
          currentValue: totalDistance,
          unit: 'km',
          lastActivity: '2 days ago',
          completed: totalDistance >= 10000,
          pace: 9.5,
          distance: 11.0,
          time: 56,
        },
        {
          id: '3',
          title: 'Conquer Your First 10K',
          type: 'distance',
          targetValue: 10000,
          currentValue: runs.find(r => r.distance >= 10000)?.distance || 0,
          unit: 'km',
          lastActivity: '3 days ago',
          completed: runs.some(r => r.distance >= 10000),
          pace: 9.0,
          distance: 10.0,
          time: 65,
        },
        {
          id: '4',
          title: 'Morning Sprint Routine',
          type: 'distance',
          targetValue: 6000,
          currentValue: runs.find(r => r.distance >= 6000)?.distance || 0,
          unit: 'km',
          lastActivity: '5 days ago',
          completed: runs.some(r => r.distance >= 6000),
          pace: 10.0,
          distance: 6.0,
          time: 36,
        },
      ];

      setChallenges(challengesList);
    } catch (error) {
      console.error('Error loading challenges:', error);
    } finally {
      setLoading(false);
    }
  };

  const getTimeAgo = (timestamp: any) => {
    if (!timestamp) return 'No activity';
    const date = timestamp.toDate ? timestamp.toDate() : new Date(timestamp);
    const now = new Date();
    const diffTime = Math.abs(now.getTime() - date.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 0) return 'Today';
    if (diffDays === 1) return 'Yesterday';
    return `${diffDays} days ago`;
  };

  const getProgress = (challenge: Challenge) => {
    const progress = (challenge.currentValue / challenge.targetValue) * 100;
    return Math.min(Math.round(progress), 100);
  };

  const inProgressChallenges = challenges.filter(c => !c.completed);
  const completedChallenges = challenges.filter(c => c.completed);

  const renderChallenge = (challenge: Challenge) => (
    <TouchableOpacity key={challenge.id} style={styles.challengeCard}>
      <View style={styles.challengeIcon}>
        <View style={styles.iconCircle}>
          <View style={styles.iconInner} />
        </View>
      </View>
      
      <View style={styles.challengeContent}>
        <Text style={styles.challengeTitle}>{challenge.title}</Text>
        
        <View style={styles.challengeStats}>
          <View style={styles.statItem}>
            <Text style={styles.statIcon}>📈</Text>
            <Text style={styles.statText}>{challenge.pace} km/hr</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statIcon}>⚡</Text>
            <Text style={styles.statText}>{challenge.distance} km</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statIcon}>⏱️</Text>
            <Text style={styles.statText}>{challenge.time} {challenge.unit}</Text>
          </View>
        </View>

        {!challenge.completed && (
          <View style={styles.progressBarContainer}>
            <View style={[styles.progressBar, { width: `${getProgress(challenge)}%` }]} />
          </View>
        )}

        <Text style={styles.lastActivity}>Latest Activity: {challenge.lastActivity}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#000000" />
      
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Progress Tracker</Text>
        <TouchableOpacity style={styles.menuButton}>
          <Text style={styles.menuIcon}>⋯</Text>
        </TouchableOpacity>
      </View>

      {/* Tabs */}
      <View style={styles.tabsContainer}>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'push' && styles.tabActive]}
          onPress={() => setActiveTab('push')}
        >
          <Text style={[styles.tabText, activeTab === 'push' && styles.tabTextActive]}>
            Push Limits
          </Text>
        </TouchableOpacity>
        
        <TouchableOpacity
          style={[styles.tab, activeTab === 'goals' && styles.tabActive]}
          onPress={() => setActiveTab('goals')}
        >
          <Text style={[styles.tabText, activeTab === 'goals' && styles.tabTextActive]}>
            Goals
          </Text>
        </TouchableOpacity>
        
        <TouchableOpacity
          style={[styles.tab, activeTab === 'overview' && styles.tabActive]}
          onPress={() => setActiveTab('overview')}
        >
          <Text style={[styles.tabText, activeTab === 'overview' && styles.tabTextActive]}>
            Overview
          </Text>
        </TouchableOpacity>
      </View>

      {/* Content */}
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {activeTab === 'goals' && (
          <>
            {/* In Progress */}
            {inProgressChallenges.length > 0 && (
              <View style={styles.section}>
                <Text style={styles.sectionTitle}>In Progress</Text>
                {inProgressChallenges.map(renderChallenge)}
              </View>
            )}

            {/* Mission Accomplished */}
            {completedChallenges.length > 0 && (
              <View style={styles.section}>
                <Text style={styles.sectionTitle}>Mission Accomplished</Text>
                {completedChallenges.map(renderChallenge)}
              </View>
            )}

            {challenges.length === 0 && !loading && (
              <View style={styles.emptyState}>
                <Text style={styles.emptyText}>No challenges yet</Text>
                <Text style={styles.emptySubtext}>Complete runs to track your progress</Text>
              </View>
            )}
          </>
        )}

        {activeTab === 'push' && (
          <View style={styles.emptyState}>
            <Text style={styles.emptyText}>Push Limits</Text>
            <Text style={styles.emptySubtext}>Personal records coming soon</Text>
          </View>
        )}

        {activeTab === 'overview' && (
          <View style={styles.emptyState}>
            <Text style={styles.emptyText}>Overview</Text>
            <Text style={styles.emptySubtext}>Analytics coming soon</Text>
          </View>
        )}

        <View style={{ height: hp(10) }} />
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
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingTop: safeAreaTop + spacing.md,
    paddingBottom: spacing.md,
  },
  backButton: {
    width: wp(10),
    height: wp(10),
    borderRadius: wp(5),
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  backIcon: {
    fontSize: rf(24),
    color: '#FFFFFF',
  },
  headerTitle: {
    fontSize: rf(18),
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  menuButton: {
    width: wp(10),
    height: wp(10),
    borderRadius: wp(5),
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  menuIcon: {
    fontSize: rf(24),
    color: '#FFFFFF',
  },
  tabsContainer: {
    flexDirection: 'row',
    marginHorizontal: spacing.lg,
    marginBottom: hp(3),
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: wp(8),
    padding: spacing.xs,
  },
  tab: {
    flex: 1,
    paddingVertical: spacing.sm,
    borderRadius: wp(6),
    alignItems: 'center',
  },
  tabActive: {
    backgroundColor: '#cdff49',
  },
  tabText: {
    fontSize: rf(13),
    color: 'rgba(255, 255, 255, 0.6)',
    fontWeight: '600',
  },
  tabTextActive: {
    color: '#000000',
  },
  content: {
    flex: 1,
  },
  section: {
    paddingHorizontal: spacing.lg,
    marginBottom: hp(3),
  },
  sectionTitle: {
    fontSize: rf(20),
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: spacing.lg,
  },
  challengeCard: {
    flexDirection: 'row',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: wp(4),
    padding: spacing.md,
    marginBottom: spacing.md,
    borderWidth: 1,
    borderColor: 'rgba(205, 255, 73, 0.1)',
  },
  challengeIcon: {
    marginRight: spacing.md,
  },
  iconCircle: {
    width: wp(15),
    height: wp(15),
    borderRadius: wp(7.5),
    backgroundColor: 'rgba(205, 255, 73, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconInner: {
    width: wp(8),
    height: wp(8),
    borderRadius: wp(4),
    backgroundColor: '#cdff49',
  },
  challengeContent: {
    flex: 1,
  },
  challengeTitle: {
    fontSize: rf(15),
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: spacing.sm,
  },
  challengeStats: {
    flexDirection: 'row',
    marginBottom: spacing.sm,
  },
  statItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: spacing.md,
  },
  statIcon: {
    fontSize: rf(12),
    marginRight: spacing.xs,
  },
  statText: {
    fontSize: rf(11),
    color: 'rgba(255, 255, 255, 0.7)',
  },
  progressBarContainer: {
    height: 4,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 2,
    marginBottom: spacing.sm,
    overflow: 'hidden',
  },
  progressBar: {
    height: '100%',
    backgroundColor: '#cdff49',
    borderRadius: 2,
  },
  lastActivity: {
    fontSize: rf(11),
    color: 'rgba(255, 255, 255, 0.5)',
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: hp(10),
  },
  emptyText: {
    fontSize: rf(18),
    fontWeight: 'bold',
    color: 'rgba(255, 255, 255, 0.6)',
    marginBottom: spacing.sm,
  },
  emptySubtext: {
    fontSize: rf(14),
    color: 'rgba(255, 255, 255, 0.4)',
  },
});
