@echo off
REM Consultation Recording Manager - Quick Start Script for Windows
REM This script sets up both backend and frontend

echo ==========================================
echo Consultation Recording Manager - Setup
echo ==========================================
echo.

REM Check if Node.js is installed
where node >nul 2>nul
if %errorlevel% neq 0 (
    echo [X] Node.js is not installed. Please install Node.js first.
    exit /b 1
)

echo [OK] Node.js is installed
node --version
echo.

REM Setup Backend
echo Setting up Backend...
cd server

if not exist .env (
    echo Creating .env file...
    copy .env.example .env
    echo [!] Please update the .env file with your configuration
)

echo Installing backend dependencies...
call npm install

echo [OK] Backend setup complete!
echo.
cd ..

REM Setup Frontend
echo Setting up Frontend...
cd client

echo Installing frontend dependencies...
call npm install

echo [OK] Frontend setup complete!
echo.
cd ..

echo ==========================================
echo Setup Complete!
echo ==========================================
echo.
echo To start the application:
echo.
echo Terminal 1 - Backend:
echo   cd server
echo   npm run dev
echo.
echo Terminal 2 - Frontend:
echo   cd client
echo   npm start
echo.
echo Frontend will open at http://localhost:3000
echo Backend will run at http://localhost:5000
echo.
