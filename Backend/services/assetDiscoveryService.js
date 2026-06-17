const Asset = require('../models/Asset');

/**
 * Scans a batch of incoming logs for private network IP addresses or hostnames,
 * checks if they are already registered in the Assets inventory, and registers
 * any new assets automatically.
 * 
 * @param {string} companyId - The ID of the company
 * @param {Array<object>} logs - The list of ingested logs
 */
async function autoDiscoverAssets(companyId, logs) {
  if (!logs || !logs.length) return;

  const potentialAssets = [];

  for (const log of logs) {
    // 1. Scan Source IP / Hostname
    if (log.source && log.source.ip) {
      const ip = log.source.ip;
      // Identify private LAN IP ranges (10.x, 192.168.x, 172.16-31.x, 127.x)
      const isPrivate = /^(10\.|192\.168\.|172\.(1[6-9]|2[0-9]|3[01])\.|127\.)/.test(ip);
      if (isPrivate) {
        potentialAssets.push({
          ip,
          hostname: log.source.hostname || `discovered-${ip.replace(/\./g, '-')}.corp.local`,
          name: log.source.hostname ? `Discovered: ${log.source.hostname}` : `Discovered Host: ${ip}`
        });
      }
    }

    // 2. Scan Destination IP / Hostname
    if (log.destination && log.destination.ip) {
      const ip = log.destination.ip;
      const isPrivate = /^(10\.|192\.168\.|172\.(1[6-9]|2[0-9]|3[01])\.|127\.)/.test(ip);
      if (isPrivate) {
        potentialAssets.push({
          ip,
          hostname: log.destination.hostname || `discovered-${ip.replace(/\./g, '-')}.corp.local`,
          name: log.destination.hostname ? `Discovered: ${log.destination.hostname}` : `Discovered Host: ${ip}`
        });
      }
    }
  }

  // Deduplicate inside this log batch
  const uniquePotentials = [];
  const seen = new Set();
  for (const pa of potentialAssets) {
    const key = `${pa.ip}_${pa.hostname}`;
    if (!seen.has(key)) {
      seen.add(key);
      uniquePotentials.push(pa);
    }
  }

  if (uniquePotentials.length === 0) return;

  // Process discovery
  for (const pa of uniquePotentials) {
    try {
      // Check if an asset with this IP or hostname already exists for this company
      const existing = await Asset.findOne({
        company_id: companyId,
        $or: [
          { ip: pa.ip },
          { hostname: pa.hostname }
        ]
      });

      if (!existing) {
        // Handle potential name collisions
        let finalName = pa.name;
        const nameCollision = await Asset.findOne({ company_id: companyId, name: finalName });
        if (nameCollision) {
          finalName = `${pa.name} (${pa.ip})`;
        }

        await Asset.create({
          company_id: companyId,
          name: finalName,
          ip: pa.ip,
          hostname: pa.hostname,
          tags: ['auto-discovered'],
          status: 'active',
          description: 'Automatically discovered asset from incoming log stream activity.'
        });
        console.log(`[Asset Auto-Discovery] Registered new asset: ${finalName} (${pa.ip})`);
      }
    } catch (err) {
      console.error('[Asset Auto-Discovery] Error registering discovered asset:', err.message);
    }
  }
}

module.exports = { autoDiscoverAssets };
