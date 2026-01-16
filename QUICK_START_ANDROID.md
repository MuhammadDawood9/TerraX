# 🚀 Quick Start - Run TerraX on Android

## 3 Simple Steps

### Step 1: Start the Server ⚡

Open terminal in TerraX folder:

```bash
cd TerraX
npx expo start --port 8082
```

Wait for QR code to appear.

---

### Step 2: Choose Your Method 📱

#### Method A: Android Emulator (No Phone Needed)

1. Open **Android Studio**
2. Click **Device Manager** (phone icon)
3. Click **▶ Play** on any device
4. Wait for emulator to boot
5. In Expo terminal, press **`a`**

#### Method B: Physical Android Phone (Best for GPS)

1. Enable **Developer Options** on phone:
   - Settings → About Phone
   - Tap **Build Number** 7 times
   
2. Enable **USB Debugging**:
   - Settings → Developer Options
   - Toggle **USB Debugging** ON
   
3. Connect phone via USB cable

4. In Expo terminal, press **`a`**

#### Method C: Scan QR Code (Easiest)

1. Install **Expo Go** app from Play Store
2. Open Expo Go
3. Scan QR code from terminal
4. App will load

---

### Step 3: Test the App 🎮

1. **Sign Up** with email/password
2. **Grant Location Permission** when prompted
3. Navigate to **Map tab** (🗺️)
4. See the **zone grid overlay**
5. Tap **Start Run** to test GPS tracking

---

## Troubleshooting

### "No devices found"

```bash
# Check if device is connected
adb devices

# Should show your device
# If not, restart adb:
adb kill-server
adb start-server
```

### "Build failed"

```bash
# Clear cache and rebuild
cd android
./gradlew clean
cd ..
npx expo run:android
```

### "Metro bundler not connecting"

```bash
# Clear Expo cache
npx expo start --clear
```

---

## Testing GPS Features

### On Emulator:
1. Click **⋮** (More) button in emulator
2. Go to **Location** tab
3. Enter coordinates: `31.5204, 74.3587`
4. Click **Send**

### On Phone:
1. Go outside or near window
2. Enable Location Services
3. Grant permission to TerraX
4. Start a run

---

## Build APK for Installation

```bash
# Build release APK
npx expo run:android --variant release

# APK location:
# android/app/build/outputs/apk/release/app-release.apk

# Install on device
adb install android/app/build/outputs/apk/release/app-release.apk
```

---

## Quick Reference

| Command | Action |
|---------|--------|
| `npx expo start` | Start dev server |
| `a` (in terminal) | Run on Android |
| `adb devices` | Check connected devices |
| `adb install app.apk` | Install APK |
| `npx expo run:android` | Build and run |

---

## Need More Help?

See detailed guide: **[ANDROID_STUDIO_SETUP.md](./ANDROID_STUDIO_SETUP.md)**

---

**That's it! You're ready to run TerraX on Android!** 🎉
