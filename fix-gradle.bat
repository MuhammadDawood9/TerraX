@echo off
echo ========================================
echo Gradle Cleanup and Fix Script
echo ========================================
echo.

echo [1/5] Stopping all Gradle daemons...
taskkill /F /IM java.exe 2>nul
if %ERRORLEVEL% EQU 0 (
    echo Gradle processes stopped
) else (
    echo No Gradle processes running
)
echo.

echo [2/5] Removing Gradle lock files...
del /F /Q "android\.gradle\noVersion\buildLogic.lock" 2>nul
del /F /Q "android\.gradle\*.lock" 2>nul
echo Lock files removed
echo.

echo [3/5] Cleaning Gradle cache...
cd android
if exist ".gradle" (
    rmdir /S /Q ".gradle"
    echo Gradle cache cleaned
)
cd ..
echo.

echo [4/5] Cleaning build directories...
cd android
if exist "build" (
    rmdir /S /Q "build"
    echo Root build directory cleaned
)
if exist "app\build" (
    rmdir /S /Q "app\build"
    echo App build directory cleaned
)
cd ..
echo.

echo [5/5] Cleaning node modules cache...
if exist "node_modules\.cache" (
    rmdir /S /Q "node_modules\.cache"
    echo Node cache cleaned
)
echo.

echo ========================================
echo Cleanup complete!
echo ========================================
echo.
echo You can now run: run-android-fixed.bat
echo.
pause
