import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, TextInput, ActivityIndicator } from 'react-native';
import { collection, query, orderBy, limit, getDocs, onSnapshot, where, Timestamp } from 'firebase/firestore';
import { db, auth } from '../config/firebase';
import { LeaderboardEntry } from '../types';

type TimeFilter = 'all' | 'weekly' | 'monthly';
type SortBy = 'zones' | 'distance';

export default function LeaderboardScreen() {
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [timeFilter, setTimeFilter] = useState<TimeFilter>('all');
  const [sortBy, setSortBy] = useState<SortBy>('zones');
  const [searchQuery, setSearchQuery] = useState('');
  const [previousRanks, setPreviousRanks] = useState<Record<string, number>>({});

  useEffect(() => {
    const unsubscribe = loadLeaderboard();
    return () => unsubscribe && unsubscribe();
  }, [timeFilter, sortBy]);

  const loadLeaderboard = () => {
    try {
      const sortField = sortBy === 'zones' ? 'totalZones' : 'totalDistance';
      const q = query(
        collection(db, 'users'),
        orderBy(sortField, 'desc'),
        limit(100)
      );
      
      // Real-time updates
      const unsubscribe = onSnapshot(q, (snapshot) => {
        const data: LeaderboardEntry[] = snapshot.docs.map((doc, index) => ({
          userId: doc.id,
          name: doc.data().name,
          totalZones: doc.data().totalZones,
          totalDistance: doc.data().totalDistance,
          rank: index + 1,
          previousRank: previousRanks[doc.id],
        }));
        
        // Store current ranks for next update
        const newRanks: Record<string, number> = {};
        data.forEach(entry => {
          newRanks[entry.userId] = entry.rank;
        });
        setPreviousRanks(newRanks);
        
        setLeaderboard(data);
        setLoading(false);
      });
      
      return unsubscribe;
    } catch (error) {
      console.error('Failed to load leaderboard:', error);
      setLoading(false);
    }
  };

  const filteredLeaderboard = leaderboard.filter(entry =>
    entry.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getRankChange = (current: number, previous?: number) => {
    if (!previous) return null;
    const change = previous - current;
    if (change > 0) return { direction: 'up', value: change };
    if (change < 0) return { direction: 'down', value: Math.abs(change) };
    return null;
  };

  const renderItem = ({ item }: { item: LeaderboardEntry }) => {
    const rankChange = getRankChange(item.rank, item.previousRank);
    const isCurrentUser = item.userId === auth.currentUser?.uid;
    
    return (
      <View style={[styles.item, isCurrentUser && styles.currentUserItem]}>
        <View style={styles.rankContainer}>
          <Text style={[styles.rank, item.rank <= 3 && styles.topRank]}>
            {item.rank <= 3 ? ['🥇', '🥈', '🥉'][item.rank - 1] : `#${item.rank}`}
          </Text>
          {rankChange && (
            <Text style={[styles.rankChange, rankChange.direction === 'up' ? styles.rankUp : styles.rankDown]}>
              {rankChange.direction === 'up' ? '↑' : '↓'}{rankChange.value}
            </Text>
          )}
        </View>
        <View style={styles.info}>
          <Text style={[styles.name, isCurrentUser && styles.currentUserName]}>
            {item.name} {isCurrentUser && '(You)'}
          </Text>
          <Text style={styles.stats}>
            {item.totalZones} zones • {(item.totalDistance / 1000).toFixed(1)} km
          </Text>
        </View>
      </View>
    );
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#cdff49" />
        <Text style={styles.loadingText}>Loading leaderboard...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>🏆 Leaderboard</Text>
        
        {/* Search */}
        <TextInput
          style={styles.searchInput}
          placeholder="Search players..."
          placeholderTextColor="#666"
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
        
        {/* Time Filter */}
        <View style={styles.filterRow}>
          <TouchableOpacity
            style={[styles.filterButton, timeFilter === 'all' && styles.filterButtonActive]}
            onPress={() => setTimeFilter('all')}
          >
            <Text style={[styles.filterText, timeFilter === 'all' && styles.filterTextActive]}>All Time</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.filterButton, timeFilter === 'weekly' && styles.filterButtonActive]}
            onPress={() => setTimeFilter('weekly')}
          >
            <Text style={[styles.filterText, timeFilter === 'weekly' && styles.filterTextActive]}>Weekly</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.filterButton, timeFilter === 'monthly' && styles.filterButtonActive]}
            onPress={() => setTimeFilter('monthly')}
          >
            <Text style={[styles.filterText, timeFilter === 'monthly' && styles.filterTextActive]}>Monthly</Text>
          </TouchableOpacity>
        </View>
        
        {/* Sort By */}
        <View style={styles.filterRow}>
          <TouchableOpacity
            style={[styles.filterButton, sortBy === 'zones' && styles.filterButtonActive]}
            onPress={() => setSortBy('zones')}
          >
            <Text style={[styles.filterText, sortBy === 'zones' && styles.filterTextActive]}>Zones</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.filterButton, sortBy === 'distance' && styles.filterButtonActive]}
            onPress={() => setSortBy('distance')}
          >
            <Text style={[styles.filterText, sortBy === 'distance' && styles.filterTextActive]}>Distance</Text>
          </TouchableOpacity>
        </View>
      </View>
      
      <FlatList
        data={filteredLeaderboard}
        renderItem={renderItem}
        keyExtractor={(item) => item.userId}
        contentContainerStyle={styles.listContent}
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
  searchInput: {
    backgroundColor: '#2a2a2a',
    color: '#FFFFFF',
    padding: 12,
    borderRadius: 8,
    fontSize: 16,
    marginBottom: 15,
  },
  filterRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 10,
  },
  filterButton: {
    flex: 1,
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 6,
    backgroundColor: '#2a2a2a',
    alignItems: 'center',
  },
  filterButtonActive: {
    backgroundColor: '#cdff49',
  },
  filterText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
  filterTextActive: {
    color: '#000000',
  },
  listContent: {
    paddingBottom: 20,
  },
  item: {
    flexDirection: 'row',
    padding: 15,
    marginHorizontal: 15,
    marginTop: 10,
    backgroundColor: '#1a1a1a',
    borderRadius: 8,
    alignItems: 'center',
  },
  currentUserItem: {
    backgroundColor: '#2a2a2a',
    borderWidth: 2,
    borderColor: '#cdff49',
  },
  rankContainer: {
    width: 60,
    alignItems: 'center',
  },
  rank: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  topRank: {
    fontSize: 28,
  },
  rankChange: {
    fontSize: 12,
    fontWeight: '600',
    marginTop: 2,
  },
  rankUp: {
    color: '#4ade80',
  },
  rankDown: {
    color: '#f87171',
  },
  info: {
    flex: 1,
  },
  name: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  currentUserName: {
    color: '#cdff49',
  },
  stats: {
    fontSize: 14,
    color: '#999',
  },
});
