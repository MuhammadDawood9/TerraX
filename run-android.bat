@echo off
echo ========================================
echo TerraX - Android Runner
echo ========================================
echo.

REM Check if Node.js is installed
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo ERROR: Node.js is not installed!
    echo Please install Node.js from https://nodejs.org
    pause
    exit /b 1
)

echo [1/4] Checking Android devices...
adb devices
echo.

echo [2/4] Starting Metro bundler...
start "Metro Bundler" cmd /k "cd /d %~dp0 && npx expo start --port 8082"
timeout /t 5 /nobreak >nul

echo [3/4] Building and running on Android...
echo.
echo Choose an option:
echo 1. Run on connected device/emulator
echo 2. Build APK only
echo 3. Install existing APK
echo.
set /p choice="Enter choice (1-3): "

if "%choice%"=="1" (
    echo Running on Android...
    npx expo run:android
) else if "%choice%"=="2" (
    echo Building APK...
    npx expo run:android --variant release
    echo.
    echo APK created at: android\app\build\outputs\apk\release\app-release.apk
) else if "%choice%"=="3" (
    set /p apkpath="Enter APK path: "
    adb install "%apkpath%"
) else (
    echo Invalid choice!
)

echo.
echo [4/4] Done!
pause
