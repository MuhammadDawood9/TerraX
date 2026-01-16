import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, ActivityIndicator, Alert } from 'react-native';
import { collection, query, orderBy, onSnapshot, doc, updateDoc, arrayUnion, arrayRemove } from 'firebase/firestore';
import { db, auth } from '../config/firebase';

interface Challenge {
  id: string;
  title: string;
  description: string;
  goalType: 'zones' | 'distance' | 'runs';
  goalValue: number;
  reward: string;
  startAt: Date;
  endAt: Date;
  participants: string[];
  progress?: number;
}

export default function ChallengesScreen() {
  const [challenges, setChallenges] = useState<Challenge[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'active' | 'completed'>('active');

  useEffect(() => {
    const q = query(
      collection(db, 'challenges'),
      orderBy('startAt', 'desc')
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data: Challenge[] = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
        startAt: doc.data().startAt?.toDate(),
        endAt: doc.data().endAt?.toDate(),
      })) as Challenge[];

      setChallenges(data);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const handleJoinChallenge = async (challengeId: string) => {
    if (!auth.currentUser) return;

    try {
      const challengeRef = doc(db, 'challenges', challengeId);
      await updateDoc(challengeRef, {
        participants: arrayUnion(auth.currentUser.uid),
      });
      Alert.alert('Success', 'You joined the challenge!');
    } catch (error) {
      console.error('Failed to join challenge:', error);
      Alert.alert('Error', 'Failed to join challenge');
    }
  };

  const handleLeaveChallenge = async (challengeId: string) => {
    if (!auth.currentUser) return;

    try {
      const challengeRef = doc(db, 'challenges', challengeId);
      await updateDoc(challengeRef, {
        participants: arrayRemove(auth.currentUser.uid),
      });
      Alert.alert('Success', 'You left the challenge');
    } catch (error) {
      console.error('Failed to leave challenge:', error);
      Alert.alert('Error', 'Failed to leave challenge');
    }
  };

  const isParticipating = (challenge: Challenge) => {
    return auth.currentUser && challenge.participants.includes(auth.currentUser.uid);
  };

  const isActive = (challenge: Challenge) => {
    const now = new Date();
    return challenge.startAt <= now && challenge.endAt >= now;
  };

  const getGoalText = (challenge: Challenge) => {
    switch (challenge.goalType) {
      case 'zones':
        return `Capture ${challenge.goalValue} zones`;
      case 'distance':
        return `Run ${challenge.goalValue} km`;
      case 'runs':
        return `Complete ${challenge.goalValue} runs`;
      default:
        return '';
    }
  };

  const getTimeRemaining = (endDate: Date) => {
    const now = new Date();
    const diff = endDate.getTime() - now.getTime();
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    
    if (days > 0) return `${days}d ${hours}h left`;
    if (hours > 0) return `${hours}h left`;
    return 'Ending soon';
  };

  const renderChallenge = ({ item }: { item: Challenge }) => {
    const participating = isParticipating(item);
    const active = isActive(item);

    if (activeTab === 'active' && !active) return null;
    if (activeTab === 'completed' && active) return null;

    return (
      <View style={styles.challengeCard}>
        <View style={styles.challengeHeader}>
          <Text style={styles.challengeTitle}>{item.title}</Text>
          {active && (
            <View style={styles.timeTag}>
              <Text style={styles.timeText}>{getTimeRemaining(item.endAt)}</Text>
            </View>
          )}
        </View>

        <Text style={styles.challengeDescription}>{item.description}</Text>

        <View style={styles.goalContainer}>
          <Text style={styles.goalLabel}>Goal:</Text>
          <Text style={styles.goalText}>{getGoalText(item)}</Text>
        </View>

        <View style={styles.rewardContainer}>
          <Text style={styles.rewardLabel}>🏆 Reward:</Text>
          <Text style={styles.rewardText}>{item.reward}</Text>
        </View>

        <View style={styles.participantsContainer}>
          <Text style={styles.participantsText}>
            👥 {item.participants.length} participants
          </Text>
        </View>

        {active && (
          <TouchableOpacity
            style={[styles.actionButton, participating && styles.leaveButton]}
            onPress={() => participating ? handleLeaveChallenge(item.id) : handleJoinChallenge(item.id)}
          >
            <Text style={styles.actionButtonText}>
              {participating ? 'Leave Challenge' : 'Join Challenge'}
            </Text>
          </TouchableOpacity>
        )}

        {!active && (
          <View style={styles.completedTag}>
            <Text style={styles.completedText}>Completed</Text>
          </View>
        )}
      </View>
    );
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#cdff49" />
        <Text style={styles.loadingText}>Loading challenges...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>🎯 Challenges</Text>
        
        <View style={styles.tabContainer}>
          <TouchableOpacity
            style={[styles.tab, activeTab === 'active' && styles.tabActive]}
            onPress={() => setActiveTab('active')}
          >
            <Text style={[styles.tabText, activeTab === 'active' && styles.tabTextActive]}>
              Active
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.tab, activeTab === 'completed' && styles.tabActive]}
            onPress={() => setActiveTab('completed')}
          >
            <Text style={[styles.tabText, activeTab === 'completed' && styles.tabTextActive]}>
              Completed
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      <FlatList
        data={challenges}
        renderItem={renderChallenge}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>No challenges available</Text>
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
    backgroundColor: '#1a1a1a',
    paddingTop: 50,
    paddingBottom: 15,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#333',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 15,
  },
  tabContainer: {
    flexDirection: 'row',
    gap: 10,
  },
  tab: {
    flex: 1,
    paddingVertical: 10,
    alignItems: 'center',
    backgroundColor: '#2a2a2a',
    borderRadius: 8,
  },
  tabActive: {
    backgroundColor: '#cdff49',
  },
  tabText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  tabTextActive: {
    color: '#000000',
  },
  listContent: {
    padding: 15,
  },
  challengeCard: {
    backgroundColor: '#1a1a1a',
    borderRadius: 12,
    padding: 20,
    marginBottom: 15,
  },
  challengeHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 10,
  },
  challengeTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FFFFFF',
    flex: 1,
  },
  timeTag: {
    backgroundColor: '#cdff49',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 6,
  },
  timeText: {
    color: '#000000',
    fontSize: 12,
    fontWeight: '600',
  },
  challengeDescription: {
    fontSize: 14,
    color: '#999',
    marginBottom: 15,
    lineHeight: 20,
  },
  goalContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  goalLabel: {
    fontSize: 14,
    color: '#666',
    marginRight: 8,
  },
  goalText: {
    fontSize: 16,
    color: '#FFFFFF',
    fontWeight: '600',
  },
  rewardContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  rewardLabel: {
    fontSize: 14,
    color: '#666',
    marginRight: 8,
  },
  rewardText: {
    fontSize: 14,
    color: '#cdff49',
    fontWeight: '600',
  },
  participantsContainer: {
    marginBottom: 15,
  },
  participantsText: {
    fontSize: 14,
    color: '#999',
  },
  actionButton: {
    backgroundColor: '#cdff49',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  leaveButton: {
    backgroundColor: '#ff4757',
  },
  actionButtonText: {
    color: '#000000',
    fontSize: 16,
    fontWeight: '600',
  },
  completedTag: {
    backgroundColor: '#2a2a2a',
    paddingVertical: 8,
    borderRadius: 8,
    alignItems: 'center',
  },
  completedText: {
    color: '#666',
    fontSize: 14,
    fontWeight: '600',
  },
  emptyContainer: {
    alignItems: 'center',
    paddingVertical: 40,
  },
  emptyText: {
    color: '#666',
    fontSize: 16,
  },
});
