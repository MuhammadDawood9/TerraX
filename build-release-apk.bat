@echo off
echo ========================================
echo Building TerraX Release APK
echo ========================================
echo.

REM Set environment variables
set "JAVA_HOME=C:\Program Files\Android\Android Studio\jbr"
set "ANDROID_HOME=%LOCALAPPDATA%\Android\Sdk"
set "PATH=%JAVA_HOME%\bin;%ANDROID_HOME%\platform-tools;%PATH%"

echo This will create a standalone APK that works without Metro bundler.
echo Build time: 10-15 minutes
echo.
pause

echo Building release APK...
cd android
.\gradlew assembleRelease
cd ..

echo.
echo ========================================
echo Build Complete!
echo ========================================
echo.
echo APK Location:
echo android\app\build\outputs\apk\release\app-release.apk
echo.
echo You can now install this APK on any Android device!
echo.
pause
