@echo off
:: AutoSecOops SIEM - Open Firewall Ports Tool
:: This script configures Windows Defender Firewall to allow remote network access to ports 3000 and 3001.

echo ============================================================
echo   AutoSecOops SIEM - Inbound Firewall Configuration
echo ============================================================
echo.
echo [INFO] Adding firewall rules for ports 3000 and 3001...
echo.

:: Add rule for port 3000 & 3001 for inbound TCP traffic
netsh advfirewall firewall add rule name="AutoSecOops-Dashboard-Access" dir=in action=allow protocol=TCP localport=3000,3001 profile=any

if %errorlevel% neq 0 (
    echo.
    echo [ERROR] Failed to add firewall rule. 
    echo Please make sure you right-clicked this file and selected "Run as Administrator".
    echo.
) else (
    echo.
    echo [SUCCESS] Firewall rules added successfully!
    echo Your colleagues can now access the dashboard at:
    echo http://192.168.100.226:3000
    echo.
)

pause
