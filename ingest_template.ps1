$ErrorActionPreference = 'SilentlyContinue'
$apiKey = $env:API_KEY
$apiUrl = $env:API_URL

if (-not $apiKey -or -not $apiUrl) {
    Write-Host "[ERROR] API_KEY or API_URL not set. Run via autosecoops-ingestion.bat" -ForegroundColor Red
    exit 1
}

function Get-Severity($entryType) {
    switch ($entryType) {
        'Error'        { return 'critical' }
        'FailureAudit' { return 'critical' }
        'Warning'      { return 'high' }
        'SuccessAudit' { return 'medium' }
        default        { return 'low' }
    }
}

function Truncate($str, $max) {
    if ($str -and $str.Length -gt $max) { return $str.Substring(0, $max) }
    return $str
}

# ── Get Local IP ──────────────────────────────────────────────────────────────
$localIP = '127.0.0.1'
$machineHostname = $env:COMPUTERNAME
try {
    $ips = [System.Net.Dns]::GetHostAddresses($env:COMPUTERNAME) | Where-Object { $_.AddressFamily -eq 'InterNetwork' }
    if ($ips) { $localIP = $ips[0].IPAddressToString }
} catch {}

# ── Get Public IP (GeoIP needs real public IP) ─────────────────────────────────
$publicIP = $localIP
try {
    $publicIP = (Invoke-RestMethod -Uri 'https://api.ipify.org' -TimeoutSec 5).Trim()
    Write-Host "[INFO] Public IP: $publicIP" -ForegroundColor Cyan
} catch {
    try {
        $publicIP = (Invoke-RestMethod -Uri 'https://ifconfig.me/ip' -TimeoutSec 5).Trim()
    } catch {
        Write-Host "[WARN] Could not get public IP, using local: $localIP" -ForegroundColor Yellow
    }
}

$logs = [System.Collections.Generic.List[hashtable]]::new()

# ── 1. Windows Event Logs (System, Application, Security) ─────────────────────
$eventSources = @(
    @{ Name='System';      Newest=20; Tags=@('windows','system_log') }
    @{ Name='Application'; Newest=15; Tags=@('windows','application_log') }
    @{ Name='Security';    Newest=10; Tags=@('windows','security_log') }
)

foreach ($src in $eventSources) {
    try {
        $events = Get-EventLog -LogName $src.Name -Newest $src.Newest -EA SilentlyContinue
        foreach ($ev in $events) {
            $logs.Add(@{
                timestamp   = $ev.TimeGenerated.ToUniversalTime().ToString('o')
                severity    = Get-Severity $ev.EntryType
                message     = Truncate $ev.Message 500
                protocol    = 'EVENTLOG'
                source      = @{ ip = $publicIP; hostname = "$machineHostname ($localIP)" }
                destination = @{ hostname = $ev.MachineName }
                event       = @{
                    type        = "$($src.Name)Event"
                    category    = $ev.Source
                    id          = $ev.EventID
                    description = "EventID $($ev.EventID) - $($ev.Source)"
                }
                tags        = $src.Tags + @($ev.EntryType.ToString().ToLower())
            })
        }
    } catch {}
}

# ── 2. Login / Logoff Events (EventID 4624=Login, 4625=Failed, 4634=Logoff) ───
try {
    $loginEvents = Get-WinEvent -FilterHashtable @{LogName='Security'; Id=4624,4625,4634,4648; MaxEvents=10} -EA SilentlyContinue
    foreach ($ev in $loginEvents) {
        $sev = if ($ev.Id -eq 4625) { 'critical' } elseif ($ev.Id -eq 4648) { 'high' } else { 'low' }
        $type = switch ($ev.Id) {
            4624 { 'SuccessfulLogin' }
            4625 { 'FailedLogin' }
            4634 { 'Logoff' }
            4648 { 'ExplicitCredentialLogin' }
        }
        $logs.Add(@{
            timestamp   = $ev.TimeCreated.ToUniversalTime().ToString('o')
            severity    = $sev
            message     = Truncate $ev.Message 500
            protocol    = 'WINAUTH'
            source      = @{ ip = $publicIP; hostname = "$machineHostname ($localIP)" }
            destination = @{ hostname = $machineHostname }
            event       = @{
                type        = $type
                category    = 'Authentication'
                id          = $ev.Id
                description = "Login EventID $($ev.Id) on $machineHostname"
            }
            tags        = @('windows','authentication','login_event')
        })
    }
} catch {}

# ── 3. Process Creation Events (EventID 4688) ─────────────────────────────────
try {
    $procEvents = Get-WinEvent -FilterHashtable @{LogName='Security'; Id=4688; MaxEvents=10} -EA SilentlyContinue
    foreach ($ev in $procEvents) {
        $logs.Add(@{
            timestamp   = $ev.TimeCreated.ToUniversalTime().ToString('o')
            severity    = 'medium'
            message     = Truncate $ev.Message 500
            protocol    = 'PROCESS'
            source      = @{ ip = $publicIP; hostname = "$machineHostname ($localIP)" }
            destination = @{ hostname = $machineHostname }
            event       = @{
                type        = 'ProcessCreation'
                category    = 'ProcessMonitor'
                id          = $ev.Id
                description = "New process created on $machineHostname"
            }
            tags        = @('windows','process','process_creation')
        })
    }
} catch {}

