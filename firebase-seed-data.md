# Firebase Seed Data (Optional Test Data)

## You DON'T Need to Create Collections Manually!

The app will automatically create collections when users sign up and use the app.

However, if you want to add test data for development, here's how:

## Option 1: Let the App Create Everything (Recommended)

1. Enable Firestore in Firebase Console
2. Deploy security rules
3. Run your app
4. Sign up with a test account
5. Collections will be created automatically!

## Option 2: Add Sample Data Manually

### Step 1: Create `users` Collection

1. In Firestore Console, click **"Start collection"**
2. Collection ID: `users`
3. Click "Next"

#### Add First Document:
- Document ID: `testuser123` (or "Auto-ID")
- Fields:
  ```
  name: "Test User"
  email: "test@example.com"
  city: "Lahore"
  totalDistance: 0
  totalZones: 0
  badges: [] (array)
  isPremium: false
  createdAt: (timestamp) - click "timestamp" and use current time
  ```
4. Click "Save"

### Step 2: Create `challenges` Collection

1. Click **"Start collection"**
2. Collection ID: `challenges`
3. Click "Next"

#### Add Sample Challenge:
- Document ID: Auto-ID
- Fields:
  ```
  title: "Weekly Warrior"
  description: "Capture 10 zones this week"
  startAt: (timestamp) - start of current week
  endAt: (timestamp) - end of current week
  goalType: "zones"
  goalValue: 10
  participants: [] (array)
  ```
4. Click "Save"

### Step 3: Don't Create `zones` Collection Yet

The `zones` collection will be created automatically when:
- A user completes their first run
- The Cloud Function processes zone captures

## Option 3: Use Firebase CLI to Seed Data (Advanced)

Create a seed script:

```javascript
// firebase-functions/seed.js
const admin = require('firebase-admin');
admin.initializeApp();
const db = admin.firestore();

async function seedData() {
  // Create test user
  await db.collection('users').doc('testuser123').set({
    name: 'Test User',
    email: 'test@example.com',
    city: 'Lahore',
    totalDistance: 0,
    totalZones: 0,
    badges: [],
    isPremium: false,
    createdAt: admin.firestore.FieldValue.serverTimestamp()
  });

  // Create sample challenge
  await db.collection('challenges').add({
    title: 'Weekly Warrior',
    description: 'Capture 10 zones this week',
    startAt: new Date(),
    endAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
    goalType: 'zones',
    goalValue: 10,
    participants: []
  });

  console.log('Seed data created!');
  process.exit(0);
}

seedData().catch(console.error);
```

Run it:
```bash
cd firebase-functions
node seed.js
```

## What Happens When App Runs?

### 1. User Signs Up
```
users/
└── {userId}/
    ├── name: "John Doe"
    ├── email: "john@example.com"
    ├── city: "Lahore"
    ├── totalDistance: 0
    ├── totalZones: 0
    ├── badges: []
    ├── isPremium: false
    └── createdAt: timestamp
```

### 2. User Completes First Run
```
users/
└── {userId}/
    └── runs/
        └── {runId}/
            ├── distance: 5000
            ├── duration: 1800
            ├── avgPace: 6.0
            ├── gpsPoints: [...]
            ├── zonesCaptured: ["31.5_74.3", "31.5_74.4"]
            ├── startedAt: timestamp
            └── endedAt: timestamp
```

### 3. Zones Get Captured
```
zones/
├── 31.5_74.3/
│   ├── owner: "userId123"
│   ├── lastClaimedAt: timestamp
│   └── claimsCount: 1
└── 31.5_74.4/
    ├── owner: "userId123"
    ├── lastClaimedAt: timestamp
    └── claimsCount: 1
```

## Recommended Approach

### For Development:
1. ✅ Enable Firestore
2. ✅ Deploy security rules
3. ✅ Run the app
4. ✅ Create a test account
5. ✅ Let the app create collections naturally

### For Testing:
- Use Firebase Emulator Suite (local testing)
- No need to pollute production database

```bash
firebase emulators:start
```

## Summary

**You should NOT manually create collections!**

Just:
1. Enable Firestore in Firebase Console
2. Choose region: asia-south1
3. Deploy security rules
4. Run your app
5. Sign up with test account
6. Collections will appear automatically ✨

The first time a user signs up, Firestore will:
- Create `users` collection
- Add the user document
- Everything else follows naturally

## When Collections Appear

| Action | Collection Created |
|--------|-------------------|
| User signs up | `users/` |
| User completes run | `users/{id}/runs/` |
| Zone captured | `zones/` |
| Admin creates challenge | `challenges/` |
| Leaderboard updates | `leaderboards/` |

All automatic! 🎉
