# TerraX Setup Guide

Complete step-by-step guide to get TerraX running.

## Prerequisites

- Node.js 18+ installed
- npm or yarn
- Expo CLI (`npm install -g expo-cli`)
- EAS CLI (`npm install -g eas-cli`)
- Firebase account
- Android Studio (for Android) or Xcode (for iOS)

## Step 1: Firebase Setup

### 1.1 Create Firebase Project
1. Go to https://console.firebase.google.com
2. Click "Add project"
3. Name it "TerraX" (or your preferred name)
4. Disable Google Analytics (optional for MVP)

### 1.2 Enable Authentication
1. In Firebase Console, go to Authentication
2. Click "Get Started"
3. Enable "Email/Password" sign-in method

### 1.3 Create Firestore Database
1. Go to Firestore Database
2. Click "Create database"
3. Start in **production mode**
4. Choose your region (closest to Lahore: asia-south1)

### 1.4 Enable Storage
1. Go to Storage
2. Click "Get Started"
3. Use default security rules for now

### 1.5 Enable Cloud Messaging
1. Go to Cloud Messaging
2. Note your Server Key (for push notifications)

### 1.6 Get Firebase Config
1. Go to Project Settings (gear icon)
2. Scroll to "Your apps"
3. Click "Add app" → Web (</>) icon
4. Register app as "TerraX Web"
5. Copy the firebaseConfig object

### 1.7 Update Firebase Config
Open `src/config/firebase.ts` and replace with your config:

```typescript
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT.appspot.com",
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "YOUR_APP_ID"
};
```

## Step 2: Install Dependencies

```bash
cd TerraX
npm install
```

## Step 3: Deploy Firebase Functions

```bash
# Install Firebase CLI
npm install -g firebase-tools

# Login to Firebase
firebase login

# Initialize Firebase (if not done)
firebase init

# Deploy functions
cd firebase-functions
npm install
cd ..
firebase deploy --only functions
```

## Step 4: Deploy Firestore Rules

```bash
firebase deploy --only firestore:rules
```

## Step 5: Run the App

### Development Mode
```bash
npm start
```

Then:
- Press `a` for Android
- Press `i` for iOS
- Press `w` for web
- Scan QR code with Expo Go app

### Build APK (Android)

```bash
# Login to EAS
eas login

# Configure EAS
eas build:configure

# Build APK
npm run build:android
```

## Step 6: Configure MapLibre (Optional - for OSM tiles)

The current implementation uses react-native-maps. To switch to MapLibre:

1. Install MapLibre:
```bash
npm install @maplibre/maplibre-react-native
```

2. Update MapScreen.tsx to use MapLibre
3. Configure OSM tile server URL

## Step 7: Test the App

1. Sign up with email/password
2. Grant location permissions
3. Start a run
4. Move around (or simulate location)
5. Stop run
6. Check profile stats
7. View leaderboard

## Troubleshooting

### Location not working
- Ensure location permissions are granted
- Check app.json has correct permission strings
- For iOS: Check Info.plist entries
- For Android: Check AndroidManifest.xml

### Firebase errors
- Verify firebaseConfig is correct
- Check Firebase console for enabled services
- Ensure Firestore rules are deployed

### Build errors
- Clear cache: `expo start -c`
- Reinstall: `rm -rf node_modules && npm install`
- Check Expo SDK compatibility

## Next Steps

1. Upload Figma designs
2. Match UI to Figma specifications
3. Implement MapLibre with OSM tiles
4. Add zone grid overlay
5. Implement challenges system
6. Add Sentry crash reporting
7. Set up CI/CD pipeline
8. Test on real devices

## Environment Variables

Create `.env` file (copy from `.env.example`):

```
FIREBASE_API_KEY=your_key
FIREBASE_AUTH_DOMAIN=your_domain
FIREBASE_PROJECT_ID=your_project
FIREBASE_STORAGE_BUCKET=your_bucket
FIREBASE_MESSAGING_SENDER_ID=your_sender
FIREBASE_APP_ID=your_app_id
SENTRY_DSN=your_sentry_dsn
```

## Support

For issues, check:
- Expo documentation: https://docs.expo.dev
- Firebase documentation: https://firebase.google.com/docs
- React Navigation: https://reactnavigation.org
