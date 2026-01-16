# Firebase Seed Data - Challenges

Add these challenges to your Firestore `challenges` collection for testing:

## Challenge 1: Weekend Warrior
```json
{
  "title": "Weekend Warrior",
  "description": "Capture 5 zones this weekend and earn the Weekend Warrior badge!",
  "goalType": "zones",
  "goalValue": 5,
  "reward": "Weekend Warrior Badge 🏃",
  "startAt": "2024-12-07T00:00:00Z",
  "endAt": "2024-12-08T23:59:59Z",
  "participants": []
}
```

## Challenge 2: Distance Master
```json
{
  "title": "Distance Master",
  "description": "Run a total of 10 kilometers this week",
  "goalType": "distance",
  "goalValue": 10,
  "reward": "Distance Master Badge 🏅",
  "startAt": "2024-12-02T00:00:00Z",
  "endAt": "2024-12-08T23:59:59Z",
  "participants": []
}
```

## Challenge 3: Territory Expansion
```json
{
  "title": "Territory Expansion",
  "description": "Capture 20 new zones in Lahore",
  "goalType": "zones",
  "goalValue": 20,
  "reward": "Territory King Badge 👑",
  "startAt": "2024-12-01T00:00:00Z",
  "endAt": "2024-12-31T23:59:59Z",
  "participants": []
}
```

## Challenge 4: Marathon Month
```json
{
  "title": "Marathon Month",
  "description": "Run 42 kilometers total this month",
  "goalType": "distance",
  "goalValue": 42,
  "reward": "Marathon Badge 🏃‍♂️ + Premium Trial",
  "startAt": "2024-12-01T00:00:00Z",
  "endAt": "2024-12-31T23:59:59Z",
  "participants": []
}
```

## Challenge 5: Daily Streak
```json
{
  "title": "7-Day Streak",
  "description": "Complete at least one run every day for 7 days",
  "goalType": "runs",
  "goalValue": 7,
  "reward": "Consistency Badge 🔥",
  "startAt": "2024-12-02T00:00:00Z",
  "endAt": "2024-12-08T23:59:59Z",
  "participants": []
}
```

## How to Add to Firestore

### Using Firebase Console:
1. Go to Firebase Console → Firestore Database
2. Click "Start collection" → Enter "challenges"
3. Add each challenge as a new document
4. Use auto-generated IDs
5. Convert date strings to Timestamp type

### Using Firebase Admin SDK:
```javascript
const admin = require('firebase-admin');
admin.initializeApp();
const db = admin.firestore();

const challenges = [
  {
    title: "Weekend Warrior",
    description: "Capture 5 zones this weekend and earn the Weekend Warrior badge!",
    goalType: "zones",
    goalValue: 5,
    reward: "Weekend Warrior Badge 🏃",
    startAt: admin.firestore.Timestamp.fromDate(new Date('2024-12-07T00:00:00Z')),
    endAt: admin.firestore.Timestamp.fromDate(new Date('2024-12-08T23:59:59Z')),
    participants: []
  },
  // ... add other challenges
];

challenges.forEach(async (challenge) => {
  await db.collection('challenges').add(challenge);
  console.log('Added challenge:', challenge.title);
});
```

## Testing
After adding challenges:
1. Open TerraX app
2. Navigate to Challenges tab (🎯)
3. You should see all active challenges
4. Click "Join Challenge" to participate
5. Complete runs to track progress
