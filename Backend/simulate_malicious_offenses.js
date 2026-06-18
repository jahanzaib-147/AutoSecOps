const path = require('path');
const mongoose = require('mongoose');
const http = require('http');
const readline = require('readline');

// Load environment variables from local .env
require('dotenv').config({ path: path.join(__dirname, '.env') });

const MONGODB_URI = process.env.MONGODB_URI;
const PORT = process.env.PORT ? Number(process.env.PORT) : 3001;

if (!MONGODB_URI) {
  console.error('ERROR: MONGODB_URI not found in .env');
  process.exit(1);
}

// Threat IP to simulate (VirusTotal mock will flag this as 14/90 detections)
const MALICIOUS_IP = '198.51.100.72';

const OFFENSES = {
  1: {
    name: 'Failed Logon Attempts (RDP Brute Force)',
    logs: [
      {
        severity: 'high',
        message: `Failed RDP logon attempt for user Administrator from source IP ${MALICIOUS_IP}`,
        source: { ip: MALICIOUS_IP, hostname: 'external-rdp-scanner' },
        tags: ['auth', 'failed_logon', 'bruteforce'],
        protocol: 'RDP',
        event: { id: 4625, type: 'Logon', category: 'Authentication' }
      }
    ]
  },
  2: {
    name: 'Malware Trojan Execution Alert',
    logs: [
      {
        severity: 'critical',
        message: `Malicious binary execution detected: Trojan.Generic.3712 run by user guest from source IP ${MALICIOUS_IP}`,
        source: { ip: MALICIOUS_IP, hostname: 'compromised-host-c2' },
        tags: ['malware', 'trojan', 'execution'],
        protocol: 'TCP/HTTPS',
        event: { type: 'Process Creation', category: 'Endpoint Protection' }
      }
    ]
  },
  3: {
    name: 'Port Scan / Network Reconnaissance Probe',
    logs: [
      {
        severity: 'medium',
        message: `Port scanning signature matches. Blocked 50 connections to closed ports from IP ${MALICIOUS_IP}`,
        source: { ip: MALICIOUS_IP, hostname: 'recon-crawler' },
        tags: ['network', 'portscan', 'reconnaissance'],
        protocol: 'TCP',
        event: { type: 'Connection Blocked', category: 'Firewall' }
      }
    ]
  },
  4: {
    name: 'Unauthorized USB Storage Physical Breach',
    logs: [
      {
        severity: 'critical',
        message: `Unauthorized USB storage device mounted with suspicious script auto-running, remote control channel routed to ${MALICIOUS_IP}`,
        source: { ip: MALICIOUS_IP, hostname: 'workstation-corp-3' },
        tags: ['usb', 'physical', 'unauthorized'],
        protocol: 'USB',
        event: { type: 'Device Mounted', category: 'Hardware Audit' }
      }
    ]
  },
  5: {
    name: 'Database SQL Injection Web Attack',
    logs: [
      {
        severity: 'critical',
        message: `SQL Injection payload detected in web search query field: "UNION SELECT username, password FROM users" from IP ${MALICIOUS_IP}`,
        source: { ip: MALICIOUS_IP, hostname: 'web-exploitation-node' },
        tags: ['database', 'web', 'sqli'],
        protocol: 'HTTP/HTTPS',
        event: { type: 'Injection Blocked', category: 'WAF' }
      }
    ]
  }
};

async function sendLogs(apiKey, logs) {
  return new Promise((resolve, reject) => {
    const payload = JSON.stringify({
      api_key: apiKey,
      logs: logs
    });

    const options = {
      hostname: 'localhost',
      port: PORT,
      path: '/api/logs',
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(payload)
      }
    };

    const req = http.request(options, (res) => {
      let body = '';
      res.on('data', chunk => body += chunk);
      res.on('end', () => {
        if (res.statusCode === 201) {
          resolve(JSON.parse(body));
        } else {
          reject(new Error(`Server returned status ${res.statusCode}: ${body}`));
        }
      });
    });

    req.on('error', reject);
    req.write(payload);
    req.end();
  });
}

async function main() {
  console.log('Connecting to database to retrieve company details...');
  await mongoose.connect(MONGODB_URI);
  
  // Load company & decryption service
  const { Company } = require('./models/Company');
  const { getCompanyIngestionKeyPlaintext } = require('./services/companyService');
  
  const companyDoc = await Company.findOne();
  if (!companyDoc) {
    console.error('ERROR: No companies found in the database. Please seed the database first.');
    process.exit(1);
  }

  const result = await getCompanyIngestionKeyPlaintext(companyDoc._id);
  if (!result || !result.plaintext) {
    console.error('ERROR: Failed to decrypt ingestion key.');
    process.exit(1);
  }

  const apiKey = result.plaintext;
  console.log(`Successfully connected. Target Company: ${companyDoc.name}`);
  console.log(`API Key Loaded: ${apiKey.substring(0, 10)}... (Decrypted successfully)\n`);

  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
  });

  console.log('========================================================');
  console.log('   Auto-SecOops SIEM Malicious Offense Simulator');
  console.log('========================================================');
  console.log('Choose a threat behavior to inject (IP: 198.51.100.72):');
  Object.keys(OFFENSES).forEach(key => {
    console.log(` [${key}] ${OFFENSES[key].name}`);
  });
  console.log(' [6] Trigger ALL Offenses (Batch simulation)');
  console.log(' [0] Exit');
  console.log('========================================================');

  rl.question('Select option (0-6): ', async (answer) => {
    const selection = parseInt(answer.trim());
    
    if (selection === 0) {
      rl.close();
      mongoose.disconnect();
      console.log('Exited simulator.');
      return;
    }

    let logsToSend = [];
    let label = '';

    if (selection >= 1 && selection <= 5) {
      logsToSend = OFFENSES[selection].logs;
      label = OFFENSES[selection].name;
    } else if (selection === 6) {
      logsToSend = Object.values(OFFENSES).flatMap(item => item.logs);
      label = 'Batch Security Incidents';
    } else {
      console.log('Invalid selection.');
      rl.close();
      mongoose.disconnect();
      return;
    }

    console.log(`\nInjecting: ${label}...`);
    try {
      const response = await sendLogs(apiKey, logsToSend);
      console.log('\n--------------------------------------------------------');
      console.log('SUCCESS: Logs Ingested Successfully!');
      console.log('Server Response:', response);
      console.log(`Target IP ${MALICIOUS_IP} is now being scanned by VirusTotal background engines.`);
      console.log('Keep your SIEM Dashboard open to view real-time popups, alerts, and emails.');
      console.log('--------------------------------------------------------');
    } catch (err) {
      console.error('\nFAIL: Ingestion failed.');
      console.error(err.message);
    } finally {
      rl.close();
      mongoose.disconnect();
    }
  });
}

main().catch(err => {
  console.error('Fatal execution error:', err);
  process.exit(1);
});
