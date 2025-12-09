// In-app mock API implementation (no external Node server required).
// Exports functions that return Promises with an { data } shape similar to Axios.

const delay = (ms = 350) => new Promise((res) => setTimeout(res, ms));

// Mock data generators
const mockLogVolume = (points = 24) =>
  Array.from({ length: points }, (_, i) => ({ time: `${i}:00`, volume: Math.floor(Math.random() * 150000) + 50000 }));

const mockSeverityDistribution = () => [
  { name: 'Critical', value: 24 },
  { name: 'High', value: 89 },
  { name: 'Medium', value: 156 },
  { name: 'Low', value: 342 },
];

const mockTopSources = (limit = 10) =>
  Array.from({ length: limit }).map((_, i) => ({ source: `192.0.2.${i + 1}`, attacks: Math.floor(Math.random() * 500) + 20 }));

const mockLogsList = (count = 200) =>
  Array.from({ length: count }).map((_, i) => ({ id: `log-${i + 1}`, ts: Date.now() - i * 60000, source: `src-${i % 8}`, severity: ['Low', 'Medium', 'High', 'Critical'][i % 4], message: `Sample log message ${i + 1}` }));

const mockAlertsList = (count = 40) =>
  Array.from({ length: count }).map((_, i) => ({ id: `alert-${i + 1}`, ts: Date.now() - i * 3600000, severity: ['Low', 'Medium', 'High', 'Critical'][i % 4], title: `Alert ${i + 1}`, acknowledged: false }));

// Exported mock API objects
export const dashboardAPI = {
  getSummary: async () => {
    await delay(250);
    return { data: { logVolume: '2.5M', activeAlerts: 24, uniqueSources: 187, systemHealth: '99.2%' } };
  },
  getLogVolume: async (timeRange = '24h') => {
    await delay(300);
    return { data: mockLogVolume(24) };
  },
  getTopSources: async (limit = 10) => {
    await delay(200);
    return { data: mockTopSources(limit) };
  },
  getSeverityDistribution: async () => {
    await delay(200);
    return { data: mockSeverityDistribution() };
  },
};

export const logsAPI = {
  getLogs: async ({ page = 1, pageSize = 20, search = '', severity = 'all' } = {}) => {
    await delay(300);
    const all = mockLogsList(200).filter((l) => (severity === 'all' ? true : l.severity === severity) && (search ? l.message.includes(search) || l.source.includes(search) : true));
    const start = (page - 1) * pageSize;
    const items = all.slice(start, start + pageSize);
    return { data: { items, total: all.length, page, pageSize } };
  },
  getLog: async (id) => {
    await delay(150);
    return { data: { id, ts: Date.now(), source: 'src-1', severity: 'Medium', message: `Detailed log for ${id}` } };
  },
};

export const alertsAPI = {
  getAlerts: async ({ page = 1, pageSize = 20, severity = 'all' } = {}) => {
    await delay(250);
    const all = mockAlertsList(40).filter((a) => (severity === 'all' ? true : a.severity === severity));
    const start = (page - 1) * pageSize;
    const items = all.slice(start, start + pageSize);
    return { data: { items, total: all.length, page, pageSize } };
  },
  getAlert: async (id) => {
    await delay(150);
    return { data: { id, ts: Date.now(), severity: 'High', title: `Alert ${id}`, details: 'Mock alert details' } };
  },
  acknowledgeAlert: async (id) => {
    await delay(150);
    return { data: { success: true, id } };
  },
  resolveAlert: async (id) => {
    await delay(150);
    return { data: { success: true, id } };
  },
};

// Default export for compatibility
export default {
  dashboardAPI,
  logsAPI,
  alertsAPI,
};
