@echo off
chcp 65001 >nul
title City of Ruins - Update
cd /d "%~dp0"
git checkout claude/hangang-test
git pull
echo.
echo Done. Close this window, then double-click run-game.bat
pause
