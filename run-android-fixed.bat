@echo off
echo ========================================
echo TerraX Android Build Script
echo ========================================
echo.

REM Set environment variables
set "JAVA_HOME=C:\Program Files\Android\Android Studio\jbr"
set "ANDROID_HOME=%LOCALAPPDATA%\Android\Sdk"
set "PATH=%JAVA_HOME%\bin;%ANDROID_HOME%\platform-tools;%PATH%"

echo [1/4] Checking environment...
echo Java Home: %JAVA_HOME%
echo Android Home: %ANDROID_HOME%
echo.

REM Check if JAVA_HOME exists
if not exist "%JAVA_HOME%" (
    echo ERROR: Java not found at %JAVA_HOME%
    echo Please install Android Studio or update JAVA_HOME path
    pause
    exit /b 1
)

REM Check if ANDROID_HOME exists
if not exist "%ANDROID_HOME%" (
    echo ERROR: Android SDK not found at %ANDROID_HOME%
    echo Please install Android Studio and SDK
    pause
    exit /b 1
)

echo [2/4] Checking for connected devices...
adb devices
echo.

REM Check if any device is connected
adb devices | findstr /R "device$" >nul
if %ERRORLEVEL% NEQ 0 (
    echo WARNING: No Android devices/emulators detected!
    echo.
    echo Please either:
    echo 1. Start an Android emulator from Android Studio
    echo 2. Connect a physical device via USB with USB debugging enabled
    echo.
    echo Press any key to continue anyway, or Ctrl+C to cancel...
    pause >nul
)

echo [3/4] Starting Android build...
echo This will take 5-10 minutes the first time!
echo.

npx expo run:android

echo.
echo [4/4] Build complete!
pause
