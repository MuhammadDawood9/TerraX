# Expo + Firebase Setup for TerraX

## ✅ What's Already Done

1. ✅ Firebase config added to `src/config/firebase.ts`
2. ✅ `google-services.json` placed in project root
3. ✅ `app.json` updated with Firebase configuration
4. ✅ Android package name matches: `terrax.com.app`

## Important: You're Using Expo!

Since you're using **Expo**, you **DON'T need to manually edit Gradle files**. Expo handles all native configuration automatically.

### The Gradle instructions from Firebase are for:
- ❌ Pure React Native projects (without Expo)
- ❌ Native Android projects

### For Expo (your case):
- ✅ Just keep `google-services.json` in the root
- ✅ Reference it in `app.json` (already done)
- ✅ Expo will handle the rest automatically

## How to Build Your App

### Option 1: Development Build (Recommended)

```bash
# Install EAS CLI
npm install -g eas-cli

# Login to Expo
eas login

# Configure EAS
eas build:configure

# Build for Android
eas build --platform android --profile development

# Build for iOS
eas build --platform ios --profile development
```

### Option 2: Expo Go (Limited Firebase Support)

**Note**: Firebase native modules don't work well with Expo Go. You need a development build.

```bash
npm start
```

Then scan QR code with Expo Go app (but Firebase features may not work).

## Testing Firebase Connection

### 1. Run Development Build

```bash
npm start
```

### 2. Test Authentication

1. Open the app
2. Try to sign up with email/password
3. Check Firebase Console → Authentication
4. You should see the new user!

### 3. Test Firestore

1. Complete a run in the app
2. Check Firebase Console → Firestore
3. You should see `users` and `runs` collections

## If You Need Native Build

If you want to build the native Android project yourself:

```bash
# Generate native Android project
npx expo prebuild

# This will create android/ and ios/ folders
# Then you can follow Firebase's Gradle instructions
```

But for most cases, **EAS Build is easier and recommended**.

## Common Issues

### "Firebase not working in Expo Go"
- **Solution**: Use development build with `eas build`
- Expo Go doesn't support native Firebase modules

### "google-services.json not found"
- **Solution**: Make sure it's in the project root
- Check `app.json` has `"googleServicesFile": "./google-services.json"`

### "Package name mismatch"
- **Solution**: Ensure `app.json` package matches `google-services.json`
- Current: `terrax.com.app` ✅

## Next Steps

1. ✅ Firebase configured
2. → Enable Authentication in Firebase Console
3. → Enable Firestore in Firebase Console
4. → Build development build: `eas build --platform android --profile development`
5. → Test the app!

## Quick Test (Web)

You can test Firebase on web without building:

```bash
npm run web
```

This will open in browser and Firebase should work!

## Summary

**You DON'T need to edit Gradle files manually!**

Expo handles all native configuration automatically when you:
1. Have `google-services.json` in root ✅
2. Reference it in `app.json` ✅
3. Build with EAS or `expo prebuild` ✅

You're all set! 🎉
