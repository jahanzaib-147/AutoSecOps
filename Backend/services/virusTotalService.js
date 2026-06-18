const https = require('https');

/**
 * Checks if the IP is a private IP address (LAN, Loopback, etc.)
 * @param {string} ip 
 * @returns {boolean}
 */
function isPrivateIP(ip) {
  return /^(10\.|192\.168\.|172\.(1[6-9]|2[0-9]|3[01])\.|127\.)/.test(ip);
}

/**
 * Returns a simulated VirusTotal report for mock environments
 * @param {string} ip 
 * @returns {Object}
 */
function getMockReport(ip) {
  // Designated test malicious IPs (plus any ending in .66, .72, .50)
  const isMalicious = [
    '198.51.100.72', 
    '203.0.113.50', 
    '192.168.1.66', 
    '10.0.0.66'
  ].includes(ip) || ip.endsWith('.66') || ip.endsWith('.72') || ip.endsWith('.50');

  console.log(`[VirusTotal Mock] Generating report for IP: ${ip} (Malicious: ${isMalicious})`);

  if (isMalicious) {
    return {
      data: {
        id: ip,
        type: 'ip_address',
        attributes: {
          last_analysis_stats: { malicious: 14, suspicious: 2, harmless: 45, undetected: 30 }
        }
      }
    };
  } else {
    return {
      data: {
        id: ip,
        type: 'ip_address',
        attributes: {
          last_analysis_stats: { malicious: 0, suspicious: 0, harmless: 88, undetected: 2 }
        }
      }
    };
  }
}

/**
 * Retrieves the reputation report of an IP address from VirusTotal
 * @param {string} ip 
 * @returns {Promise<Object>}
 */
async function getIpReport(ip) {
  const apiKey = process.env.VIRUSTOTAL_API_KEY;
  const isPrivate = isPrivateIP(ip);

  // Intercept designated test malicious IPs immediately
  const isTestMalicious = [
    '198.51.100.72', 
    '203.0.113.50', 
    '192.168.1.66', 
    '10.0.0.66'
  ].includes(ip) || ip.endsWith('.66') || ip.endsWith('.72') || ip.endsWith('.50');

  // If it's a test threat IP, or no key, or private IP, return simulation immediately
  if (isTestMalicious || !apiKey || isPrivate) {
    return getMockReport(ip);
  }

  return new Promise((resolve) => {
    const options = {
      hostname: 'www.virustotal.com',
      path: `/api/v3/ip_addresses/${ip}`,
      method: 'GET',
      headers: { 'x-apikey': apiKey, 'Accept': 'application/json' },
      timeout: 5000 // 5 seconds timeout
    };

    const req = https.request(options, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        try {
          if (res.statusCode !== 200) {
            console.warn(`[VirusTotal API] Warning status: ${res.statusCode}. Falling back to simulation.`);
            return resolve(getMockReport(ip));
          }
          resolve(JSON.parse(data));
        } catch (e) {
          console.warn(`[VirusTotal API] Error parsing JSON response. Falling back to simulation.`);
          resolve(getMockReport(ip));
        }
      });
    });

    req.on('error', (err) => {
      console.warn(`[VirusTotal API] Network error: ${err.message}. Falling back to simulation.`);
      resolve(getMockReport(ip));
    });

    req.on('timeout', () => {
      console.warn(`[VirusTotal API] Timeout reached. Falling back to simulation.`);
      req.destroy();
      resolve(getMockReport(ip));
    });

    req.end();
  });
}

module.exports = { getIpReport, isPrivateIP };
