# Running TerraX in Android Studio

## Prerequisites

### 1. Install Required Software

#### Android Studio
1. Download from: https://developer.android.com/studio
2. Install with default settings
3. Open Android Studio
4. Go to **Tools → SDK Manager**
5. Install:
   - ✅ Android SDK Platform 33 (or latest)
   - ✅ Android SDK Build-Tools
   - ✅ Android Emulator
   - ✅ Android SDK Platform-Tools

#### Java Development Kit (JDK)
- Android Studio includes JDK
- Or download JDK 17: https://adoptium.net/

#### Node.js
- Already installed (you're running the dev server)
- Verify: `node --version` (should be v18+)

---

## Method 1: Run on Android Emulator (Recommended for Testing)

### Step 1: Create Android Virtual Device (AVD)

1. Open **Android Studio**
2. Click **More Actions → Virtual Device Manager**
3. Click **Create Device**
4. Select a device (e.g., **Pixel 5**)
5. Click **Next**
6. Download a system image:
   - Recommended: **Android 13 (API 33)** or **Android 14 (API 34)**
   - Click **Download** next to the system image
7. Click **Next** → **Finish**

### Step 2: Start the Emulator

1. In **Device Manager**, click **▶ Play** button next to your AVD
2. Wait for emulator to boot (takes 1-2 minutes first time)
3. Emulator should show Android home screen

### Step 3: Run TerraX on Emulator

```bash
# Make sure dev server is running
cd TerraX
npx expo start --port 8082

# In another terminal, run on Android
npx expo run:android
```

**Or press `a` in the Expo terminal to open on Android**

---

## Method 2: Run on Physical Android Device (Best for GPS Testing)

### Step 1: Enable Developer Options on Phone

1. Open **Settings** on your Android phone
2. Go to **About Phone**
3. Tap **Build Number** 7 times
4. You'll see "You are now a developer!"

### Step 2: Enable USB Debugging

1. Go to **Settings → System → Developer Options**
2. Enable **USB Debugging**
3. Enable **Install via USB** (if available)

### Step 3: Connect Phone to Computer

1. Connect phone via USB cable
2. On phone, tap **Allow USB Debugging** when prompted
3. Select **File Transfer** mode (not just charging)

### Step 4: Verify Connection

```bash
# Check if device is connected
adb devices

# Should show:
# List of devices attached
# ABC123XYZ    device
```

If `adb` command not found:
```bash
# Windows - Add to PATH:
# C:\Users\YourName\AppData\Local\Android\Sdk\platform-tools

# Or use full path:
C:\Users\YourName\AppData\Local\Android\Sdk\platform-tools\adb.exe devices
```

### Step 5: Run TerraX on Phone

```bash
cd TerraX
npx expo start --port 8082

# Press 'a' to run on Android
# Or run:
npx expo run:android
```

---

## Method 3: Build APK for Installation

### Step 1: Build Development APK

```bash
cd TerraX

# Build APK
npx expo run:android --variant release

# APK will be created at:
# android/app/build/outputs/apk/release/app-release.apk
```

### Step 2: Install APK on Device

**Option A: Via USB**
```bash
adb install android/app/build/outputs/apk/release/app-release.apk
```

**Option B: Transfer to Phone**
1. Copy APK to phone via USB or cloud
2. Open APK on phone
3. Tap **Install**
4. Enable **Install from Unknown Sources** if prompted

---

## Method 4: Using EAS Build (Production APK)

### Step 1: Install EAS CLI

```bash
npm install -g eas-cli
```

### Step 2: Login to Expo

```bash
eas login
# Enter your Expo account credentials
```

### Step 3: Configure EAS Build

```bash
cd TerraX
eas build:configure
```

### Step 4: Build APK

```bash
# Build for Android
eas build --platform android --profile preview

# Or build production APK
eas build --platform android --profile production
```

### Step 5: Download and Install

1. EAS will provide a download link
2. Download APK to phone
3. Install APK

---

## Troubleshooting

### Issue: "adb: command not found"

**Solution:**
```bash
# Windows - Add to PATH:
# 1. Open System Environment Variables
# 2. Edit PATH variable
# 3. Add: C:\Users\YourName\AppData\Local\Android\Sdk\platform-tools
# 4. Restart terminal
```

### Issue: "No devices/emulators found"

**Solution:**
```bash
# Check connected devices
adb devices

# If empty, restart adb
adb kill-server
adb start-server

# Check again
adb devices
```

### Issue: "SDK location not found"

**Solution:**
Create `android/local.properties`:
```properties
sdk.dir=C:\\Users\\YourName\\AppData\\Local\\Android\\Sdk
```

### Issue: "Build failed - Gradle error"

**Solution:**
```bash
cd android
./gradlew clean
cd ..
npx expo run:android
```

### Issue: "Metro bundler not connecting"

**Solution:**
```bash
# Clear cache
npx expo start --clear

# Or
rm -rf node_modules
npm install
npx expo start
```

### Issue: "GPS not working in emulator"

**Solution:**
1. In emulator, click **⋮ (More)** button
2. Go to **Location**
3. Set a location manually
4. Or use **Routes** to simulate movement

---

## Testing GPS Features

### On Emulator:

1. Open emulator **Extended Controls** (⋮ button)
2. Go to **Location** tab
3. **Option A: Single Location**
   - Enter coordinates: `31.5204, 74.3587` (Lahore)
   - Click **Send**

4. **Option B: Route Simulation**
   - Click **Routes** tab
   - Create a route with multiple points
   - Click **Play Route** to simulate movement

### On Physical Device:

1. Enable **Location Services** in phone settings
2. Grant **Location Permission** to TerraX app
3. Go outside or near window for better GPS signal
4. Start a run and move around

---

## Quick Start Commands

### Start Development Server
```bash
cd TerraX
npx expo start --port 8082
```

### Run on Android Emulator
```bash
# Press 'a' in Expo terminal
# Or:
npx expo run:android
```

### Run on Physical Device
```bash
# Connect phone via USB
# Enable USB debugging
# Press 'a' in Expo terminal
```

### Build APK
```bash
npx expo run:android --variant release
```

### Install APK
```bash
adb install android/app/build/outputs/apk/release/app-release.apk
```

---

## Android Studio Project Structure

```
TerraX/
├── android/                    # Native Android code
│   ├── app/
│   │   ├── src/
│   │   │   └── main/
│   │   │       ├── AndroidManifest.xml
│   │   │       └── java/
│   │   └── build.gradle
│   ├── gradle/
│   ├── build.gradle
│   └── settings.gradle
├── src/                        # React Native code
├── App.tsx
└── package.json
```

---

## Opening Project in Android Studio

### Option 1: Open Android Folder

1. Open **Android Studio**
2. Click **Open**
3. Navigate to `TerraX/android` folder
4. Click **OK**
5. Wait for Gradle sync
6. Click **▶ Run** to build and run

### Option 2: Import Project

1. Open **Android Studio**
2. **File → Open**
3. Select `TerraX/android` folder
4. Click **OK**
5. Android Studio will sync Gradle automatically

---

## Debugging in Android Studio

### View Logs

1. Open **Android Studio**
2. Open `TerraX/android` folder
3. Click **Logcat** tab at bottom
4. Filter by package: `com.terrax`
5. View real-time logs

### Debug Native Code

1. Open Android Studio with `android` folder
2. Set breakpoints in Java/Kotlin files
3. Click **Debug** (🐛) instead of Run
4. App will pause at breakpoints

### Debug React Native Code

1. In Expo terminal, press **j** to open debugger
2. Or shake device → **Debug**
3. Chrome DevTools will open
4. Use Console, Network, etc.

---

## Performance Tips

### Speed Up Build Times

1. **Enable Gradle Daemon**
   - Add to `android/gradle.properties`:
   ```properties
   org.gradle.daemon=true
   org.gradle.parallel=true
   org.gradle.configureondemand=true
   ```

2. **Increase Heap Size**
   ```properties
   org.gradle.jvmargs=-Xmx4096m -XX:MaxPermSize=512m
   ```

3. **Use Build Cache**
   ```properties
   android.enableBuildCache=true
   ```

### Reduce APK Size

1. **Enable ProGuard** (minification)
2. **Remove unused resources**
3. **Use APK splits** for different architectures

---

## Firebase Setup for Android

### Step 1: Download google-services.json

1. Go to Firebase Console: https://console.firebase.google.com
2. Select **TerraX** project
3. Click **⚙️ Settings → Project Settings**
4. Scroll to **Your apps**
5. Click **Android app**
6. Download **google-services.json**

### Step 2: Add to Project

```bash
# Copy to android/app folder
cp google-services.json TerraX/android/app/
```

### Step 3: Verify Configuration

File should be at: `TerraX/android/app/google-services.json`

---

## Common Android-Specific Issues

### Issue: "Cleartext HTTP traffic not permitted"

**Solution:** Add to `android/app/src/main/AndroidManifest.xml`:
```xml
<application
  android:usesCleartextTraffic="true"
  ...>
```

### Issue: "Location permission denied"

**Solution:** Add to `AndroidManifest.xml`:
```xml
<uses-permission android:name="android.permission.ACCESS_FINE_LOCATION" />
<uses-permission android:name="android.permission.ACCESS_COARSE_LOCATION" />
<uses-permission android:name="android.permission.ACCESS_BACKGROUND_LOCATION" />
```

### Issue: "App crashes on startup"

**Solution:**
```bash
# Clear app data
adb shell pm clear com.terrax

# Reinstall
adb uninstall com.terrax
npx expo run:android
```

---

## Next Steps

1. ✅ **Run on emulator** to test UI
2. ✅ **Run on physical device** to test GPS
3. ✅ **Test zone capturing** by moving around
4. ✅ **Build APK** for distribution
5. ✅ **Test Firebase** features (auth, Firestore)

---

## Useful Commands Reference

```bash
# Start dev server
npx expo start

# Run on Android
npx expo run:android

# Build APK
npx expo run:android --variant release

# Check devices
adb devices

# Install APK
adb install path/to/app.apk

# Uninstall app
adb uninstall com.terrax

# View logs
adb logcat

# Clear app data
adb shell pm clear com.terrax

# Restart adb
adb kill-server && adb start-server
```

---

## Resources

- **Expo Docs**: https://docs.expo.dev
- **React Native Docs**: https://reactnative.dev
- **Android Studio**: https://developer.android.com/studio
- **Firebase Android**: https://firebase.google.com/docs/android/setup

---

**Ready to run TerraX on Android!** 🚀📱

Choose your method:
- **Emulator** for quick testing
- **Physical device** for GPS testing
- **APK build** for distribution
