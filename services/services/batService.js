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
    `if not exist \"%LOG_FILE%\" (\r\n` +
    `  echo [ERROR] logs.json not found in the same folder as this script.\r\n` +
    `  echo Please create a logs.json file with a JSON array of logs.\r\n` +
    `  echo.\r\n` +
    `  pause\r\n` +
    `  exit /b 1\r\n` +
    `)\r\n` +
    `\r\n` +
    `echo [SIEM] Sending logs to %API_URL%...\r\n` +
    `\r\n` +
    `powershell -NoProfile -Command \"try { ` +
    `  $payload = @{ api_key = '${apiKey}'; logs = (ConvertFrom-Json -InputObject (Get-Content -Raw -Path '%LOG_FILE%')) } | ConvertTo-Json -Depth 10; ` +
    `  $resp = Invoke-RestMethod -Method Post -Uri '${endpoint}' -ContentType 'application/json' -Body $payload; ` +
    `  Write-Host '[OK] Successfully ingested' $resp.inserted 'logs.'; ` +
    `} catch { ` +
    `  Write-Host '[ERROR] Failed to send logs.' $_.Exception.Message; ` +
    `  exit 1; ` +
    `}\" \r\n` +
    `\r\n` +
    `if %ERRORLEVEL% EQU 0 (\r\n` +
    `  echo [SIEM] Ingestion Complete.\r\n` +
    `) else (\r\n` +
    `  echo [SIEM] Ingestion Failed check errors above.\r\n` +
    `)\r\n` +
    `echo.\r\n` +
    `pause\r\n` +
    `endlocal\r\n`
  );
}

module.exports = { generateIngestionBat };

