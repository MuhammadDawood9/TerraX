# TerraX Troubleshooting Guide

## Quick Fix Scripts

### Before Building - Check Everything
```cmd
check-setup.bat
```
This verifies all prerequisites are installed and configured.

### If Build Fails - Clean Everything
```cmd
fix-gradle.bat
```
This stops Gradle processes, removes locks, and cleans caches.

### Normal Build
```cmd
run-android-fixed.bat
```
This sets environment variables and builds the app.

---

## Common Errors & Solutions

### 1. "Timeout waiting to lock build logic queue"
**Cause:** Another Gradle process is running

**Solution:**
```cmd
fix-gradle.bat
```
Or manually:
```cmd
taskkill /F /IM java.exe
del android\.gradle\noVersion\buildLogic.lock
```

---

### 2. "SDK location not found"
**Cause:** ANDROID_HOME not set or local.properties missing

**Solution:**
```cmd
setx ANDROID_HOME "%LOCALAPPDATA%\Android\Sdk"
```
Then create `android/local.properties`:
```properties
sdk.dir=C:\\Users\\YourUsername\\AppData\\Local\\Android\\Sdk
```

---

### 3. "Could not resolve dependencies" / Network errors
**Cause:** Internet connection lost during build

**Solution:**
- Check your WiFi/internet connection
- Run the build again - Gradle will resume downloading

---

### 4. "No devices/emulators found"
**Cause:** No Android device connected

**Solution:**
- Start an emulator from Android Studio
- OR connect a physical device via USB with USB debugging enabled
- Verify with: `adb devices`

---

### 5. "JAVA_HOME is set to an invalid directory"
**Cause:** Wrong Java path or typo

**Solution:**
```cmd
setx JAVA_HOME "C:\Program Files\Android\Android Studio\jbr"
```
Note: "Android" not "Andriod"

---

### 6. Build is very slow
**Cause:** Low Gradle memory allocation

**Solution:** Already fixed in `android/gradle.properties`:
```properties
org.gradle.jvmargs=-Xmx4096m
org.gradle.parallel=true
org.gradle.daemon=true
android.enableBuildCache=true
```

---

### 7. "Port 8081 already in use"
**Cause:** Metro bundler already running

**Solution:**
- Press `Y` to use a different port
- OR kill the process:
```cmd
netstat -ano | findstr :8081
taskkill /F /PID <PID>
```

---

### 8. App crashes on startup
**Cause:** Corrupted app data or cache

**Solution:**
```cmd
adb shell pm clear com.terrax
adb uninstall com.terrax
run-android-fixed.bat
```

---

## Environment Variables Checklist

Run these commands once (close and reopen terminal after):

```cmd
setx JAVA_HOME "C:\Program Files\Android\Android Studio\jbr"
setx ANDROID_HOME "%LOCALAPPDATA%\Android\Sdk"
```

Verify with:
```cmd
echo %JAVA_HOME%
echo %ANDROID_HOME%
```

---

## File Checklist

### Must exist:
- ✅ `android/local.properties` - SDK location
- ✅ `google-services.json` - Firebase config (root and android/app)
- ✅ `node_modules/` - Dependencies installed

### Should NOT exist (if having issues):
- ❌ `android/.gradle/noVersion/buildLogic.lock`
- ❌ `android/.gradle/` (delete to clean cache)
- ❌ `android/build/` (delete to clean build)

---

## Build Process Flow

1. **Environment Setup** → Sets JAVA_HOME, ANDROID_HOME, PATH
2. **Device Check** → Verifies device/emulator connected
3. **Gradle Sync** → Downloads dependencies (first time: 5-10 min)
4. **Build APK** → Compiles app (first time: 5-10 min)
5. **Install** → Installs APK on device
6. **Launch** → Opens app

---

## When to Use Each Script

| Script | When to Use |
|--------|-------------|
| `check-setup.bat` | Before first build, or when unsure if setup is correct |
| `fix-gradle.bat` | When build fails with lock/cache errors |
| `run-android-fixed.bat` | Normal build process |

---

## Still Having Issues?

### 1. Full Clean Build
```cmd
fix-gradle.bat
rmdir /S /Q node_modules
npm install
run-android-fixed.bat
```

### 2. Check Logs
Look for specific error messages in the terminal output.

### 3. Verify Setup
```cmd
check-setup.bat
```

### 4. Check Device Connection
```cmd
adb devices
```
Should show at least one device.

### 5. Restart Everything
- Close all terminals
- Stop Android Studio
- Stop emulator
- Restart computer
- Try again

---

## Useful Commands

```cmd
# Check connected devices
adb devices

# Restart adb
adb kill-server
adb start-server

# View app logs
adb logcat | findstr TerraX

# Clear app data
adb shell pm clear com.terrax

# Uninstall app
adb uninstall com.terrax

# Check environment variables
echo %JAVA_HOME%
echo %ANDROID_HOME%

# Find process using port
netstat -ano | findstr :8081

# Kill process by PID
taskkill /F /PID <PID>
```

---

## Prevention Tips

1. **Always check internet** before building
2. **Run check-setup.bat** before first build
3. **Don't interrupt builds** - let them complete
4. **Close Android Studio** when running CLI builds
5. **One build at a time** - don't run multiple builds simultaneously
6. **Keep emulator running** during development

---

## Quick Start (No Issues)

```cmd
# First time setup
check-setup.bat

# Every time you build
run-android-fixed.bat
```

That's it! 🚀
