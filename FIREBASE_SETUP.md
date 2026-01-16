# Firebase Setup Guide for TerraX

## 1. Create Firebase Project

1. Go to https://console.firebase.google.com
2. Click "Add project"
3. Name it: **TerraX** (or your preferred name)
4. Disable Google Analytics (optional for MVP)
5. Click "Create project"

## 2. Enable Authentication

1. In Firebase Console, go to **Authentication**
2. Click "Get Started"
3. Click on "Email/Password" under Sign-in method
4. Toggle **Enable**
5. Click "Save"

## 3. Create Firestore Database

1. Go to **Firestore Database** in sidebar
2. Click "Create database"
3. Select **"Start in production mode"**
4. Choose region: **asia-south1 (Mumbai)** - closest to Lahore
5. Click "Enable"

### Database Structure

Firestore will auto-create collections when you write data. Here's what will be created:

```
firestore/
├── users/{userId}
│   ├── name: string
│   ├── email: string
│   ├── city: string
│   ├── totalDistance: number
│   ├── totalZones: number
│   ├── badges: array
│   ├── isPremium: boolean
│   ├── createdAt: timestamp
│   └── runs/{runId}  (subcollection)
│       ├── distance: number
│       ├── duration: number
│       ├── avgPace: number
│       ├── gpsPoints: array
│       ├── zonesCaptured: array
│       ├── startedAt: timestamp
│       └── endedAt: timestamp
│
├── zones/{zoneId}
│   ├── owner: string (userId)
│   ├── lastClaimedAt: timestamp
│   └── claimsCount: number
│
├── challenges/{challengeId}
│   ├── title: string
│   ├── description: string
│   ├── startAt: timestamp
│   ├── endAt: timestamp
│   ├── goalType: string ('zones' | 'distance')
│   ├── goalValue: number
│   └── participants: array
│
└── leaderboards/{scope}
    ├── entries: array
    └── lastUpdated: timestamp
```

## 4. Deploy Security Rules

1. In Firebase Console, go to **Firestore Database**
2. Click on **Rules** tab
3. Copy the rules from `firestore.rules` file
4. Click "Publish"

Or deploy via CLI:
```bash
firebase deploy --only firestore:rules
```

## 5. Enable Cloud Storage

1. Go to **Storage** in sidebar
2. Click "Get Started"
3. Use default security rules for now
4. Choose same region: **asia-south1**
5. Click "Done"

## 6. Enable Cloud Messaging (FCM)

1. Go to **Cloud Messaging** in sidebar
2. Note your **Server Key** (for push notifications)
3. Save it for later use

## 7. Get Firebase Config

1. Go to **Project Settings** (gear icon)
2. Scroll to "Your apps"
3. Click **Web** icon (</>)
4. Register app as "TerraX Web"
5. Copy the `firebaseConfig` object

### Update Your App Config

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

## 8. Set Up Firebase CLI (for Cloud Functions)

```bash
# Install Firebase CLI globally
npm install -g firebase-tools

# Login to Firebase
firebase login

# Initialize Firebase in your project
cd TerraX
firebase init

# Select:
# - Firestore
# - Functions
# - Storage

# Choose your existing project
# Use default file names
```

## 9. Deploy Cloud Functions

```bash
cd firebase-functions
npm install
cd ..
firebase deploy --only functions
```

## 10. Create Indexes (Optional but Recommended)

For better query performance, create these indexes:

1. Go to **Firestore Database** → **Indexes** tab
2. Click "Create Index"

### Index 1: Leaderboard by Zones
- Collection: `users`
- Fields:
  - `totalZones` (Descending)
  - `__name__` (Ascending)
- Query scope: Collection

### Index 2: Leaderboard by Distance
- Collection: `users`
- Fields:
  - `totalDistance` (Descending)
  - `__name__` (Ascending)
- Query scope: Collection

### Index 3: User Runs by Date
- Collection: `users/{userId}/runs`
- Fields:
  - `startedAt` (Descending)
  - `__name__` (Ascending)
- Query scope: Collection group

## 11. Test Your Setup

Run the app and try:
1. Sign up with email/password
2. Check if user document is created in Firestore
3. Start a run and check if GPS tracking works
4. Stop run and verify run document is saved

## 12. Monitor Usage

Keep an eye on:
- **Firestore**: Free tier = 50K reads/day, 20K writes/day
- **Storage**: Free tier = 5GB
- **Cloud Functions**: Free tier = 2M invocations/month

## Troubleshooting

### "Permission denied" errors
- Check your security rules are deployed
- Verify user is authenticated before writing

### "Index required" errors
- Firestore will show a link to create the index
- Click the link and it will auto-create it

### Cloud Functions not working
- Check function logs: `firebase functions:log`
- Verify functions are deployed: `firebase functions:list`

## Next Steps

1. ✅ Firebase configured
2. ✅ Database created
3. ✅ Security rules deployed
4. ✅ Cloud Functions deployed
5. → Add Figma UI designs
6. → Implement MapLibre with OSM tiles
7. → Test on real devices
8. → Deploy to app stores

## Useful Commands

```bash
# View Firestore data
firebase firestore:indexes

# View function logs
firebase functions:log

# Deploy everything
firebase deploy

# Deploy only functions
firebase deploy --only functions

# Deploy only rules
firebase deploy --only firestore:rules
```

## Cost Estimation (Free Tier)

- **Firestore**: 50K reads + 20K writes/day = FREE
- **Authentication**: Unlimited = FREE
- **Storage**: 5GB = FREE
- **Cloud Functions**: 2M invocations/month = FREE
- **Hosting**: 10GB/month = FREE

For 1000 active users, you'll likely stay within free tier for MVP.

## Security Best Practices

1. ✅ Never commit Firebase config with sensitive keys
2. ✅ Use environment variables for production
3. ✅ Enable App Check for production
4. ✅ Set up billing alerts
5. ✅ Review security rules regularly
6. ✅ Use Firebase Admin SDK for server operations
7. ✅ Implement rate limiting in Cloud Functions

## Support

- Firebase Docs: https://firebase.google.com/docs
- Firestore Docs: https://firebase.google.com/docs/firestore
- Stack Overflow: Tag `firebase` or `google-cloud-firestore`
