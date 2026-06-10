const fetch = require('node-fetch');

// VirusTotal service – fetches IP reputation data
// API key is read from env variable VIRUSTOTAL_API_KEY (set in .env)
// Returns the parsed JSON response from VirusTotal
async function getIpReport(ip) {
  const apiKey = process.env.VIRUSTOTAL_API_KEY;
  if (!apiKey) {
    throw new Error('VIRUSTOTAL_API_KEY not set in environment');
  }
  const url = `https://www.virustotal.com/api/v3/ip_addresses/${ip}`;
  const response = await fetch(url, {
    method: 'GET',
    headers: {
      'x-apikey': apiKey,
      'Accept': 'application/json',
    },
  });
  if (!response.ok) {
    const errText = await response.text();
    throw new Error(`VirusTotal request failed: ${response.status} ${errText}`);
  }
  return response.json();
}

module.exports = { getIpReport };
