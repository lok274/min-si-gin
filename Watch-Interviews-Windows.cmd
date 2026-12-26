@echo off
setlocal
cd /d "%~dp0"
where node.exe >nul 2>nul
if errorlevel 1 (
  echo Please install Node.js 24 first, then open this file again.
  pause
  exit /b 1
)
echo Checks the official interview sources every 14 days. Keep this window open.
echo Press Ctrl+C to stop. Reports are in the interview-updates folder.
node.exe scripts\update-interviews.mjs --watch
if errorlevel 1 pause
