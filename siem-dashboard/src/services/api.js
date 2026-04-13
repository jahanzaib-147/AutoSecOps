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
  getLogs: ({ page = 1, pageSize = 10, search = '', source = '', severity = '' } = {}) =>
    http.get('/logs', { params: { page, limit: pageSize, search, source, severity } }),
  getLog: (id) => http.get(`/logs/${id}`),
};

export const alertsAPI = {
  getAlerts: ({ page = 1, pageSize = 10, severity = '', status = '' } = {}) =>
    http.get('/alerts', { params: { page, limit: pageSize, severity, status } }),
  acknowledgeAlert: (alertId) => http.post(`/alerts/${alertId}/acknowledge`),
  resolveAlert: (alertId) => http.post(`/alerts/${alertId}/resolve`),
  assignAlert: (alertId, assigneeId) => http.post(`/alerts/${alertId}/assign`, { assigneeId }),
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

export const askAiAPI = {
  runMl: (payload) => http.post('/askai/ml', payload),
  getMl: (id) => http.get(`/askai/ml/${id}`),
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
};