# ── 4. Running Processes (High CPU) ───────────────────────────────────────────
try {
    $procs = Get-Process | Where-Object { $_.CPU -gt 5 } | Sort-Object CPU -Desc | Select-Object -First 5
    foreach ($p in $procs) {
        $logs.Add(@{
            timestamp   = (Get-Date).ToUniversalTime().ToString('o')
            severity    = 'low'
            message     = "Process $($p.Name) (PID $($p.Id)) CPU: $([Math]::Round($p.CPU,1))s RAM: $([Math]::Round($p.WorkingSet64/1MB,1))MB"
            protocol    = 'PROCESS'
            source      = @{ ip = $publicIP; hostname = "$machineHostname ($localIP)" }
            destination = @{ hostname = $machineHostname }
            event       = @{
                type        = 'ProcessMonitor'
                category    = 'SystemPerformance'
                id          = 4000
                description = "PID $($p.Id) - $($p.Name) high CPU usage"
            }
            tags        = @('windows','process','high_cpu')
        })
    }
} catch {}

# ── 5. Active Network Connections ─────────────────────────────────────────────
try {
    $netConns = Get-NetTCPConnection -State Established -EA SilentlyContinue | Select-Object -First 10
    foreach ($conn in $netConns) {
        $isExternal = $conn.RemoteAddress -notmatch '^(10\.|192\.168\.|172\.(1[6-9]|2[0-9]|3[01])\.|127\.)'
        $sev = if ($isExternal) { 'medium' } else { 'low' }
        $logs.Add(@{
            timestamp   = (Get-Date).ToUniversalTime().ToString('o')
            severity    = $sev
            message     = "TCP $($conn.LocalAddress):$($conn.LocalPort) → $($conn.RemoteAddress):$($conn.RemotePort) [$($conn.State)]"
            protocol    = 'TCP'
            source      = @{ ip = $publicIP; hostname = "$machineHostname ($localIP)"; port = $conn.LocalPort }
            destination = @{ ip = $conn.RemoteAddress; port = $conn.RemotePort }
            event       = @{
                type        = 'NetworkConnection'
                category    = if ($isExternal) { 'ExternalConnection' } else { 'InternalConnection' }
                id          = 5156
                description = "TCP connection to $($conn.RemoteAddress):$($conn.RemotePort)"
            }
            tags        = @('windows','network','tcp_connection') + @(if ($isExternal) { 'external_ip' } else { 'internal_ip' })
        })
    }
} catch {}

# ── 6. USB / Removable Media Events ──────────────────────────────────────────
try {
    # Method 1: DriverFrameworks log (increase window and filter out fingerprint sensor noise)
    $usbEvents = Get-WinEvent -FilterHashtable @{LogName='Microsoft-Windows-DriverFrameworks-UserMode/Operational'} -MaxEvents 50 -EA SilentlyContinue
    foreach ($ev in $usbEvents) {
        # Filter: keep USBSTOR or USB\VID but exclude fingerprint scanner (VID_06CB) and duplicate noise
        if (($ev.Message -match 'USBSTOR' -or $ev.Message -match 'USB\\VID') -and $ev.Message -notmatch 'VID_06CB') {
            $logs.Add(@{
                timestamp   = $ev.TimeCreated.ToUniversalTime().ToString('o')
                severity    = 'high'
                message     = "USB device activity detected on ${machineHostname}: $(($ev.Message).Substring(0, [Math]::Min(300, $ev.Message.Length)))"
                protocol    = 'USB'
                source      = @{ ip = $publicIP; hostname = "$machineHostname ($localIP)" }
                destination = @{ hostname = $machineHostname }
                event       = @{ type='USBEvent'; category='RemovableMedia'; id=$ev.Id; description="USB EventID $($ev.Id) on $machineHostname" }
                tags        = @('windows','usb','removable_media')
            })
        }
    }
} catch {}

try {
    # Method 2: System log USB events (EventID 20001=install, 20003=uninstall)
    $usbSys = Get-WinEvent -FilterHashtable @{LogName='System'; Id=20001,20003,10000,10001} -MaxEvents 20 -EA SilentlyContinue
    foreach ($ev in $usbSys) {
        $action = if ($ev.Id -eq 20001 -or $ev.Id -eq 10000) { 'USB_CONNECTED' } else { 'USB_DISCONNECTED' }
        $logs.Add(@{
            timestamp   = $ev.TimeCreated.ToUniversalTime().ToString('o')
            severity    = 'high'
            message     = "$action on $machineHostname (EventID $($ev.Id))"
            protocol    = 'USB'
            source      = @{ ip = $publicIP; hostname = "$machineHostname ($localIP)" }
            destination = @{ hostname = $machineHostname }
            event       = @{ type='USBEvent'; category='RemovableMedia'; id=$ev.Id; description=$action }
            tags        = @('windows','usb','removable_media',$action.ToLower())
        })
    }
} catch {}

