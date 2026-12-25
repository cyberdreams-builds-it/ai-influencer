@echo off
title CyberDreams Server
echo =========================================
echo       Starting CyberDreams App...
echo =========================================
echo.
echo Starting local development server...
cd /d "%~dp0"

:: Wait 3 seconds then open the browser
start "" /b cmd /c "ping localhost -n 4 >nul && start http://localhost:5173"

:: Run the Vite server
npm run dev
