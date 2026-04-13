function generateIngestionBat({ apiBaseUrl, apiKey }) {
  const endpoint = `${apiBaseUrl.replace(/\/$/, '')}/logs`;

  return (
    `@echo off\r\n` +
    `setlocal ENABLEDELAYEDEXPANSION\r\n` +
    `\r\n` +
    `echo [SIEM] AutoSecOops Log Ingestor Starting...\r\n` +
    `\r\n` +
    `set API_URL=${endpoint}\r\n` +
    `set API_KEY=${apiKey}\r\n` +
    `set LOG_FILE=%~dp0logs.json\r\n` +
    `\r\n` +
    `:loop\r\n` +
    `cls\r\n` +
    `echo [SIEM] AutoSecOops Log Ingestor Running (Real-time Mode)...\r\n` +
    `echo [SIEM] Press Ctrl+C to stop monitoring.\r\n` +
    `echo.\r\n` +
    `\r\n` +
    `if not exist \"%LOG_FILE%\" (\r\n` +
    `  echo [ERROR] logs.json not found in the same folder as this script.\r\n` +
    `  echo Please create a logs.json file with a JSON array of logs.\r\n` +
    `  echo.\r\n` +
    `  timeout /t 10\r\n` +
    `  goto loop\r\n` +
    `)\r\n` +
    `\r\n` +
    `echo [SIEM] Sending logs to %API_URL% at %TIME%...\r\n` +
    `\r\n` +
    `powershell -NoProfile -Command \"try { ` +
    `  $logs = @(); ` +
    `  if (Test-Path '%LOG_FILE%') { ` +
    `    $logs += ConvertFrom-Json -InputObject (Get-Content -Raw -Path '%LOG_FILE%'); ` +
    `  } ` +
    `  Try { ` +
    `    $winLogs = Get-WinEvent -FilterHashtable @{LogName='System'; Level=1,2,3,4} -MaxEvents 20 -ErrorAction SilentlyContinue | ` +
    `      Select-Object @{N='timestamp';E={$_.TimeCreated.ToString('yyyy-MM-ddTHH:mm:ssZ')}}, ` +
    `                    @{N='message';E={$_.Message}}, ` +
    `                    @{N='severity';E={if($_.Level -le 2){'high'}else{'medium'}}}, ` +
    `                    @{N='source';E=@{ip='127.0.0.1';hostname=$env:COMPUTERNAME}}; ` +
    `    if ($winLogs) { $logs += $winLogs; } ` +
    `  } Catch { Write-Host '[INFO] Run as Admin for full System Log access.' } ` +
    `  $payload = @{ api_key = '${apiKey}'; logs = $logs } | ConvertTo-Json -Depth 10; ` +
    `  $resp = Invoke-RestMethod -Method Post -Uri '${endpoint}' -ContentType 'application/json' -Body $payload; ` +
    `  Write-Host '[OK] Ingested' $resp.inserted 'total segments (User + System logs).'; ` +
    `} catch { ` +
    `  Write-Host '[ERROR] Failed to send logs.' $_.Exception.Message; ` +
    `}\" \r\n` +
    `\r\n` +
    `echo.\r\n` +
    `echo [SIEM] Waiting 30 seconds for next sync...\r\n` +
    `timeout /t 30 > nul\r\n` +
    `goto loop\r\n` +
    `endlocal\r\n`
  );
}

module.exports = { generateIngestionBat };

