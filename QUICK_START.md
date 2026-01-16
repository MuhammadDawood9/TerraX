# TerraX Quick Start Guide

## ✅ Setup Complete!

Your Firebase is now properly configured and ready to use!

## What Was Fixed

1. ✅ Removed incompatible native Firebase packages (`@react-native-firebase/*`)
2. ✅ Using Firebase Web SDK (`firebase` package) - works with Expo
3. ✅ Firebase config updated with your credentials
4. ✅ `google-services.json` in place for Android builds
5. ✅ `app.json` configured correctly

## Your Firebase Configuration

- **Project ID**: terrax-6b204
- **Package Name**: terrax.com.app
- **API Key**: Configured ✅
- **Config File**: `src/config/firebase.ts`

## How to Run the App

### 1. Start Development Server

```bash
cd TerraX
npm start
```

### 2. Choose Platform

After starting, you'll see options:
- Press `w` - Open in web browser (easiest to test Firebase)
- Press `a` - Open on Android device/emulator
- Press `i` - Open on iOS simulator (Mac only)

### 3. Test Firebase

1. Open the app
2. Try to sign up with email/password
3. Check Firebase Console → Authentication
4. You should see the new user!

## Important: Enable Firebase Services

Before testing, make sure these are enabled in Firebase Console:

### 1. Authentication
- Go to: https://console.firebase.google.com/project/terrax-6b204/authentication
- Click "Get started"
- Enable "Email/Password"

### 2. Firestore Database
- Go to: https://console.firebase.google.com/project/terrax-6b204/firestore
- Click "Create database"
- Choose "Production mode"
- Region: asia-south1 (Mumbai)

### 3. Storage
- Go to: https://console.firebase.google.com/project/terrax-6b204/storage
- Click "Get started"
- Use default rules

## Testing on Web (Easiest)

```bash
npm start
# Press 'w' for web
```

This opens in your browser and Firebase will work immediately!

## Testing on Android

### Option 1: Physical Device
1. Install Expo Go app from Play Store
2. Run `npm start`
3. Scan QR code with Expo Go

### Option 2: Android Emulator
1. Install Android Studio
2. Create an emulator
3. Run `npm start`
4. Press `a`

## Common Issues

### "Firebase not initialized"
- Check `src/config/firebase.ts` has correct values
- Make sure you enabled services in Firebase Console

### "Permission denied"
- Enable Authentication in Firebase Console
- Enable Firestore in Firebase Console

### "Module not found"
- Run `npm install`
- Clear cache: `npm start -- --clear`

## Project Structure

```
TerraX/
├── src/
│   ├── config/
│   │   └── firebase.ts          ← Firebase configuration
│   ├── screens/
│   │   ├── AuthScreen.tsx       ← Login/Signup
│   │   ├── MapScreen.tsx        ← Map + GPS tracking
│   │   ├── ProfileScreen.tsx    ← User profile
│   │   └── LeaderboardScreen.tsx
│   ├── services/
│   │   ├── authService.ts       ← Auth functions
│   │   ├── locationService.ts   ← GPS tracking
│   │   └── runService.ts        ← Run management
│   └── utils/
│       └── zoneUtils.ts         ← Zone calculations
├── google-services.json         ← Android Firebase config
└── app.json                     ← Expo configuration
```

## Next Steps

1. ✅ Firebase connected
2. → Enable Firebase services (Auth, Firestore, Storage)
3. → Run `npm start` and test
4. → Add your Figma designs
5. → Implement MapLibre for maps
6. → Deploy to app stores

## Useful Commands

```bash
# Start development server
npm start

# Clear cache and restart
npm start -- --clear

# Build for Android
npm run build:android

# Build for iOS
npm run build:ios

# Run on web
npm run web
```

## Firebase Console Links

- **Project**: https://console.firebase.google.com/project/terrax-6b204
- **Authentication**: https://console.firebase.google.com/project/terrax-6b204/authentication
- **Firestore**: https://console.firebase.google.com/project/terrax-6b204/firestore
- **Storage**: https://console.firebase.google.com/project/terrax-6b204/storage

## Support

If you encounter issues:
1. Check Firebase Console for errors
2. Check Expo dev tools for errors
3. Clear cache: `npm start -- --clear`
4. Reinstall: `rm -rf node_modules && npm install`

## You're Ready! 🎉

Your app is now connected to Firebase and ready to run!

Just:
1. Enable Firebase services in console
2. Run `npm start`
3. Press `w` to test on web
4. Try signing up!
