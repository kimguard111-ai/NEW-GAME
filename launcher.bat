@echo off
chcp 65001 >nul
title City of Ruins - Launcher
cd /d "%~dp0desktop"
if not exist node_modules (
  echo Installing packages - first time only, takes a few minutes...
  call npm install
)
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0desktop\fix-electron.ps1"
if errorlevel 1 ( echo. & echo Failed. Take a screenshot and ask for help. & pause & exit /b 1 )
call npm run launcher
if errorlevel 1 pause