try {
    # Method 3: Kernel-PnP Configuration events (reliable for device configuration and startup)
    $pnpEvents = Get-WinEvent -FilterHashtable @{LogName='Microsoft-Windows-Kernel-PnP/Configuration'; Id=400,410} -MaxEvents 30 -EA SilentlyContinue
    foreach ($ev in $pnpEvents) {
        if (($ev.Message -match 'USBSTOR' -or $ev.Message -match 'USB\\VID') -and $ev.Message -notmatch 'VID_06CB') {
            $logs.Add(@{
                timestamp   = $ev.TimeCreated.ToUniversalTime().ToString('o')
                severity    = 'high'
                message     = "USB device configuration/connection event: $(($ev.Message).Substring(0, [Math]::Min(300, $ev.Message.Length)))"
                protocol    = 'USB'
                source      = @{ ip = $publicIP; hostname = "$machineHostname ($localIP)" }
                destination = @{ hostname = $machineHostname }
                event       = @{ type='USBEvent'; category='RemovableMedia'; id=$ev.Id; description="PnP EventID $($ev.Id) on $machineHostname" }
                tags        = @('windows','usb','removable_media','pnp_event')
            })
        }
    }
} catch {}

# ── 7. Windows Firewall Block Events (EventID 5157) ───────────────────────────
try {
    $fwEvents = Get-WinEvent -FilterHashtable @{LogName='Security'; Id=5157; MaxEvents=10} -EA SilentlyContinue
    foreach ($ev in $fwEvents) {
        $logs.Add(@{
            timestamp   = $ev.TimeCreated.ToUniversalTime().ToString('o')
            severity    = 'high'
            message     = Truncate $ev.Message 500
            protocol    = 'FIREWALL'
            source      = @{ ip = $publicIP; hostname = "$machineHostname ($localIP)" }
            destination = @{ hostname = $machineHostname }
            event       = @{
                type        = 'FirewallBlock'
                category    = 'NetworkSecurity'
                id          = $ev.Id
                description = "Windows Firewall blocked connection on $machineHostname"
            }
            tags        = @('windows','firewall','blocked_connection')
        })
    }
} catch {}

# ── 8. Scheduled Task Events ──────────────────────────────────────────────────
try {
    $taskEvents = Get-WinEvent -FilterHashtable @{LogName='Microsoft-Windows-TaskScheduler/Operational'; Id=106,200,201; MaxEvents=5} -EA SilentlyContinue
    foreach ($ev in $taskEvents) {
        $logs.Add(@{
            timestamp   = $ev.TimeCreated.ToUniversalTime().ToString('o')
            severity    = 'medium'
            message     = Truncate $ev.Message 500
            protocol    = 'SCHEDULER'
            source      = @{ ip = $publicIP; hostname = "$machineHostname ($localIP)" }
            destination = @{ hostname = $machineHostname }
            event       = @{
                type        = 'ScheduledTask'
                category    = 'TaskScheduler'
                id          = $ev.Id
                description = "Scheduled task event on $machineHostname"
            }
            tags        = @('windows','scheduled_task')
        })
    }
} catch {}

# ── Heartbeat fallback if no logs collected ────────────────────────────────────
if ($logs.Count -eq 0) {
    $logs.Add(@{
        timestamp   = (Get-Date).ToUniversalTime().ToString('o')
        severity    = 'low'
        message     = "AutoSecOops agent heartbeat - $machineHostname is operational"
        protocol    = 'HEARTBEAT'
        source      = @{ ip = $publicIP; hostname = "$machineHostname ($localIP)" }
        destination = @{ hostname = $machineHostname }
        event       = @{
            type        = 'Heartbeat'
            category    = 'AgentStatus'
            description = 'Periodic SIEM agent health check'
        }
        tags        = @('heartbeat','agent_status')
    })
}

# ── Send to SIEM Backend ───────────────────────────────────────────────────────
$payload = @{ api_key = $apiKey; logs = $logs.ToArray() }
$json    = ConvertTo-Json -InputObject $payload -Depth 10 -Compress
$wc      = New-Object System.Net.WebClient
$wc.Headers.Add('Content-Type', 'application/json')
$wc.Encoding = [System.Text.Encoding]::UTF8

try {
    $resp = $wc.UploadString($apiUrl, 'POST', $json)
    Write-Host "[$(Get-Date -Format 'HH:mm:ss')] SUCCESS: Sent $($logs.Count) logs to SIEM" -ForegroundColor Green
    Write-Host "  Response: $resp" -ForegroundColor DarkGray
} catch {
    Write-Host "[$(Get-Date -Format 'HH:mm:ss')] ERROR: $($_.Exception.Message)" -ForegroundColor Red
    Write-Host "  URL: $apiUrl" -ForegroundColor DarkGray
    Write-Host "  Key: $apiKey" -ForegroundColor DarkGray
}
