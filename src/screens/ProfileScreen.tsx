import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, TextInput, Modal, Alert, ActivityIndicator } from 'react-native';
import { auth, db } from '../config/firebase';
import { getUserData } from '../services/authService';
import { User } from '../types';
import { signOut } from '../services/authService';
import { doc, updateDoc, collection, query, where, orderBy, limit, getDocs } from 'firebase/firestore';

interface WeeklyStats {
  week: string;
  distance: number;
  zones: number;
}

interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlocked: boolean;
}

export default function ProfileScreen({ navigation }: any) {
  const [userData, setUserData] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [editModalVisible, setEditModalVisible] = useState(false);
  const [editName, setEditName] = useState('');
  const [weeklyStats, setWeeklyStats] = useState<WeeklyStats[]>([]);
  const [achievements, setAchievements] = useState<Achievement[]>([
    { id: '1', title: 'First Run', description: 'Complete your first run', icon: '🏃', unlocked: false },
    { id: '2', title: 'Zone Master', description: 'Capture 10 zones', icon: '🗺️', unlocked: false },
    { id: '3', title: 'Marathon', description: 'Run 42 km total', icon: '🏅', unlocked: false },
    { id: '4', title: 'Consistent', description: 'Run 7 days in a row', icon: '🔥', unlocked: false },
    { id: '5', title: 'Territory King', description: 'Capture 100 zones', icon: '👑', unlocked: false },
    { id: '6', title: 'Distance Runner', description: 'Run 100 km total', icon: '🚀', unlocked: false },
  ]);

  useEffect(() => {
    loadUserData();
    loadWeeklyStats();
  }, []);

  const loadUserData = async () => {
    if (auth.currentUser) {
      const data = await getUserData(auth.currentUser.uid);
      setUserData(data);
      setEditName(data?.name || '');
      
      // Check achievements
      if (data) {
        const updatedAchievements = achievements.map(achievement => {
          let unlocked = false;
          if (achievement.id === '1' && data.totalDistance > 0) unlocked = true;
          if (achievement.id === '2' && data.totalZones >= 10) unlocked = true;
          if (achievement.id === '3' && data.totalDistance >= 42000) unlocked = true;
          if (achievement.id === '5' && data.totalZones >= 100) unlocked = true;
          if (achievement.id === '6' && data.totalDistance >= 100000) unlocked = true;
          return { ...achievement, unlocked };
        });
        setAchievements(updatedAchievements);
      }
      
      setLoading(false);
    }
  };

  const loadWeeklyStats = async () => {
    if (!auth.currentUser) return;

    try {
      // Get last 4 weeks of runs
      const runsRef = collection(db, 'users', auth.currentUser.uid, 'runs');
      const q = query(runsRef, orderBy('startedAt', 'desc'), limit(50));
      const snapshot = await getDocs(q);

      const weeklyData: Record<string, { distance: number; zones: number }> = {};
      
      snapshot.docs.forEach(doc => {
        const run = doc.data();
        const date = run.startedAt?.toDate();
        if (date) {
          const weekStart = new Date(date);
          weekStart.setDate(date.getDate() - date.getDay());
          const weekKey = weekStart.toISOString().split('T')[0];
          
          if (!weeklyData[weekKey]) {
            weeklyData[weekKey] = { distance: 0, zones: 0 };
          }
          weeklyData[weekKey].distance += run.distance || 0;
          weeklyData[weekKey].zones += run.zonesCaptured?.length || 0;
        }
      });

      const stats: WeeklyStats[] = Object.entries(weeklyData)
        .map(([week, data]) => ({ week, ...data }))
        .slice(0, 4)
        .reverse();

      setWeeklyStats(stats);
    } catch (error) {
      console.error('Failed to load weekly stats:', error);
    }
  };

  const handleUpdateProfile = async () => {
    if (!auth.currentUser || !editName.trim()) {
      Alert.alert('Error', 'Name cannot be empty');
      return;
    }

    try {
      const userRef = doc(db, 'users', auth.currentUser.uid);
      await updateDoc(userRef, { name: editName.trim() });
      
      setUserData(prev => prev ? { ...prev, name: editName.trim() } : null);
      setEditModalVisible(false);
      Alert.alert('Success', 'Profile updated!');
    } catch (error) {
      console.error('Failed to update profile:', error);
      Alert.alert('Error', 'Failed to update profile');
    }
  };

  const handleSignOut = async () => {
    await signOut();
  };

  if (loading || !userData) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#cdff49" />
        <Text style={styles.loadingText}>Loading profile...</Text>
      </View>
    );
  }

  const unlockedCount = achievements.filter(a => a.unlocked).length;

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{userData.name[0].toUpperCase()}</Text>
        </View>
        <Text style={styles.name}>{userData.name}</Text>
        <Text style={styles.city}>📍 {userData.city}</Text>
        
        <TouchableOpacity 
          style={styles.editButton}
          onPress={() => setEditModalVisible(true)}
        >
          <Text style={styles.editButtonText}>✏️ Edit Profile</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.stats}>
        <View style={styles.statItem}>
          <Text style={styles.statValue}>{userData.totalZones}</Text>
          <Text style={styles.statLabel}>Zones</Text>
        </View>
        <View style={styles.statItem}>
          <Text style={styles.statValue}>{(userData.totalDistance / 1000).toFixed(1)}</Text>
          <Text style={styles.statLabel}>Kilometers</Text>
        </View>
        <View style={styles.statItem}>
          <Text style={styles.statValue}>{unlockedCount}/{achievements.length}</Text>
          <Text style={styles.statLabel}>Achievements</Text>
        </View>
      </View>

      {userData.isPremium && (
        <View style={styles.premiumBadge}>
          <Text style={styles.premiumText}>⭐ Premium Member</Text>
        </View>
      )}

      {/* Weekly Stats Chart */}
      {weeklyStats.length > 0 && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>📊 Weekly Progress</Text>
          <View style={styles.chartContainer}>
            {weeklyStats.map((stat, index) => {
              const maxDistance = Math.max(...weeklyStats.map(s => s.distance));
              const height = maxDistance > 0 ? (stat.distance / maxDistance) * 100 : 0;
              
              return (
                <View key={index} style={styles.chartBar}>
                  <View style={styles.barContainer}>
                    <View style={[styles.bar, { height: `${height}%` }]} />
                  </View>
                  <Text style={styles.barLabel}>W{index + 1}</Text>
                  <Text style={styles.barValue}>{(stat.distance / 1000).toFixed(1)}km</Text>
                </View>
              );
            })}
          </View>
        </View>
      )}

      {/* Run History Button */}
      <TouchableOpacity 
        style={styles.historyButton}
        onPress={() => navigation.navigate('RunHistory')}
      >
        <Text style={styles.historyButtonText}>📊 View Run History</Text>
        <Text style={styles.historyButtonArrow}>→</Text>
      </TouchableOpacity>

      {/* Achievements */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>🏆 Achievements</Text>
        <View style={styles.achievementsGrid}>
          {achievements.map(achievement => (
            <View 
              key={achievement.id} 
              style={[
                styles.achievementCard,
                !achievement.unlocked && styles.achievementLocked
              ]}
            >
              <Text style={styles.achievementIcon}>{achievement.icon}</Text>
              <Text style={styles.achievementTitle}>{achievement.title}</Text>
              <Text style={styles.achievementDescription}>{achievement.description}</Text>
              {achievement.unlocked && (
                <View style={styles.unlockedBadge}>
                  <Text style={styles.unlockedText}>✓</Text>
                </View>
              )}
            </View>
          ))}
        </View>
      </View>

      <TouchableOpacity style={styles.signOutButton} onPress={handleSignOut}>
        <Text style={styles.signOutText}>Sign Out</Text>
      </TouchableOpacity>

      {/* Edit Profile Modal */}
      <Modal
        visible={editModalVisible}
        transparent
        animationType="slide"
        onRequestClose={() => setEditModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Edit Profile</Text>
            
            <Text style={styles.inputLabel}>Name</Text>
            <TextInput
              style={styles.input}
              value={editName}
              onChangeText={setEditName}
              placeholder="Enter your name"
              placeholderTextColor="#666"
            />

            <View style={styles.modalButtons}>
              <TouchableOpacity
                style={[styles.modalButton, styles.cancelButton]}
                onPress={() => setEditModalVisible(false)}
              >
                <Text style={styles.cancelButtonText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.modalButton, styles.saveButton]}
                onPress={handleUpdateProfile}
              >
                <Text style={styles.saveButtonText}>Save</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </ScrollView>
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
    alignItems: 'center',
    paddingTop: 60,
    paddingBottom: 30,
    backgroundColor: '#1a1a1a',
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#cdff49',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 15,
  },
  avatarText: {
    fontSize: 40,
    color: '#000000',
    fontWeight: 'bold',
  },
  name: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 5,
  },
  city: {
    fontSize: 16,
    color: '#999',
    marginBottom: 15,
  },
  editButton: {
    paddingHorizontal: 20,
    paddingVertical: 8,
    backgroundColor: '#2a2a2a',
    borderRadius: 20,
  },
  editButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
  stats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 30,
    backgroundColor: '#1a1a1a',
    marginBottom: 15,
  },
  statItem: {
    alignItems: 'center',
  },
  statValue: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#cdff49',
    marginBottom: 5,
  },
  statLabel: {
    fontSize: 14,
    color: '#999',
  },
  premiumBadge: {
    marginHorizontal: 20,
    marginBottom: 15,
    padding: 15,
    backgroundColor: '#FFD700',
    borderRadius: 12,
    alignItems: 'center',
  },
  premiumText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#000000',
  },
  historyButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginHorizontal: 20,
    marginBottom: 15,
    padding: 15,
    backgroundColor: '#1a1a1a',
    borderRadius: 12,
  },
  historyButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  historyButtonArrow: {
    fontSize: 20,
    color: '#cdff49',
  },
  section: {
    marginBottom: 20,
    paddingHorizontal: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 15,
  },
  chartContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'flex-end',
    height: 150,
    backgroundColor: '#1a1a1a',
    borderRadius: 12,
    padding: 15,
  },
  chartBar: {
    flex: 1,
    alignItems: 'center',
    marginHorizontal: 5,
  },
  barContainer: {
    flex: 1,
    width: '100%',
    justifyContent: 'flex-end',
    marginBottom: 5,
  },
  bar: {
    backgroundColor: '#cdff49',
    borderRadius: 4,
    minHeight: 10,
  },
  barLabel: {
    color: '#999',
    fontSize: 12,
    marginTop: 5,
  },
  barValue: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '600',
  },
  achievementsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  achievementCard: {
    width: '48%',
    backgroundColor: '#1a1a1a',
    borderRadius: 12,
    padding: 15,
    alignItems: 'center',
    position: 'relative',
  },
  achievementLocked: {
    opacity: 0.4,
  },
  achievementIcon: {
    fontSize: 40,
    marginBottom: 10,
  },
  achievementTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 5,
    textAlign: 'center',
  },
  achievementDescription: {
    fontSize: 12,
    color: '#999',
    textAlign: 'center',
  },
  unlockedBadge: {
    position: 'absolute',
    top: 10,
    right: 10,
    backgroundColor: '#cdff49',
    width: 24,
    height: 24,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  unlockedText: {
    color: '#000000',
    fontSize: 14,
    fontWeight: 'bold',
  },
  signOutButton: {
    margin: 20,
    padding: 15,
    backgroundColor: '#ff4757',
    borderRadius: 12,
    alignItems: 'center',
  },
  signOutText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    width: '85%',
    backgroundColor: '#1a1a1a',
    borderRadius: 12,
    padding: 20,
  },
  modalTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 20,
    textAlign: 'center',
  },
  inputLabel: {
    fontSize: 14,
    color: '#999',
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#2a2a2a',
    color: '#FFFFFF',
    padding: 12,
    borderRadius: 8,
    fontSize: 16,
    marginBottom: 20,
  },
  modalButtons: {
    flexDirection: 'row',
    gap: 10,
  },
  modalButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  cancelButton: {
    backgroundColor: '#2a2a2a',
  },
  cancelButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  saveButton: {
    backgroundColor: '#cdff49',
  },
  saveButtonText: {
    color: '#000000',
    fontSize: 16,
    fontWeight: '600',
  },
});
