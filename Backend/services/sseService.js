// SSE (Server-Sent Events) service
// Maintains a map of company_id -> Set of SSE response objects

const clients = new Map(); // company_id (string) -> Set<res>

function addClient(companyId, res) {
  const key = String(companyId);
  if (!clients.has(key)) clients.set(key, new Set());
  clients.get(key).add(res);
}

function removeClient(companyId, res) {
  const key = String(companyId);
  const set = clients.get(key);
  if (set) {
    set.delete(res);
    if (set.size === 0) clients.delete(key);
  }
}

/**
 * Push an event to all SSE clients of a company
 * @param {string} companyId
 * @param {'log'|'alert'} eventType
 * @param {object} data
 */
function pushEvent(companyId, eventType, data) {
  const key = String(companyId);
  const set = clients.get(key);
  if (!set || set.size === 0) return;

  const payload = `event: ${eventType}\ndata: ${JSON.stringify(data)}\n\n`;
  for (const res of set) {
    try {
      res.write(payload);
    } catch (_) {
      set.delete(res);
    }
  }
}

module.exports = { addClient, removeClient, pushEvent };
