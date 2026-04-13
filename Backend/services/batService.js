function generateIngestionBat({ apiBaseUrl, apiKey }) {
  const baseUrl = apiBaseUrl.replace(/\/api\/?$/, '').replace(/\/$/, '');
  const endpoint = `${baseUrl}/api/logs`;

  // PowerShell script lines written line-by-line using >> append
  // Uses Net.WebClient which works on ALL Windows/PS versions without "method not supported"
  return (
    `@echo off\r\n` +
    `setlocal ENABLEDELAYEDEXPANSION\r\n` +
    `set API_URL=${endpoint}\r\n` +
    `set API_KEY=${apiKey}\r\n` +
    `set LOG_FILE=%~dp0logs.json\r\n` +
    `set PS_SCRIPT=%~dp0siem_agent.ps1\r\n` +
    `\r\n` +
    `:loop\r\n` +
    `cls\r\n` +
    `echo [SIEM] AutoSecOops Log Ingestor Running...\r\n` +
    `echo [SIEM] Press Ctrl+C to stop.\r\n` +
    `echo.\r\n` +
    `\r\n` +
    `if exist "%PS_SCRIPT%" del "%PS_SCRIPT%"\r\n` +
    `echo $logs = @()>> "%PS_SCRIPT%"\r\n` +
    `echo if (Test-Path "%LOG_FILE%") {>> "%PS_SCRIPT%"\r\n` +
    `echo   Try { $logs += ConvertFrom-Json (Get-Content -Raw "%LOG_FILE%") } Catch {}>> "%PS_SCRIPT%"\r\n` +
    `echo }>> "%PS_SCRIPT%"\r\n` +
    `echo Try {>> "%PS_SCRIPT%"\r\n` +
    `echo   $ev = Get-EventLog -LogName System -Newest 20 -EntryType Error,Warning,Information -EA SilentlyContinue>> "%PS_SCRIPT%"\r\n` +
    `echo   $machineIP = '127.0.0.1'>> "%PS_SCRIPT%"\r\n` +
    `echo   Try { $ips = [System.Net.Dns]::GetHostAddresses($env:COMPUTERNAME); $ip4 = $ips ^| Where-Object {$_.AddressFamily -eq 'InterNetwork'} ^| Select-Object -First 1; if ($ip4) { $machineIP = $ip4.IPAddressToString } } Catch {}>> "%PS_SCRIPT%"\r\n` +
    `echo   if ($ev) { $logs += $ev ^| ForEach-Object { @{ timestamp=$_.TimeGenerated.ToString('o'); message=$_.Message; severity=if($_.EntryType-ne'Information'){'high'}else{'medium'}; source=@{ip=$machineIP;hostname=$env:COMPUTERNAME;port=$_.EventID}; destination=@{hostname=$_.MachineName}; event=@{type=$_.Source;description=('EventID: '+$_.EventID)} } } }>> "%PS_SCRIPT%"\r\n` +
    `echo } Catch {}>> "%PS_SCRIPT%"\r\n` +
    `echo if ($logs.Count -eq 0) {>> "%PS_SCRIPT%"\r\n` +
    `echo   $logs += Get-Process ^| Sort-Object CPU -Desc ^| Select -First 5 ^| ForEach-Object { @{ timestamp=(Get-Date -F o); message=('Process: '+$_.Name+' is running (PID: '+$_.Id+')'); severity='low'; source=@{ip='127.0.0.1';hostname=$env:COMPUTERNAME}; destination=@{hostname=$env:COMPUTERNAME}; event=@{id=[string]$_.Id;type='ProcessMonitor'}; port=0 } }>> "%PS_SCRIPT%"\r\n` +
    `echo }>> "%PS_SCRIPT%"\r\n` +
    `echo $body = ConvertTo-Json -Compress -Depth 10 @{ api_key='${apiKey}'; logs=$logs }>> "%PS_SCRIPT%"\r\n` +
    `echo $wc = New-Object Net.WebClient>> "%PS_SCRIPT%"\r\n` +
    `echo $wc.Headers.Add('Content-Type','application/json')>> "%PS_SCRIPT%"\r\n` +
    `echo Try {>> "%PS_SCRIPT%"\r\n` +
    `echo   $wc.UploadString('${endpoint}', 'POST', $body) ^| Out-Null>> "%PS_SCRIPT%"\r\n` +
    `echo   Write-Host '[OK] Telemetry sent successfully.'>> "%PS_SCRIPT%"\r\n` +
    `echo } Catch { Write-Host ('[ERROR] '+$_.Exception.Message) }>> "%PS_SCRIPT%"\r\n` +
    `\r\n` +
    `echo [SIEM] Sending logs to %API_URL%...\r\n` +
    `powershell -NoProfile -ExecutionPolicy Bypass -File "%PS_SCRIPT%"\r\n` +
    `del "%PS_SCRIPT%"\r\n` +
    `\r\n` +
    `echo.\r\n` +
    `echo [SIEM] Waiting 10 seconds...\r\n` +
    `timeout /t 10 > nul\r\n` +
    `goto loop\r\n` +
    `endlocal\r\n`
  );
}

module.exports = { generateIngestionBat };
