$logs = @()
if (Test-Path "D:\FYP\Auto-SecOps\logs.json") {
  Try { $logs += ConvertFrom-Json (Get-Content -Raw "D:\FYP\Auto-SecOps\logs.json") } Catch {}
}
Try {
  $ev = Get-EventLog -LogName System -Newest 20 -EntryType Error,Warning,Information -EA SilentlyContinue
  $machineIP = '127.0.0.1'
  Try { $ips = [System.Net.Dns]::GetHostAddresses($env:COMPUTERNAME); $ip4 = $ips | Where-Object {$_.AddressFamily -eq 'InterNetwork'} | Select-Object -First 1; if ($ip4) { $machineIP = $ip4.IPAddressToString } } Catch {}
  if ($ev) { $logs += $ev | ForEach-Object { @{ timestamp=$_.TimeGenerated.ToString('o'); message=$_.Message; severity=if($_.EntryType-ne'Information'){'high'}else{'medium'}; source=@{ip=$machineIP;hostname=$env:COMPUTERNAME;port=$_.EventID}; destination=@{hostname=$_.MachineName}; event=@{type=$_.Source;description=('EventID: '+$_.EventID)} } } }
} Catch {}
if ($logs.Count -eq 0) {
  $logs += Get-Process | Sort-Object CPU -Desc | Select -First 5 | ForEach-Object { @{ timestamp=(Get-Date -F o); message=('Process: '+$_.Name+' is running (PID: '+$_.Id+')'); severity='low'; source=@{ip='127.0.0.1';hostname=$env:COMPUTERNAME}; destination=@{hostname=$env:COMPUTERNAME}; event=@{id=[string]$_.Id;type='ProcessMonitor'}; port=0 } }
}
$body = ConvertTo-Json -Compress -Depth 10 @{ api_key='ing_K-6afs9YKF1izovykcqQLpIaaKp3Le7S'; logs=$logs }
$wc = New-Object Net.WebClient
$wc.Headers.Add('Content-Type','application/json')
Try {
  $wc.UploadString('http://192.168.1.18:3001/api/logs', 'POST', $body) | Out-Null
  Write-Host '[OK] Telemetry sent successfully.'
} Catch { Write-Host ('[ERROR] '+$_.Exception.Message) }
