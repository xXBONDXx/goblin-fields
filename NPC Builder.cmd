@echo off
rem The NPC Builder: opens in its own window. It stops by itself a minute after you close that window.
cd /d "%~dp0"
where node >nul 2>nul || (echo Node.js is needed: https://nodejs.org & pause & exit /b 1)
start "NPC Builder" /min node tools\npc-builder\server.mjs --open
