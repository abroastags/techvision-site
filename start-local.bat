@echo off
title TechVision site (local)
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 (
  echo Node.js is not installed. Install the LTS version from https://nodejs.org, then run this file again.
  start https://nodejs.org
  pause
  exit /b 1
)
if not exist node_modules (
  echo Installing packages, first run only...
  call npm install
  if errorlevel 1 ( echo npm install failed. Copy the messages above into the chat. ^& pause ^& exit /b 1 )
)
echo.
echo Starting the TechVision site. Your browser will open at http://localhost:5190
echo Keep this window open while you test. Close it to stop the site.
echo.
call npm run dev
pause
