@echo off
setlocal ENABLEDELAYEDEXPANSION
REM ============================================================
REM  AutoSecOops SIEM - Log Ingestion Agent
REM  Collects Windows Event Logs and sends normalized JSON
REM  to the SIEM backend every 30 seconds.
REM ============================================================

set API_URL=http://localhost:3001/api/logs
set API_KEY=YOUR_API_KEY_HERE
set PS_SCRIPT=%TEMP%\siem_ingest_%RANDOM%.ps1

:loop
cls
echo ============================================================
echo   AutoSecOops SIEM - Log Ingestion Agent
echo ============================================================
echo   API  : %API_URL%
echo   Press Ctrl+C to stop
echo ============================================================
echo.

if exist "%PS_SCRIPT%" del "%PS_SCRIPT%"

REM Write the PowerShell script to a temp file
(
echo $ErrorActionPreference = 'SilentlyContinue'
echo $apiKey = '%API_KEY%'
echo $apiUrl = '%API_URL%'
echo.
echo # ── Helper: map Windows EntryType to SIEM severity ──────────
echo function Get-Severity($entryType^) {
echo     switch ($entryType^) {
echo         'Error'        { return 'critical' }
echo         'FailureAudit' { return 'critical' }
echo         'Warning'      { return 'high' }
echo         'SuccessAudit' { return 'medium' }
echo         default        { return 'low' }
echo     }
echo }
echo.
echo # ── Helper: truncate string ──────────────────────────────────
echo function Truncate($str, $max^) {
echo     if ($str -and $str.Length -gt $max^) { return $str.Substring(0, $max^) }
echo     return $str
echo }
echo.
echo # ── Get local machine IP ─────────────────────────────────────
echo $machineIP = '127.0.0.1'
echo $machineHostname = $env:COMPUTERNAME
echo try {
echo     $ips = [System.Net.Dns]::GetHostAddresses($env:COMPUTERNAME^) ^| Where-Object { $_.AddressFamily -eq 'InterNetwork' }
echo     if ($ips^) { $machineIP = $ips[0].IPAddressToString }
echo } catch {}
echo.
echo # ── Collect logs from Windows Event Log ──────────────────────
echo $logs = [System.Collections.Generic.List[hashtable]]::new(^)
echo.
echo $sources = @(
echo     @{ Name='System';      Newest=15; Tags=@('windows','system'^) }
echo     @{ Name='Application'; Newest=10; Tags=@('windows','application'^) }
echo     @{ Name='Security';    Newest=5;  Tags=@('windows','security'^) }
echo ^)
echo.
echo foreach ($src in $sources^) {
echo     try {
echo         $events = Get-EventLog -LogName $src.Name -Newest $src.Newest -EA SilentlyContinue
echo         foreach ($ev in $events^) {
echo             $sev = Get-Severity $ev.EntryType
echo             $msg = Truncate $ev.Message 500
echo             $logEntry = @{
echo                 timestamp   = $ev.TimeGenerated.ToUniversalTime(^).ToString('o'^)
echo                 severity    = $sev
echo                 message     = $msg
echo                 protocol    = 'EVENTLOG'
echo                 source      = @{
echo                     ip       = $machineIP
echo                     hostname = $machineHostname
echo                 }
echo                 destination = @{
echo                     hostname = $ev.MachineName
echo                 }
echo                 event       = @{
echo                     type        = "$($src.Name)Event"
echo                     category    = $ev.Source
echo                     description = "EventID $($ev.EventID) - $($ev.Source^)"
echo                 }
echo                 tags        = $src.Tags + @($ev.EntryType.ToString(^).ToLower(^)^)
echo             }
echo             $logs.Add($logEntry^)
echo         }
echo     } catch {}
echo }
echo.
echo # ── Collect running processes as low-severity events ─────────
echo try {
echo     $procs = Get-Process ^| Where-Object { $_.CPU -gt 1 } ^| Sort-Object CPU -Desc ^| Select-Object -First 5
echo     foreach ($p in $procs^) {
echo         $logEntry = @{
echo             timestamp   = (Get-Date^).ToUniversalTime(^).ToString('o'^)
echo             severity    = 'low'
echo             message     = "Process $($p.Name^) (PID $($p.Id^)^) running - CPU: $([Math]::Round($p.CPU,1)^)s"
echo             protocol    = 'PROCESS'
echo             source      = @{
echo                 ip       = $machineIP
echo                 hostname = $machineHostname
echo             }
echo             destination = @{
echo                 hostname = $machineHostname
echo             }
echo             event       = @{
echo                 type        = 'ProcessMonitor'
echo                 category    = 'System'
echo                 description = "PID $($p.Id^) - $($p.Name^)"
echo             }
echo             tags        = @('process','monitor'^)
echo         }
echo         $logs.Add($logEntry^)
echo     }
echo } catch {}
echo.
echo # ── Heartbeat if nothing collected ───────────────────────────
echo if ($logs.Count -eq 0^) {
echo     $logs.Add(@{
echo         timestamp   = (Get-Date^).ToUniversalTime(^).ToString('o'^)
echo         severity    = 'low'
echo         message     = "AutoSecOops agent heartbeat - $machineHostname is operational"
echo         protocol    = 'HEARTBEAT'
echo         source      = @{ ip = $machineIP; hostname = $machineHostname }
echo         destination = @{ hostname = $machineHostname }
echo         event       = @{
echo             type        = 'Heartbeat'
echo             category    = 'AgentStatus'
echo             description = 'Periodic agent health check'
echo         }
echo         tags        = @('heartbeat','agent'^)
echo     }^)
echo }
echo.
echo # ── Build and send payload ───────────────────────────────────
echo $payload = @{ api_key = $apiKey; logs = $logs.ToArray(^) }
echo $json = ConvertTo-Json -InputObject $payload -Depth 8 -Compress
echo.
echo $wc = New-Object System.Net.WebClient
echo $wc.Headers.Add('Content-Type', 'application/json'^)
echo $wc.Encoding = [System.Text.Encoding]::UTF8
echo try {
echo     $resp = $wc.UploadString($apiUrl, 'POST', $json^)
echo     $ts = Get-Date -Format 'HH:mm:ss'
echo     Write-Host "[$ts] SUCCESS: Sent $($logs.Count^) logs | Response: $resp" -ForegroundColor Green
echo } catch {
echo     $ts = Get-Date -Format 'HH:mm:ss'
echo     Write-Host "[$ts] ERROR: $($_.Exception.Message^)" -ForegroundColor Red
echo }
) > "%PS_SCRIPT%"

echo [%TIME%] Collecting and sending logs...
powershell -NoProfile -ExecutionPolicy Bypass -File "%PS_SCRIPT%"
if exist "%PS_SCRIPT%" del "%PS_SCRIPT%"

echo.
echo [%TIME%] Next run in 30 seconds...
echo.
timeout /t 30 > nul
goto loop
endlocal
