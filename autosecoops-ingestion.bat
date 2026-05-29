@echo off
setlocal ENABLEDELAYEDEXPANSION
set API_URL=http://192.168.1.18:3001/api/logs
set API_KEY=ing_K-6afs9YKF1izovykcqQLpIaaKp3Le7S
set LOG_FILE=%~dp0logs.json
set PS_SCRIPT=%~dp0siem_agent.ps1

:loop
cls
echo [SIEM] AutoSecOops Log Ingestor Running...
echo [SIEM] Press Ctrl+C to stop.
echo.

if exist "%PS_SCRIPT%" del "%PS_SCRIPT%"
echo $logs = @()>> "%PS_SCRIPT%"
echo if (Test-Path "%LOG_FILE%") {>> "%PS_SCRIPT%"
echo   Try { $logs += ConvertFrom-Json (Get-Content -Raw "%LOG_FILE%") } Catch {}>> "%PS_SCRIPT%"
echo }>> "%PS_SCRIPT%"
echo Try {>> "%PS_SCRIPT%"
echo   $ev = Get-EventLog -LogName System -Newest 20 -EntryType Error,Warning,Information -EA SilentlyContinue>> "%PS_SCRIPT%"
echo   $machineIP = '127.0.0.1'>> "%PS_SCRIPT%"
echo   Try { $ips = [System.Net.Dns]::GetHostAddresses($env:COMPUTERNAME); $ip4 = $ips ^| Where-Object {$_.AddressFamily -eq 'InterNetwork'} ^| Select-Object -First 1; if ($ip4) { $machineIP = $ip4.IPAddressToString } } Catch {}>> "%PS_SCRIPT%"
echo   if ($ev) { $logs += $ev ^| ForEach-Object { @{ timestamp=$_.TimeGenerated.ToString('o'); message=$_.Message; severity=if($_.EntryType-ne'Information'){'high'}else{'medium'}; source=@{ip=$machineIP;hostname=$env:COMPUTERNAME;port=$_.EventID}; destination=@{hostname=$_.MachineName}; event=@{type=$_.Source;description=('EventID: '+$_.EventID)} } } }>> "%PS_SCRIPT%"
echo } Catch {}>> "%PS_SCRIPT%"
echo if ($logs.Count -eq 0) {>> "%PS_SCRIPT%"
echo   $logs += Get-Process ^| Sort-Object CPU -Desc ^| Select -First 5 ^| ForEach-Object { @{ timestamp=(Get-Date -F o); message=('Process: '+$_.Name+' is running (PID: '+$_.Id+')'); severity='low'; source=@{ip='127.0.0.1';hostname=$env:COMPUTERNAME}; destination=@{hostname=$env:COMPUTERNAME}; event=@{id=[string]$_.Id;type='ProcessMonitor'}; port=0 } }>> "%PS_SCRIPT%"
echo }>> "%PS_SCRIPT%"
echo $body = ConvertTo-Json -Compress -Depth 10 @{ api_key='ing_K-6afs9YKF1izovykcqQLpIaaKp3Le7S'; logs=$logs }>> "%PS_SCRIPT%"
echo $wc = New-Object Net.WebClient>> "%PS_SCRIPT%"
echo $wc.Headers.Add('Content-Type','application/json')>> "%PS_SCRIPT%"
echo Try {>> "%PS_SCRIPT%"
echo   $wc.UploadString('http://192.168.1.18:3001/api/logs', 'POST', $body) ^| Out-Null>> "%PS_SCRIPT%"
echo   Write-Host '[OK] Telemetry sent successfully.'>> "%PS_SCRIPT%"
echo } Catch { Write-Host ('[ERROR] '+$_.Exception.Message) }>> "%PS_SCRIPT%"

echo [SIEM] Sending logs to %API_URL%...
powershell -NoProfile -ExecutionPolicy Bypass -File "%PS_SCRIPT%"
del "%PS_SCRIPT%"

echo.
echo [SIEM] Waiting 10 seconds...
timeout /t 10 > nul
goto loop
endlocal
