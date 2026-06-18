const { Alert } = require('../models/Alert');
const { Setting } = require('../models/Setting');
const { Role } = require('../models/Role');
const { User } = require('../models/User');
const { getIpReport, isPrivateIP } = require('./virusTotalService');
const { notifyCriticalAlert } = require('./notificationService');
const { pushEvent } = require('./sseService');

/**
 * Checks if an IP is a simulated threat IP or a public IP address.
 * @param {string} ip 
 * @returns {boolean}
 */
function shouldScanIP(ip) {
  if (!ip) return false;
  // If it's public, scan it
  if (!isPrivateIP(ip)) return true;
  // If it's private/local but matches our mock malicious pattern, scan it for testing
  return ['192.168.1.66', '10.0.0.66'].includes(ip) || ip.endsWith('.66') || ip.endsWith('.72') || ip.endsWith('.50');
}

/**
 * Background task to scan unique source IPs from ingested logs and create alerts for malicious activity.
 * @param {string} companyId 
 * @param {Array<Object>} logs 
 */
async function checkIncomingIps(companyId, logs) {
  try {
    if (!logs || !logs.length) return;

    // 1. Extract unique source IPs that qualify for threat scanning
    const uniqueIps = Array.from(
      new Set(
        logs
          .map(l => l.source?.ip)
          .filter(ip => shouldScanIP(ip))
      )
    );

    if (uniqueIps.length === 0) return;

    console.log(`[SOAR Service] Scanning ${uniqueIps.length} unique IP(s) from ingested logs: ${uniqueIps.join(', ')}`);

    for (const ip of uniqueIps) {
      // 2. Perform reputation check
      const report = await getIpReport(ip);
      const maliciousCount = report?.data?.attributes?.last_analysis_stats?.malicious || 0;

      if (maliciousCount > 0) {
        console.log(`[SOAR Service] ALERT: IP ${ip} identified as malicious (${maliciousCount} detections)`);

        // 3. Deduplicate: check if there is already an active (unresolved) alert for this IP
        const existingAlert = await Alert.findOne({
          company_id: companyId,
          'source.ip': ip,
          resolved: false
        });

        if (existingAlert) {
          console.log(`[SOAR Service] Alert already active for malicious IP ${ip}. Skipping alert creation.`);
          continue;
        }

        // 4. Create new Critical Security Alert
        const alert = await Alert.create({
          company_id: companyId,
          title: `Threat Intel: Malicious Host Traffic Detected`,
          description: `Security reputation scan flagged incoming host IP (${ip}) as malicious with ${maliciousCount} engine detections on VirusTotal. Active containment required immediately.`,
          severity: 'critical',
          source: { ip: ip, country: 'Threat Intel Blocklist' },
          ruleId: 'SOAR-VT-IP-CHECK',
          status: 'active',
          timestamp: new Date()
        });

        // 5. Push real-time alert via Server-Sent Events (SSE)
        pushEvent(companyId, 'alert', {
          _id: alert._id,
          title: alert.title,
          severity: alert.severity,
          description: alert.description,
          source: alert.source,
          timestamp: alert.timestamp,
          ruleId: alert.ruleId,
          resolved: false,
          acknowledged: false,
        });

        // 6. Notify Company Administrators via Email
        try {
          const adminRole = await Role.findOne({ company_id: companyId, roleKey: 'admin' });
          if (adminRole) {
            const admins = await User.find({ company_id: companyId, roleId: adminRole._id });
            for (const admin of admins) {
              await notifyCriticalAlert(admin.email, alert);
            }
          } else {
            console.warn(`[SOAR Service] Could not dispatch emails: Admin role not found for company ${companyId}.`);
          }
        } catch (mailErr) {
          console.error('[SOAR Service] Failed to send email alert:', mailErr);
        }
      }
    }
  } catch (err) {
    console.error('[SOAR Service] Error checking incoming IPs:', err);
  }
}

module.exports = { checkIncomingIps };
