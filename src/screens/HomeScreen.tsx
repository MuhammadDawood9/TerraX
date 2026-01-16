import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, StatusBar, Image } from 'react-native';
import { auth, db } from '../config/firebase';
import { doc, getDoc, collection, query, orderBy, limit, getDocs } from 'firebase/firestore';
import { wp, hp, rf, spacing, sizes, safeAreaTop } from '../utils/responsive';
import { User, Run } from '../types';

export default function HomeScreen({ navigation }: any) {
  const [userData, setUserData] = useState<User | null>(null);
  const [recentRuns, setRecentRuns] = useState<Run[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      if (auth.currentUser) {
        // Load user data
        const userDoc = await getDoc(doc(db, 'users', auth.currentUser.uid));
        if (userDoc.exists()) {
          setUserData(userDoc.data() as User);
        }

        // Load recent runs
        const runsQuery = query(
          collection(db, 'users', auth.currentUser.uid, 'runs'),
          orderBy('startedAt', 'desc'),
          limit(3)
        );
        const runsSnapshot = await getDocs(runsQuery);
        const runs = runsSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Run));
        setRecentRuns(runs);
      }
    } catch (error) {
      console.error('Error loading data:', error);
    } finally {
      setLoading(false);
    }
  };

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good Morning';
    if (hour < 18) return 'Good Afternoon';
    return 'Good Evening';
  };

  const getWeeklyProgress = () => {
    // Calculate progress for current week (simplified)
    const weeklyGoal = 25; // 25 km default goal
    const currentDistance = userData?.totalDistance || 0;
    const progress = Math.min((currentDistance / 1000 / weeklyGoal) * 100, 100);
    return {
      percentage: Math.round(progress),
      current: (currentDistance / 1000).toFixed(1),
      goal: weeklyGoal,
    };
  };

  const formatDuration = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hours}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const formatDate = (date: any) => {
    if (!date) return 'Today';
    const runDate = date.toDate ? date.toDate() : new Date(date);
    const today = new Date();
    const diffTime = Math.abs(today.getTime() - runDate.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 0) return 'Today';
    if (diffDays === 1) return 'Yesterday';
    return `${diffDays} days ago`;
  };

  if (loading) {
    return (
      <View style={styles.container}>
        <StatusBar barStyle="light-content" backgroundColor="#000000" />
        <Text style={styles.loadingText}>Loading...</Text>
      </View>
    );
  }

  const weeklyProgress = getWeeklyProgress();

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#000000" />
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>{getGreeting()} {userData?.name?.split(' ')[0]},</Text>
            <Text style={styles.headerTitle}>Ready to run today?</Text>
          </View>
          <TouchableOpacity style={styles.profileButton} onPress={() => navigation.navigate('Profile')}>
            <View style={styles.profileAvatar}>
              <Text style={styles.profileAvatarText}>{userData?.name?.[0]?.toUpperCase()}</Text>
            </View>
          </TouchableOpacity>
        </View>

        {/* Your Progress */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Your Progress</Text>
            <TouchableOpacity onPress={() => navigation.navigate('ProgressTracker')}>
              <Text style={styles.seeAllText}>View All</Text>
            </TouchableOpacity>
          </View>
          
          <View style={styles.progressGrid}>
            {/* Weekly Goal Card */}
            <View style={[styles.card, styles.weeklyGoalCard]}>
              <Text style={styles.cardLabel}>Weekly Goal</Text>
              <View style={styles.progressCircle}>
                <Text style={styles.progressPercentage}>{weeklyProgress.percentage}%</Text>
              </View>
              <Text style={styles.progressDetail}>
                {weeklyProgress.current} km / Avg of {weeklyProgress.goal} km
              </Text>
            </View>

            {/* Stats Cards */}
            <View style={styles.statsColumn}>
              <View style={[styles.card, styles.statCard]}>
                <Text style={styles.statIcon}>⏱️</Text>
                <Text style={styles.statLabel}>Time</Text>
                <Text style={styles.statValue}>
                  {recentRuns[0] ? formatDuration(recentRuns[0].duration) : '0:00:00'}
                </Text>
              </View>
              
              <View style={[styles.card, styles.statCard]}>
                <Text style={styles.statIcon}>📍</Text>
                <Text style={styles.statLabel}>Distance</Text>
                <Text style={styles.statValue}>
                  {recentRuns[0] ? (recentRuns[0].distance / 1000).toFixed(1) : '0.0'} km
                </Text>
              </View>
            </View>
          </View>
        </View>

        {/* Latest Activities */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Latest Activities</Text>
            <TouchableOpacity>
              <Text style={styles.seeAllText}>See all</Text>
            </TouchableOpacity>
          </View>

          {recentRuns.length > 0 ? (
            recentRuns.map((run) => (
              <TouchableOpacity key={run.id} style={styles.activityCard}>
                <View style={styles.activityRoute}>
                  <Text style={styles.routeIcon}>📍</Text>
                </View>
                <View style={styles.activityInfo}>
                  <View style={styles.activityHeader}>
                    <View style={styles.activityIcon}>
                      <Text style={styles.activityIconText}>🏃</Text>
                    </View>
                    <View style={styles.activityDetails}>
                      <Text style={styles.activityDate}>{formatDate(run.startedAt)}</Text>
                      <Text style={styles.activityDistance}>{(run.distance / 1000).toFixed(1)} km</Text>
                    </View>
                  </View>
                  <Text style={styles.activityTime}>Last update {formatDate(run.endedAt)}</Text>
                </View>
              </TouchableOpacity>
            ))
          ) : (
            <View style={styles.emptyState}>
              <Text style={styles.emptyStateText}>No activities yet</Text>
              <Text style={styles.emptyStateSubtext}>Start your first run to see it here!</Text>
            </View>
          )}
        </View>

        <View style={{ height: hp(10) }} />
      </ScrollView>

      {/* Floating Start Run Button */}
      <TouchableOpacity 
        style={styles.floatingButton}
        onPress={() => navigation.navigate('ActiveRun')}
      >
        <Text style={styles.floatingButtonIcon}>▶</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
  },
  loadingText: {
    color: '#FFFFFF',
    fontSize: rf(16),
    textAlign: 'center',
    marginTop: hp(40),
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    paddingHorizontal: spacing.lg,
    paddingTop: safeAreaTop + spacing.md,
    marginBottom: hp(3),
  },
  greeting: {
    fontSize: rf(14),
    color: 'rgba(255, 255, 255, 0.7)',
    marginBottom: spacing.xs,
  },
  headerTitle: {
    fontSize: rf(24),
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  profileButton: {
    marginTop: spacing.xs,
  },
  profileAvatar: {
    width: wp(12),
    height: wp(12),
    borderRadius: wp(6),
    backgroundColor: '#cdff49',
    justifyContent: 'center',
    alignItems: 'center',
  },
  profileAvatarText: {
    fontSize: rf(18),
    fontWeight: 'bold',
    color: '#000000',
  },
  section: {
    paddingHorizontal: spacing.lg,
    marginBottom: hp(3),
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  sectionTitle: {
    fontSize: rf(18),
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: spacing.md,
  },
  seeAllText: {
    fontSize: rf(13),
    color: '#cdff49',
    fontWeight: '600',
  },
  progressGrid: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  card: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: wp(4),
    padding: spacing.md,
    borderWidth: 1,
    borderColor: 'rgba(205, 255, 73, 0.1)',
  },
  weeklyGoalCard: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: spacing.lg,
  },
  cardLabel: {
    fontSize: rf(12),
    color: 'rgba(255, 255, 255, 0.6)',
    marginBottom: spacing.md,
  },
  progressCircle: {
    width: wp(20),
    height: wp(20),
    borderRadius: wp(10),
    borderWidth: 6,
    borderColor: '#cdff49',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  progressPercentage: {
    fontSize: rf(20),
    fontWeight: 'bold',
    color: '#cdff49',
  },
  progressDetail: {
    fontSize: rf(10),
    color: 'rgba(255, 255, 255, 0.6)',
    textAlign: 'center',
  },
  statsColumn: {
    gap: spacing.md,
  },
  statCard: {
    width: wp(38),
    alignItems: 'center',
  },
  statIcon: {
    fontSize: rf(24),
    marginBottom: spacing.xs,
  },
  statLabel: {
    fontSize: rf(11),
    color: 'rgba(255, 255, 255, 0.6)',
    marginBottom: spacing.xs,
  },
  statValue: {
    fontSize: rf(14),
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  activityCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: wp(4),
    padding: spacing.md,
    marginBottom: spacing.md,
    borderWidth: 1,
    borderColor: 'rgba(205, 255, 73, 0.1)',
  },
  activityRoute: {
    height: hp(8),
    backgroundColor: 'rgba(205, 255, 73, 0.05)',
    borderRadius: wp(3),
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  routeIcon: {
    fontSize: rf(32),
  },
  activityInfo: {
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
    borderRadius: wp(3),
    padding: spacing.md,
  },
  activityHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  activityIcon: {
    width: wp(10),
    height: wp(10),
    borderRadius: wp(2),
    backgroundColor: 'rgba(205, 255, 73, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.md,
  },
  activityIconText: {
    fontSize: rf(20),
  },
  activityDetails: {
    flex: 1,
  },
  activityDate: {
    fontSize: rf(13),
    color: 'rgba(255, 255, 255, 0.7)',
    marginBottom: spacing.xs,
  },
  activityDistance: {
    fontSize: rf(18),
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  activityTime: {
    fontSize: rf(11),
    color: 'rgba(255, 255, 255, 0.5)',
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: hp(4),
  },
  emptyStateText: {
    fontSize: rf(16),
    color: 'rgba(255, 255, 255, 0.6)',
    marginBottom: spacing.sm,
  },
  emptyStateSubtext: {
    fontSize: rf(13),
    color: 'rgba(255, 255, 255, 0.4)',
  },
  floatingButton: {
    position: 'absolute',
    bottom: hp(10),
    right: spacing.lg,
    width: wp(16),
    height: wp(16),
    borderRadius: wp(8),
    backgroundColor: '#cdff49',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#cdff49',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  floatingButtonIcon: {
    fontSize: rf(24),
    color: '#000000',
  },
});
