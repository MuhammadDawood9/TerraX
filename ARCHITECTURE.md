# TerraX Architecture

## System Overview

TerraX is a gamified fitness app that transforms Lahore into a grid-based territory game where users capture zones by running.

## Tech Stack

### Frontend
- **React Native + Expo**: Cross-platform mobile development
- **TypeScript**: Type safety
- **React Navigation**: Navigation management
- **React Native Maps**: Map display (will migrate to MapLibre)
- **expo-location**: GPS tracking
- **AsyncStorage**: Local data persistence

### Backend
- **Firebase Authentication**: User auth
- **Firestore**: NoSQL database
- **Cloud Functions**: Server-side logic
- **Cloud Storage**: Profile images
- **Cloud Messaging**: Push notifications
- **Firebase Analytics**: Usage tracking

### DevOps
- **GitHub Actions**: CI/CD
- **EAS Build**: App building
- **Sentry**: Crash reporting

## Architecture Diagram

```
┌─────────────────────────────────────────────────────────┐
│                    Mobile App (React Native)             │
├─────────────────────────────────────────────────────────┤
│  ┌──────────┐  ┌──────────┐  ┌──────────┐             │
│  │   Auth   │  │   Map    │  │ Profile  │             │
│  │  Screen  │  │  Screen  │  │  Screen  │             │
│  └──────────┘  └──────────┘  └──────────┘             │
│                                                          │
│  ┌──────────────────────────────────────────────────┐  │
│  │         Navigation (React Navigation)             │  │
│  └──────────────────────────────────────────────────┘  │
│                                                          │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐             │
│  │   Auth   │  │ Location │  │   Run    │             │
│  │ Service  │  │ Service  │  │ Service  │             │
│  └──────────┘  └──────────┘  └──────────┘             │
│                                                          │
│  ┌──────────────────────────────────────────────────┐  │
│  │         Local Storage (AsyncStorage)              │  │
│  └──────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────┘
                          │
                          ▼
┌─────────────────────────────────────────────────────────┐
│                    Firebase Backend                      │
├─────────────────────────────────────────────────────────┤
│  ┌──────────┐  ┌──────────┐  ┌──────────┐             │
│  │   Auth   │  │Firestore │  │ Storage  │             │
│  └──────────┘  └──────────┘  └──────────┘             │
│                                                          │
│  ┌──────────────────────────────────────────────────┐  │
│  │         Cloud Functions                           │  │
│  │  - claimZones()                                   │  │
│  │  - updateLeaderboard()                            │  │
│  │  - sendNotifications()                            │  │
│  └──────────────────────────────────────────────────┘  │
│                                                          │
│  ┌──────────────────────────────────────────────────┐  │
│  │         Cloud Messaging (FCM)                     │  │
│  └──────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────┘
```

## Data Flow

### 1. User Authentication
```
User → AuthScreen → authService → Firebase Auth → Firestore (create user doc)
```

### 2. Run Tracking
```
User clicks "Start Run"
  ↓
locationService.startTracking()
  ↓
GPS points collected every 3s
  ↓
Points stored in memory + rendered on map
  ↓
User clicks "Stop Run"
  ↓
Calculate: distance, duration, zones
  ↓
Save to Firestore (or AsyncStorage if offline)
  ↓
Call Cloud Function: claimZones()
  ↓
Update zone ownership in Firestore
  ↓
Update user stats
```

### 3. Zone Capture
```
GPS points → zoneUtils.calculateCapturedZones()
  ↓
Filter zones (≥2 GPS points per zone)
  ↓
Send to Cloud Function with GPS data
  ↓
Cloud Function validates:
  - Speed check (≤15 m/s)
  - No teleportation
  - Timestamp validation
  ↓
Update zones/{zoneId} ownership
  ↓
Send FCM notification to previous owner
```

## Database Schema

### users/{uid}
```typescript
{
  uid: string
  name: string
  email: string
  city: string
  totalDistance: number  // meters
  totalZones: number
  badges: string[]
  isPremium: boolean
  createdAt: Timestamp
  profileImage?: string
}
```

### users/{uid}/runs/{runId}
```typescript
{
  userId: string
  distance: number  // meters
  duration: number  // seconds
  avgPace: number   // min/km
  gpsPoints: GpsPoint[]
  zonesCaptured: string[]
  startedAt: Timestamp
  endedAt: Timestamp
  polyline: string  // JSON encoded coordinates
}
```

### zones/{zoneId}
```typescript
{
  id: string  // format: "latCell_lonCell"
  owner: string | null  // userId
  lastClaimedAt: Timestamp | null
  claimsCount: number
}
```

### challenges/{id}
```typescript
{
  title: string
  description: string
  startAt: Timestamp
  endAt: Timestamp
  goalType: 'zones' | 'distance'
  goalValue: number
  participants: string[]  // userIds
}
```

## Security

### Firestore Rules
- Users can only write their own data
- Zones can only be written by Cloud Functions
- All reads are public (for leaderboards)
- Runs are user-specific

### Anti-Cheat Measures
1. **Speed validation**: Max 15 m/s
2. **GPS consistency**: No teleportation
3. **Server timestamps**: Prevent time manipulation
4. **Minimum points**: ≥2 GPS points per zone
5. **Cloud Function validation**: All zone claims verified server-side

## Performance Optimizations

1. **Offline support**: Save runs locally, sync when online
2. **Batch writes**: Update multiple zones in single transaction
3. **Cached leaderboards**: Pre-computed rankings
4. **Lazy loading**: Load map zones on-demand
5. **Background location**: Continue tracking when app backgrounded

## Scalability Considerations

1. **Zone partitioning**: Shard zones by city
2. **Leaderboard caching**: Update every 5 minutes
3. **CDN for tiles**: Use OSM tile CDN
4. **Function optimization**: Minimize cold starts
5. **Database indexing**: Index on totalZones, totalDistance

## Future Enhancements

1. **Real-time multiplayer**: See other runners live
2. **Clubs/Teams**: Group competitions
3. **AR features**: Augmented reality zone visualization
4. **Social features**: Friend challenges, chat
5. **Advanced analytics**: ML-based insights
6. **Multi-city support**: Expand beyond Lahore
