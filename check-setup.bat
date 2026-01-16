@echo off
echo ========================================
echo TerraX Setup Verification
echo ========================================
echo.

set ERROR_COUNT=0

REM Check Node.js
echo [1/7] Checking Node.js...
where node >nul 2>nul
if %ERRORLEVEL% EQU 0 (
    node --version
    echo ✓ Node.js installed
) else (
    echo ✗ Node.js NOT installed
    set /a ERROR_COUNT+=1
)
echo.

REM Check npm
echo [2/7] Checking npm...
where npm >nul 2>nul
if %ERRORLEVEL% EQU 0 (
    npm --version
    echo ✓ npm installed
) else (
    echo ✗ npm NOT installed
    set /a ERROR_COUNT+=1
)
echo.

REM Check Java
echo [3/7] Checking Java...
set "JAVA_HOME=C:\Program Files\Android\Android Studio\jbr"
if exist "%JAVA_HOME%\bin\java.exe" (
    "%JAVA_HOME%\bin\java.exe" -version
    echo ✓ Java installed
) else (
    echo ✗ Java NOT found at %JAVA_HOME%
    set /a ERROR_COUNT+=1
)
echo.

REM Check Android SDK
echo [4/7] Checking Android SDK...
set "ANDROID_HOME=%LOCALAPPDATA%\Android\Sdk"
if exist "%ANDROID_HOME%" (
    echo ✓ Android SDK found at %ANDROID_HOME%
) else (
    echo ✗ Android SDK NOT found at %ANDROID_HOME%
    set /a ERROR_COUNT+=1
)
echo.

REM Check adb
echo [5/7] Checking adb...
set "PATH=%ANDROID_HOME%\platform-tools;%PATH%"
where adb >nul 2>nul
if %ERRORLEVEL% EQU 0 (
    adb version
    echo ✓ adb installed
) else (
    echo ✗ adb NOT found
    set /a ERROR_COUNT+=1
)
echo.

REM Check for devices
echo [6/7] Checking for Android devices...
adb devices
adb devices | findstr /R "device$" >nul
if %ERRORLEVEL% EQU 0 (
    echo ✓ Android device/emulator detected
) else (
    echo ⚠ No Android devices/emulators detected
    echo   Start an emulator or connect a device
)
echo.

REM Check local.properties
echo [7/7] Checking local.properties...
if exist "android\local.properties" (
    echo ✓ local.properties exists
    type "android\local.properties"
) else (
    echo ✗ local.properties NOT found
    set /a ERROR_COUNT+=1
)
echo.

echo ========================================
if %ERROR_COUNT% EQU 0 (
    echo ✓ All checks passed! Ready to build.
) else (
    echo ✗ %ERROR_COUNT% error(s) found. Please fix before building.
)
echo ========================================
echo.
pause
