import * as functions from 'firebase-functions';
import * as admin from 'firebase-admin';

admin.initializeApp();
const db = admin.firestore();

interface GpsPoint {
  latitude: number;
  longitude: number;
  timestamp: number;
}

// Anti-cheat validation
const validateGpsPoints = (gpsPoints: GpsPoint[]): boolean => {
  const MAX_SPEED = 15; // m/s
  
  for (let i = 1; i < gpsPoints.length; i++) {
    const distance = calculateDistance(gpsPoints[i - 1], gpsPoints[i]);
    const timeDiff = (gpsPoints[i].timestamp - gpsPoints[i - 1].timestamp) / 1000;
    const speed = distance / timeDiff;
    
    if (speed > MAX_SPEED || timeDiff < 0) {
      return false;
    }
  }
  return true;
};

const calculateDistance = (p1: GpsPoint, p2: GpsPoint): number => {
  const R = 6371e3;
  const φ1 = (p1.latitude * Math.PI) / 180;
  const φ2 = (p2.latitude * Math.PI) / 180;
  const Δφ = ((p2.latitude - p1.latitude) * Math.PI) / 180;
  const Δλ = ((p2.longitude - p1.longitude) * Math.PI) / 180;

  const a = Math.sin(Δφ / 2) * Math.sin(Δφ / 2) +
    Math.cos(φ1) * Math.cos(φ2) * Math.sin(Δλ / 2) * Math.sin(Δλ / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

  return R * c;
};

export const claimZones = functions.https.onCall(async (data, context) => {
  if (!context.auth) {
    throw new functions.https.HttpsError('unauthenticated', 'User must be authenticated');
  }

  const { zoneIds, gpsPoints } = data;
  const userId = context.auth.uid;

  // Validate GPS points
  if (!validateGpsPoints(gpsPoints)) {
    throw new functions.https.HttpsError('invalid-argument', 'Invalid GPS data detected');
  }

  const batch = db.batch();
  const claimedZones: string[] = [];

  for (const zoneId of zoneIds) {
    const zoneRef = db.collection('zones').doc(zoneId);
    const zoneDoc = await zoneRef.get();

    if (!zoneDoc.exists || zoneDoc.data()?.owner !== userId) {
      batch.set(zoneRef, {
        owner: userId,
        lastClaimedAt: admin.firestore.FieldValue.serverTimestamp(),
        claimsCount: admin.firestore.FieldValue.increment(1),
      }, { merge: true });
      
      claimedZones.push(zoneId);
    }
  }

  await batch.commit();

  return { success: true, claimedZones };
});
