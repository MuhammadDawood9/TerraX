export interface User {
  uid: string;
  name: string;
  email: string;
  city: string;
  totalDistance: number;
  totalZones: number;
  badges: string[];
  isPremium: boolean;
  createdAt: Date;
  profileImage?: string;
}

export interface Run {
  id: string;
  userId: string;
  distance: number;
  duration: number;
  avgPace: number;
  gpsPoints: GpsPoint[];
  zonesCaptured: string[];
  startedAt: Date;
  endedAt: Date;
  polyline: string;
}

export interface GpsPoint {
  latitude: number;
  longitude: number;
  timestamp: number;
  accuracy?: number;
}

export interface Zone {
  id: string;
  owner: string | null;
  lastClaimedAt: Date | null;
  claimsCount: number;
  latitude: number;
  longitude: number;
}

export interface Challenge {
  id: string;
  title: string;
  description: string;
  startAt: Date;
  endAt: Date;
  goalType: 'zones' | 'distance';
  goalValue: number;
  participants: string[];
}

export interface LeaderboardEntry {
  userId: string;
  name: string;
  totalZones: number;
  totalDistance: number;
  rank: number;
  previousRank?: number;
}
