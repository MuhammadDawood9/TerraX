# TerraX - Gamified Fitness App

Turn Lahore into a grid-based territory game where users capture real-world zones by running, walking, or cycling.

## Tech Stack

- **Frontend**: React Native + Expo + TypeScript
- **Navigation**: React Navigation
- **Maps**: React Native Maps (OSM tiles)
- **Backend**: Firebase (Auth, Firestore, Storage, Cloud Functions, FCM)
- **Local Storage**: AsyncStorage
- **Location**: expo-location
- **Analytics**: Firebase Analytics
- **Crash Reporting**: Sentry

## Setup Instructions

### 1. Install Dependencies
```bash
cd TerraX
npm install
```

### 2. Configure Firebase
1. Create a Firebase project at https://console.firebase.google.com
2. Enable Authentication (Email/Password)
3. Create Firestore database
4. Enable Storage
5. Copy your Firebase config to `src/config/firebase.ts`

### 3. Run the App
```bash
# iOS
npm run ios

# Android
npm run android

# Web
npm run web
```

## Project Structure

```
TerraX/
├── src/
│   ├── config/
│   │   └── firebase.ts          # Firebase configuration
│   ├── navigation/
│   │   └── AppNavigator.tsx     # Main navigation
│   ├── screens/
│   │   ├── AuthScreen.tsx       # Login/Signup
│   │   ├── MapScreen.tsx        # Map + Run tracking
│   │   ├── ProfileScreen.tsx    # User profile
│   │   └── LeaderboardScreen.tsx
│   ├── services/
│   │   ├── authService.ts       # Authentication logic
│   │   ├── locationService.ts   # GPS tracking
│   │   └── runService.ts        # Run management
│   ├── utils/
│   │   └── zoneUtils.ts         # Zone calculations
│   └── types/
│       └── index.ts             # TypeScript types
├── App.tsx
└── app.json
```

## Core Features

### ✅ Implemented
- Firebase Authentication (Email/Password)
- User profile with stats
- GPS location tracking
- Run tracking with polyline display
- Zone calculation utilities
- Distance calculation
- Anti-cheat validation
- Offline run storage
- Leaderboard

### 🚧 To Implement
- MapLibre integration with OSM tiles
- Zone grid overlay on map
- Zone capture Cloud Function
- Firebase Cloud Messaging
- Challenges system
- Badges
- Premium features
- Sentry integration

## Firebase Firestore Structure

```
users/{uid}
  - name, email, city
  - totalDistance, totalZones
  - badges[], isPremium
  - createdAt

users/{uid}/runs/{runId}
  - distance, duration, avgPace
  - gpsPoints[], zonesCaptured[]
  - startedAt, endedAt

zones/{zoneId}
  - owner, lastClaimedAt
  - claimsCount

challenges/{id}
  - title, description
  - startAt, endAt
  - goalType, goalValue
  - participants[]
```

## Next Steps

1. Replace Firebase config with your credentials
2. Upload Figma designs and match UI styling
3. Implement MapLibre with OSM tiles
4. Create Firebase Cloud Functions for zone validation
5. Add zone grid overlay
6. Implement challenges system
7. Set up Sentry
8. Configure EAS Build for APK generation

## License

MIT
