function generateIngestionBat({ apiBaseUrl, apiKey }) {
  const baseUrl = apiBaseUrl.replace(/\/api\/?$/, '').replace(/\/$/, '');
  const endpoint = `${baseUrl}/api/logs`;

  return (
`@echo off
setlocal ENABLEDELAYEDEXPANSION
REM ============================================================
REM  AutoSecOops SIEM - Log Ingestion Agent
REM  Normalized Windows Event Log collector
REM ============================================================

set API_URL=${endpoint}
set API_KEY=${apiKey}
set PS_SCRIPT=%TEMP%\\siem_ingest_%RANDOM%.ps1

:loop
cls
echo ============================================================
echo   AutoSecOops SIEM - Log Ingestion Agent
echo ============================================================
echo   API  : ${endpoint}
echo   Press Ctrl+C to stop
echo ============================================================
echo.

if exist "%PS_SCRIPT%" del "%PS_SCRIPT%"

(
echo $ErrorActionPreference = 'SilentlyContinue'
echo $apiKey = '${apiKey}'
echo $apiUrl = '${endpoint}'
echo.
echo function Get-Severity($entryType^) {
echo     switch ($entryType^) {
echo         'Error'        { return 'critical' }
echo         'FailureAudit' { return 'critical' }
echo         'Warning'      { return 'high' }
echo         'SuccessAudit' { return 'medium' }
echo         default        { return 'low' }
echo     }
echo }
echo function Truncate($str, $max^) {
echo     if ($str -and $str.Length -gt $max^) { return $str.Substring(0, $max^) }
echo     return $str
echo }
echo $machineIP = '127.0.0.1'
echo $machineHostname = $env:COMPUTERNAME
echo try {
echo     $ips = [System.Net.Dns]::GetHostAddresses($env:COMPUTERNAME^) ^| Where-Object { $_.AddressFamily -eq 'InterNetwork' }
echo     if ($ips^) { $machineIP = $ips[0].IPAddressToString }
echo } catch {}
echo $logs = [System.Collections.Generic.List[hashtable]]::new(^)
echo $sources = @(
echo     @{ Name='System';      Newest=15; Tags=@('windows','system'^) }
echo     @{ Name='Application'; Newest=10; Tags=@('windows','application'^) }
echo     @{ Name='Security';    Newest=5;  Tags=@('windows','security'^) }
echo ^)
echo foreach ($src in $sources^) {
echo     try {
echo         $events = Get-EventLog -LogName $src.Name -Newest $src.Newest -EA SilentlyContinue
echo         foreach ($ev in $events^) {
echo             $logs.Add(@{
echo                 timestamp   = $ev.TimeGenerated.ToUniversalTime(^).ToString('o'^)
echo                 severity    = Get-Severity $ev.EntryType
echo                 message     = Truncate $ev.Message 500
echo                 protocol    = 'EVENTLOG'
echo                 source      = @{ ip = $machineIP; hostname = $machineHostname }
echo                 destination = @{ hostname = $ev.MachineName }
echo                 event       = @{ id = $($ev.EventID^); type = "$($src.Name^)Event"; category = $ev.Source; description = "EventID $($ev.EventID^) - $($ev.Source^)" }
echo                 tags        = $src.Tags + @($ev.EntryType.ToString(^).ToLower(^)^)
echo             }^)
echo         }
echo     } catch {}
echo }
echo try {
echo     $procs = Get-Process ^| Where-Object { $_.CPU -gt 1 } ^| Sort-Object CPU -Desc ^| Select-Object -First 5
echo     foreach ($p in $procs^) {
echo         $logs.Add(@{
echo             timestamp   = (Get-Date^).ToUniversalTime(^).ToString('o'^)
echo             severity    = 'low'
echo             message     = "Process $($p.Name^) (PID $($p.Id^)^) running - CPU: $([Math]::Round($p.CPU,1)^)s"
echo             protocol    = 'PROCESS'
echo             source      = @{ ip = $machineIP; hostname = $machineHostname }
echo             destination = @{ hostname = $machineHostname }
echo             event       = @{ type = 'ProcessMonitor'; category = 'System'; description = "PID $($p.Id^) - $($p.Name^)" }
echo             tags        = @('process','monitor'^)
echo         }^)
echo     }
echo } catch {}
echo if ($logs.Count -eq 0^) {
echo     $logs.Add(@{
echo         timestamp   = (Get-Date^).ToUniversalTime(^).ToString('o'^)
echo         severity    = 'low'
echo         message     = "AutoSecOops agent heartbeat - $machineHostname is operational"
echo         protocol    = 'HEARTBEAT'
echo         source      = @{ ip = $machineIP; hostname = $machineHostname }
echo         destination = @{ hostname = $machineHostname }
echo         event       = @{ type = 'Heartbeat'; category = 'AgentStatus'; description = 'Periodic agent health check' }
echo         tags        = @('heartbeat','agent'^)
echo     }^)
echo }
echo $payload = @{ api_key = $apiKey; logs = $logs.ToArray(^) }
echo $json = ConvertTo-Json -InputObject $payload -Depth 8 -Compress
echo $wc = New-Object System.Net.WebClient
echo $wc.Headers.Add('Content-Type', 'application/json'^)
echo $wc.Encoding = [System.Text.Encoding]::UTF8
echo try {
echo     $resp = $wc.UploadString($apiUrl, 'POST', $json^)
echo     Write-Host "[$(Get-Date -Format 'HH:mm:ss'^)] SUCCESS: Sent $($logs.Count^) logs" -ForegroundColor Green
echo } catch {
echo     Write-Host "[$(Get-Date -Format 'HH:mm:ss'^)] ERROR: $($_.Exception.Message^)" -ForegroundColor Red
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
`);
}

module.exports = { generateIngestionBat };
