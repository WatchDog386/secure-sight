@echo off
REM Backend Installation and Setup Script for Windows
REM Intelligent Network Security Monitoring System

cls
echo ================================================
echo Backend Setup Script - Security Monitoring System
echo ================================================
echo.

REM Check if Java is installed
where java >nul 2>nul
if %errorlevel% neq 0 (
    echo X Java is not installed. Please install Java 17 or higher.
    pause
    exit /b 1
)

echo OK Java is installed
java -version
echo.

REM Check if Maven is installed
where mvn >nul 2>nul
if %errorlevel% neq 0 (
    echo X Maven is not installed. Please install Maven 3.6 or higher.
    pause
    exit /b 1
)

echo OK Maven is installed
mvn -version | findstr /R "Apache"
echo.

echo Starting Backend Setup...
echo ================================================
echo.

REM Build the project
echo Building the project with Maven...
call mvn clean install

if %errorlevel% neq 0 (
    echo X Maven build failed. Please check the logs above.
    pause
    exit /b 1
)

echo.
echo OK Build successful!
echo.

REM Ask to start application
set /p start="Do you want to start the application? (y/n): "
if /i "%start%"=="y" (
    echo.
    echo Launching the application...
    echo ================================================
    echo Server will be available at: http://localhost:8080
    echo Press Ctrl+C to stop the server
    echo ================================================
    echo.
    call mvn spring-boot:run
)

echo.
echo Setup completed!
pause
