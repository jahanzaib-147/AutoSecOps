@echo off
setlocal ENABLEDELAYEDEXPANSION
REM AutoSecOops SIEM Log Ingestion Agent
REM Collects Windows Event Logs and sends to SIEM backend with real Public IP for GeoIP

set API_URL=http://localhost:3001/api/logs
set API_KEY=ing_wKIqoertwuzi1HmYQAb_ack_YfI2be2o
set PS_SCRIPT=%TEMP%\siem_agent_temp.ps1

:loop
cls
echo ===============================================
echo  AutoSecOops SIEM - Log Ingestion Agent
echo ===============================================
echo Status: RUNNING
echo Target: %API_URL%
echo Press Ctrl+C to stop
echo.

if exist "%PS_SCRIPT%" del "%PS_SCRIPT%"

(
echo try {
echo     # ── Get Local IP ──────────────────────────────────────────
echo     $localIP = '127.0.0.1'
echo     try {
echo         $ips = [System.Net.Dns]::GetHostAddresses^($env:COMPUTERNAME^)
echo         $ip4 = $ips ^| Where-Object {$_.AddressFamily -eq 'InterNetwork'} ^| Select-Object -First 1
echo         if ^($ip4^) { $localIP = $ip4.IPAddressToString }
echo     } catch {}
echo.
echo     # ── Get Public IP (for real GeoIP) ────────────────────────
echo     $publicIP = $localIP
echo     try {
echo         $publicIP = (Invoke-RestMethod -Uri 'https://api.ipify.org' -TimeoutSec 5).Trim^(^)
echo     } catch {
echo         try {
echo             $publicIP = (Invoke-RestMethod -Uri 'https://ifconfig.me/ip' -TimeoutSec 5).Trim^(^)
echo         } catch {
echo             $publicIP = $localIP
echo         }
echo     }
echo.
echo     Write-Host "[INFO] Local IP : $localIP" -ForegroundColor Cyan
echo     Write-Host "[INFO] Public IP: $publicIP" -ForegroundColor Green
echo.
echo     $logs = @^(^)
echo.
echo     # ── System Logs ───────────────────────────────────────────
echo     try {
echo         $systemLogs = Get-EventLog -LogName System -Newest 10 -EA SilentlyContinue
echo         foreach ^($log in $systemLogs^) {
echo             $severity = switch ^($log.EntryType^) {
echo                 'Error'        { 'critical' }
echo                 'Warning'      { 'high' }
echo                 'FailureAudit' { 'high' }
echo                 'SuccessAudit' { 'low' }
echo                 default        { 'medium' }
echo             }
echo             $logs += @{
echo                 timestamp   = $log.TimeGenerated.ToString^('o'^)
echo                 severity    = $severity
echo                 message     = $log.Message.Substring^(0, [Math]::Min^(500, $log.Message.Length^)^)
echo                 source      = @{
echo                     ip       = $publicIP
echo                     hostname = "$($env:COMPUTERNAME) ($localIP)"
echo                 }
echo                 destination = @{ hostname = $log.MachineName }
echo                 event       = @{
echo                     type        = 'WindowsSystem'
echo                     category    = $log.Source
echo                     id          = $log.EventID
echo                     description = "EventID: $($log.EventID) - $($log.Source)"
echo                 }
echo                 protocol = 'N/A'
echo                 tags     = @^('windows_event', 'system_log', $log.EntryType.ToString^(^).ToLower^(^)^)
echo             }
echo         }
echo     } catch {}
echo.
echo     # ── Application Logs ──────────────────────────────────────
echo     try {
echo         $appLogs = Get-EventLog -LogName Application -Newest 10 -EA SilentlyContinue
echo         foreach ^($log in $appLogs^) {
echo             $severity = switch ^($log.EntryType^) {
echo                 'Error'   { 'high' }
echo                 'Warning' { 'medium' }
echo                 default   { 'low' }
echo             }
echo             $logs += @{
echo                 timestamp   = $log.TimeGenerated.ToString^('o'^)
echo                 severity    = $severity
echo                 message     = $log.Message.Substring^(0, [Math]::Min^(500, $log.Message.Length^)^)
echo                 source      = @{
echo                     ip       = $publicIP
echo                     hostname = "$($env:COMPUTERNAME) ($localIP)"
echo                 }
echo                 destination = @{ hostname = $log.MachineName }
echo                 event       = @{
echo                     type        = 'WindowsApplication'
echo                     category    = $log.Source
echo                     id          = $log.EventID
echo                     description = "EventID: $($log.EventID) - $($log.Source)"
echo                 }
echo                 protocol = 'N/A'
echo                 tags     = @^('windows_event', 'application_log', $log.EntryType.ToString^(^).ToLower^(^)^)
echo             }
echo         }
echo     } catch {}
echo.
echo     # ── Security Logs (requires admin) ────────────────────────
echo     try {
echo         $secLogs = Get-EventLog -LogName Security -Newest 5 -EA SilentlyContinue
echo         foreach ^($log in $secLogs^) {
echo             $severity = if ^($log.EntryType -eq 'FailureAudit'^) { 'critical' } else { 'medium' }
echo             $logs += @{
echo                 timestamp   = $log.TimeGenerated.ToString^('o'^)
echo                 severity    = $severity
echo                 message     = $log.Message.Substring^(0, [Math]::Min^(500, $log.Message.Length^)^)
echo                 source      = @{
echo                     ip       = $publicIP
echo                     hostname = "$($env:COMPUTERNAME) ($localIP)"
echo                 }
echo                 destination = @{ hostname = $log.MachineName }
echo                 event       = @{
echo                     type        = 'WindowsSecurity'
echo                     category    = $log.Source
echo                     id          = $log.EventID
echo                     description = "EventID: $($log.EventID) - $($log.Source)"
echo                 }
echo                 protocol = 'N/A'
echo                 tags     = @^('windows_event', 'security_log', $log.EntryType.ToString^(^).ToLower^(^)^)
echo             }
echo         }
echo     } catch {}
echo.
echo     # ── Heartbeat if no logs ──────────────────────────────────
echo     if ^($logs.Count -eq 0^) {
echo         $logs += @{
echo             timestamp   = ^(Get-Date^).ToString^('o'^)
echo             severity    = 'low'
echo             message     = "AutoSecOops Agent Heartbeat - $($env:COMPUTERNAME) operational"
echo             source      = @{
echo                 ip       = $publicIP
echo                 hostname = "$($env:COMPUTERNAME) ($localIP)"
echo             }
echo             destination = @{ hostname = $env:COMPUTERNAME }
echo             event       = @{
echo                 type        = 'Heartbeat'
echo                 category    = 'AgentStatus'
echo                 description = 'SIEM agent heartbeat signal'
echo             }
echo             protocol = 'N/A'
echo             tags     = @^('heartbeat', 'agent_status'^)
echo         }
echo     }
echo.
echo     $payload = @{ api_key = '%API_KEY%'; logs = $logs }
echo     $json    = ConvertTo-Json -InputObject $payload -Depth 10 -Compress
echo.
echo     $wc = New-Object System.Net.WebClient
echo     $wc.Headers.Add^('Content-Type', 'application/json'^)
echo     $wc.Encoding = [System.Text.Encoding]::UTF8
echo     $response = $wc.UploadString^('%API_URL%', 'POST', $json^)
echo     Write-Host "[SUCCESS] Sent $($logs.Count) logs — Public IP: $publicIP" -ForegroundColor Green
echo.
echo } catch {
echo     Write-Host "[ERROR] $($_.Exception.Message)" -ForegroundColor Red
echo }
) > "%PS_SCRIPT%"

echo [INFO] Collecting logs...
powershell -NoProfile -ExecutionPolicy Bypass -File "%PS_SCRIPT%"
if exist "%PS_SCRIPT%" del "%PS_SCRIPT%"

echo.
echo [INFO] Next collection in 30 seconds...
echo.
timeout /t 10 > nul
goto loop
endlocal
