import { collection, addDoc, doc, updateDoc, increment, getDocs, query, orderBy, limit } from 'firebase/firestore';
import { httpsCallable } from 'firebase/functions';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { db, functions } from '../config/firebase';
import { Run, GpsPoint } from '../types';
import { calculateTotalDistance, calculateCapturedZones } from '../utils/zoneUtils';

const OFFLINE_RUNS_KEY = 'offline_runs';

export const saveRun = async (userId: string, gpsPoints: GpsPoint[]): Promise<Run> => {
  const distance = calculateTotalDistance(gpsPoints);
  const duration = (gpsPoints[gpsPoints.length - 1].timestamp - gpsPoints[0].timestamp) / 1000;
  const avgPace = duration / (distance / 1000); // min/km
  const zonesCaptured = calculateCapturedZones(gpsPoints);

  const runData: Omit<Run, 'id'> = {
    userId,
    distance,
    duration,
    avgPace,
    gpsPoints,
    zonesCaptured,
    startedAt: new Date(gpsPoints[0].timestamp),
    endedAt: new Date(gpsPoints[gpsPoints.length - 1].timestamp),
    polyline: JSON.stringify(gpsPoints.map(p => [p.latitude, p.longitude])),
  };

  try {
    // Call Cloud Function to claim zones (with anti-cheat validation)
    let actualClaimedZones: string[] = [];
    if (zonesCaptured.length > 0) {
      try {
        const claimZonesFunction = httpsCallable(functions, 'claimZones');
        const result = await claimZonesFunction({
          zoneIds: zonesCaptured,
          gpsPoints: gpsPoints,
        });
        actualClaimedZones = (result.data as any).claimedZones || [];
        console.log('Zones claimed:', actualClaimedZones.length);
      } catch (error) {
        console.error('Failed to claim zones:', error);
        // Continue saving run even if zone claim fails
      }
    }

    // Save run with actually claimed zones
    const finalRunData = { ...runData, zonesCaptured: actualClaimedZones };
    const runRef = await addDoc(collection(db, 'users', userId, 'runs'), finalRunData);
    
    // Update user stats
    await updateDoc(doc(db, 'users', userId), {
      totalDistance: increment(distance),
      totalZones: increment(actualClaimedZones.length),
    });

    return { id: runRef.id, ...finalRunData };
  } catch (error) {
    // Save offline if network fails
    await saveRunOffline(runData);
    throw error;
  }
};

const saveRunOffline = async (runData: Omit<Run, 'id'>): Promise<void> => {
  const offlineRuns = await getOfflineRuns();
  offlineRuns.push(runData);
  await AsyncStorage.setItem(OFFLINE_RUNS_KEY, JSON.stringify(offlineRuns));
};

const getOfflineRuns = async (): Promise<Omit<Run, 'id'>[]> => {
  const data = await AsyncStorage.getItem(OFFLINE_RUNS_KEY);
  return data ? JSON.parse(data) : [];
};

export const syncOfflineRuns = async (userId: string): Promise<void> => {
  const offlineRuns = await getOfflineRuns();
  
  for (const run of offlineRuns) {
    try {
      await addDoc(collection(db, 'users', userId, 'runs'), run);
    } catch (error) {
      console.error('Failed to sync run:', error);
    }
  }

  await AsyncStorage.removeItem(OFFLINE_RUNS_KEY);
};

// Get user's run history
export const getUserRuns = async (userId: string, limitCount: number = 20): Promise<Run[]> => {
  try {
    const runsRef = collection(db, 'users', userId, 'runs');
    const q = query(runsRef, orderBy('startedAt', 'desc'), limit(limitCount));
    const snapshot = await getDocs(q);
    
    return snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
      startedAt: doc.data().startedAt?.toDate(),
      endedAt: doc.data().endedAt?.toDate(),
    })) as Run[];
  } catch (error) {
    console.error('Failed to get user runs:', error);
    return [];
  }
};
