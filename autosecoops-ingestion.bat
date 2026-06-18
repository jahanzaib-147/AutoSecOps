@echo off
setlocal ENABLEDELAYEDEXPANSION
REM ============================================================
REM  AutoSecOops SIEM - Log Ingestion Agent
REM  Target: Backend port 3001 (saves to MongoDB)
REM ============================================================

REM ▼▼▼ Company: Iqra University ▼▼▼
set API_KEY=ing_vrRcewWDtbQV1Cmhpfs9Ulgy4FgMx9gs

REM ▼▼▼ Same PC pe ho: localhost | Doosre PC se ho: 192.168.100.226 ▼▼▼
set API_URL=http://192.168.100.226:3001/api/logs

set PS_SCRIPT=%TEMP%\siem_ingest_%RANDOM%.ps1

:loop
cls
echo ============================================================
echo   AutoSecOops SIEM - Log Ingestion Agent
echo ============================================================
echo   Target : %API_URL%
echo   Key    : %API_KEY%
echo   Press Ctrl+C to stop
echo ============================================================
echo.

if exist "%PS_SCRIPT%" del "%PS_SCRIPT%"

powershell -NoProfile -Command "Get-Content -Path '%~dp0ingest_template.ps1' -Raw | Set-Content -Path '%PS_SCRIPT%' -Encoding UTF8"

echo [%TIME%] Collecting and sending logs...

powershell -NoProfile -ExecutionPolicy Bypass -Command "$env:API_KEY='%API_KEY%'; $env:API_URL='%API_URL%'; & '%PS_SCRIPT%'"

if exist "%PS_SCRIPT%" del "%PS_SCRIPT%"

echo.
echo [%TIME%] Next run in 30 seconds...
echo.
timeout /t 30 > nul
goto loop
endlocal
