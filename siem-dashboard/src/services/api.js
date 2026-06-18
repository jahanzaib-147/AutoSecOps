import { http } from './http';

export const authAPI = {
  register: (payload) => http.post('/auth/register', payload),
  login: (payload) => http.post('/auth/login', payload),
  me: () => http.get('/auth/me'),
  logout: () => http.post('/auth/logout'),
};

export const companyAPI = {
  downloadIngestionBat: () =>
    http.get('/companies/me/ingestion-bat', {
      responseType: 'blob',
    }),
};

export const dashboardAPI = {
  getSummary: () => http.get('/dashboard/summary'),
  getLogVolume: (timeRange = '24h') => http.get('/dashboard/log-volume', { params: { range: timeRange } }),
  getTopSources: (limit = 10) => http.get('/dashboard/top-sources', { params: { limit } }),
  getSeverityDistribution: () => http.get('/dashboard/severity-distribution'),
};

export const logsAPI = {
  getLogs: ({ page = 1, pageSize = 10, limit, search = '', source = '', severity = '', range = '24h' } = {}) =>
    http.get('/logs', { params: { page, limit: limit || pageSize, search, source, severity, range } }),
  getLog: (id) => http.get(`/logs/${id}`),
  getTimeline: (range = '24h') => http.get('/logs/timeline', { params: { range } }),
  getSeverity: (range = '24h') => http.get('/logs/severity', { params: { range } }),
};

export const alertsAPI = {
  getAlerts: ({ page = 1, pageSize = 10, severity = '', status = '' } = {}) =>
    http.get('/alerts', { params: { page, limit: pageSize, severity, status } }),
  acknowledgeAlert: (alertId) => http.post(`/alerts/${alertId}/acknowledge`),
  resolveAlert: (alertId, payload) => http.post(`/alerts/${alertId}/resolve`, payload),
  assignAlert: (alertId, assigneeId) => http.post(`/alerts/${alertId}/assign`, { assigneeId }),
  blockAlertIp: (alertId) => http.post(`/alerts/${alertId}/block-ip`),
  unblockAlertIp: (alertId) => http.post(`/alerts/${alertId}/unblock-ip`),
  blockIpAddress: (ipAddress) => http.post('/alerts/block-ip', { ipAddress }),
  unblockIpAddress: (ipAddress) => http.post('/alerts/unblock-ip', { ipAddress }),
};

export const assetsAPI = {
  list: () => http.get('/assets'),
  create: (payload) => http.post('/assets', payload),
  update: (id, payload) => http.put(`/assets/${id}`, payload),
  delete: (id) => http.delete(`/assets/${id}`),
};

export const dashboardsAPI = {
  create: (payload) => http.post('/dashboards', payload),
  list: () => http.get('/dashboards'),
};

export const kpisAPI = {
  create: (payload) => http.post('/kpis', payload),
  list: () => http.get('/kpis'),
};

export const supportAPI = {
  createTicket: (payload) => http.post('/support', payload),
  listTickets: () => http.get('/support'),
};

export const virusTotalAPI = {
  scanIp: (ip) => http.get(`/virustotal/ip/${ip}`)
};

export const askAiAPI = {
  runMl: (payload) => http.post('/askai/ml', payload),
  getMl: (id) => http.get(`/askai/ml/${id}`)
};

export const rulesAPI = {
  list: () => http.get('/rules'),
  create: (payload) => http.post('/rules', payload),
  update: (id, payload) => http.put(`/rules/${id}`, payload),
  delete: (id) => http.delete(`/rules/${id}`)
};

export const systemAPI = {
  getHealth: () => http.get('/health'),
};

export const reportsAPI = {
  list: () => http.get('/reports'),
  generate: (payload) => http.post('/reports/generate', payload),
  getData: (id) => http.get(`/reports/${id}/data`),
};

export const settingsAPI = {
  get: () => http.get('/settings'),
  update: (payload) => http.put('/settings', payload),
};

export const auditAPI = {
  list: () => http.get('/audit'),
};

export const queryAPI = {
  aggregate: (payload) => http.post('/query/aggregate', payload),
};

export const userAPI = {
  list: () => http.get('/users'),
  createAnalyst: (payload) => http.post('/users/create-analyst', payload),
};

export const dbConnectionAPI = {
  list: () => http.get('/db-connections'),
  create: (payload) => http.post('/db-connections', payload),
  test: (payload) => http.post('/db-connections/test', payload),
  getTables: (id) => http.get(`/db-connections/${id}/tables`),
  delete: (id) => http.delete(`/db-connections/${id}`),
  sync: (id) => http.post(`/db-connections/${id}/sync`),
};

/**
 * Creates an SSE connection to /api/stream.
 * Returns an EventSource. Caller must call .close() on cleanup.
 * @param {function} onLog  - called with parsed log object
 * @param {function} onAlert - called with parsed alert object
 */
export function createSSEStream(onLog, onAlert) {
  // Point directly to backend port 3001 in development mode to bypass dev-proxy SSE buffering issues
  const isDevPort = window.location.port === '3000';
  let baseUrl = window.location.origin;
  if (isDevPort) {
    baseUrl = `http://${window.location.hostname}:3001`;
  } else if (window.location.hostname.includes('ngrok-free.dev')) {
    baseUrl = 'https://late-rings-occur.loca.lt';
  }
  const es = new EventSource(`${baseUrl}/api/stream`, { withCredentials: true });

  es.addEventListener('log', (e) => {
    try { onLog(JSON.parse(e.data)); } catch (_) {}
  });

  es.addEventListener('alert', (e) => {
    try { onAlert(JSON.parse(e.data)); } catch (_) {}
  });

  es.onerror = () => {
    // Browser will auto-reconnect on network errors
  };

  return es;
}

export default {
  authAPI,
  companyAPI,
  dashboardAPI,
  logsAPI,
  alertsAPI,
  dashboardsAPI,
  kpisAPI,
  supportAPI,
  askAiAPI,
  rulesAPI,
  systemAPI,
  reportsAPI,
  settingsAPI,
  auditAPI,
  queryAPI,
  userAPI,
  virusTotalAPI,
  assetsAPI,
};
