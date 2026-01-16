# How to Run TerraX App

## ✅ Setup Complete!

All dependencies are installed and Firebase is configured.

## Run the App

### Step 1: Open Terminal

Open a **new terminal/command prompt** in the TerraX folder:

```bash
cd "E:\TerraX App\TerraX"
```

### Step 2: Start Development Server

```bash
npm start
```

### Step 3: Choose Platform

After the server starts, you'll see a menu. Press:

- **`w`** - Open in web browser (recommended for testing Firebase)
- **`a`** - Open on Android device/emulator (see Android Setup below)
- **`i`** - Open on iOS simulator (Mac only)

## 📱 Running on Android

### Quick Start (Easiest Method)

**Option 1: Double-click the batch file**
```
TerraX/run-android.bat
```

**Option 2: Use command line**
```bash
cd TerraX
npx expo start --port 8082

# Then press 'a' to run on Android
```

### Detailed Android Setup

See **[ANDROID_STUDIO_SETUP.md](./ANDROID_STUDIO_SETUP.md)** for complete instructions including:

1. **Android Emulator Setup** (for testing without a phone)
2. **Physical Device Setup** (for GPS testing)
3. **Building APK** (for distribution)
4. **Troubleshooting** common issues

### Prerequisites for Android

1. **Android Studio** installed
2. **Android SDK** installed (via Android Studio)
3. **USB Debugging** enabled (for physical device)
4. **adb** in PATH (comes with Android SDK)

### Quick Android Commands

```bash
# Check connected devices
adb devices

# Run on Android
npx expo run:android

# Build APK
npx expo run:android --variant release

# Install APK
adb install android/app/build/outputs/apk/release/app-release.apk
```

### Testing GPS on Android

**On Emulator:**
1. Click **⋮ (More)** in emulator
2. Go to **Location** tab
3. Set location: `31.5204, 74.3587` (Lahore)
4. Or use **Routes** to simulate movement

**On Physical Device:**
1. Enable **Location Services**
2. Grant **Location Permission** to TerraX
3. Go outside for better GPS signal
4. Start a run and move around

### Step 4: Test Firebase

1. The app will open in your browser
2. Try to **sign up** with:
   - Email: `test@example.com`
   - Password: `password123`
3. Check Firebase Console to see the new user!

## Before Testing - Enable Firebase Services

### 1. Enable Authentication

1. Go to: https://console.firebase.google.com/project/terrax-6b204/authentication
2. Click **"Get started"**
3. Click **"Email/Password"**
4. Toggle **Enable**
5. Click **"Save"**

### 2. Enable Firestore

1. Go to: https://console.firebase.google.com/project/terrax-6b204/firestore
2. Click **"Create database"**
3. Select **"Start in production mode"**
4. Choose region: **asia-south1 (Mumbai)**
5. Click **"Enable"**

### 3. Enable Storage

1. Go to: https://console.firebase.google.com/project/terrax-6b204/storage
2. Click **"Get started"**
3. Click **"Next"** (default rules)
4. Choose region: **asia-south1**
5. Click **"Done"**

## Troubleshooting

### Port Already in Use

If you see "Port 8081 is being used", just press **Y** to use a different port.

### Clear Cache

If you encounter errors:

```bash
npm start -- --clear
```

### Reinstall Dependencies

If nothing works:

```bash
rm -rf node_modules
npm install
npm start
```

## What to Test

### 1. Authentication
- Sign up with email/password
- Check Firebase Console → Authentication
- You should see the new user!

### 2. User Profile
- After signing up, you'll see the profile screen
- Check Firebase Console → Firestore
- You should see a `users` collection with your user data

### 3. Map Screen
- Navigate to the Map tab
- Grant location permissions
- You should see the map

## Quick Commands

```bash
# Start development server
npm start

# Start with cache cleared
npm start -- --clear

# Run on web only
npm run web

# Run on Android
npm run android

# Run on iOS (Mac only)
npm run ios
```

## Firebase Console Quick Links

- **Project Overview**: https://console.firebase.google.com/project/terrax-6b204
- **Authentication**: https://console.firebase.google.com/project/terrax-6b204/authentication
- **Firestore**: https://console.firebase.google.com/project/terrax-6b204/firestore
- **Storage**: https://console.firebase.google.com/project/terrax-6b204/storage

## Expected Behavior

### On First Run:
1. You'll see the **AuthScreen** (Login/Signup)
2. Sign up with email/password
3. User document is created in Firestore
4. You'll be redirected to the app

### After Login:
1. **Map Tab**: Shows map with your location
2. **Leaderboard Tab**: Shows rankings (empty at first)
3. **Profile Tab**: Shows your stats

## Next Steps After Testing

1. ✅ Test authentication
2. ✅ Test user creation in Firestore
3. → Add Figma designs
4. → Implement MapLibre for better maps
5. → Test GPS tracking
6. → Test zone capture
7. → Deploy to app stores

## You're Ready! 🚀

Just run:
```bash
npm start
```

Then press **`w`** to open in browser and test!
