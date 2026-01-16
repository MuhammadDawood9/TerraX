@echo off
echo ========================================
echo Building TerraX Release APK (Fast Build)
echo ========================================
echo.

REM Set environment variables
set "JAVA_HOME=C:\Program Files\Android\Android Studio\jbr"
set "ANDROID_HOME=%LOCALAPPDATA%\Android\Sdk"
set "PATH=%JAVA_HOME%\bin;%ANDROID_HOME%\platform-tools;%PATH%"

echo Building for arm64-v8a only (faster build)...
echo.

cd android
.\gradlew assembleRelease -PreactNativeArchitectures=arm64-v8a
cd ..

echo.
echo ========================================
echo Build Complete!
echo ========================================
echo.
echo APK Location:
echo android\app\build\outputs\apk\release\app-release.apk
echo.
pause
