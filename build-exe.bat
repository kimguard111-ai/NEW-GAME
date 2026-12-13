@echo off
chcp 65001 >nul
title City of Ruins - Build exe
net session >nul 2>&1
if errorlevel 1 (
  echo This needs administrator rights.
  echo Right-click build-exe.bat and choose "Run as administrator".
  pause
  exit /b 1
)
cd /d "%~dp0desktop"
if not exist node_modules call npm install
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0desktop\fix-electron.ps1"
call npm run dist
if errorlevel 1 ( echo. & echo Build failed. Take a screenshot and ask for help. & pause & exit /b 1 )
echo.
echo Done! Opening the output folder...
explorer "%~dp0desktop\dist\win-unpacked"
pause
