/**
 * Mock API Server for SIEM Dashboard Development
 * 
 * This is an optional mock server for development purposes.
 * Replace with your actual backend API when available.
 * 
 * Usage: node server.js
 * The server will run on http://localhost:3001
 */

const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Logging middleware
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
  next();
});

// Mock data storage
const mockData = {
  logs: generateMockLogs(127),
  alerts: generateMockAlerts(8),
};

// Helper function to generate mock logs
function generateMockLogs(count) {
  const events = [
    'Failed login attempt',
    'Port scan detected',
    'Suspicious activity detected',
    'Malware signature match',
    'SQL injection attempt',
    'Cross-site scripting detected',
    'DDoS attack detected',
    'Unauthorized access attempt',
  ];

  const severities = ['critical', 'high', 'medium', 'low'];

  return Array.from({ length: count }, (_, i) => ({
    id: i + 1,
    timestamp: new Date(Date.now() - Math.random() * 86400000).toISOString(),
    source: `192.168.1.${Math.floor(Math.random() * 254) + 1}`,
    destination: `10.0.0.${Math.floor(Math.random() * 254) + 1}`,
    port: [22, 80, 443, 3306, 5432][Math.floor(Math.random() * 5)],
    severity: severities[Math.floor(Math.random() * severities.length)],
    event: events[Math.floor(Math.random() * events.length)],
    message: 'Multiple authentication failures from source IP',
  }));
}

// Helper function to generate mock alerts
function generateMockAlerts(count) {
  return [
    {
      id: 1,
      title: 'Multiple Failed Authentication Attempts',
      description: 'Brute force attack detected on SSH port 22',
      severity: 'critical',
      source: '203.0.113.42',
      destination: '192.168.1.100',
      timestamp: new Date(Date.now() - 5 * 60000),
      ruleId: 'RULE-001',
      acknowledged: true,
      resolved: false,
    },
    {
      id: 2,
      title: 'SQL Injection Attempt Blocked',
      description: 'Malicious SQL query detected in web form submission',
      severity: 'high',
      source: '198.51.100.89',
      destination: '10.0.0.50',
      timestamp: new Date(Date.now() - 15 * 60000),
      ruleId: 'RULE-042',
      acknowledged: false,
      resolved: false,
    },
    {
      id: 3,
      title: 'Unusual Outbound Connection',
      description: 'High-volume data transfer to suspicious destination',
      severity: 'high',
      source: '192.168.1.50',
      destination: '203.0.113.99',
      timestamp: new Date(Date.now() - 30 * 60000),
      ruleId: 'RULE-087',
      acknowledged: false,
      resolved: false,
    },
    {
      id: 4,
      title: 'Cross-Site Scripting (XSS) Detected',
      description: 'Potential XSS payload detected in HTTP request',
      severity: 'medium',
      source: '192.168.100.200',
      destination: '10.0.0.80',
      timestamp: new Date(Date.now() - 45 * 60000),
      ruleId: 'RULE-056',
      acknowledged: true,
      resolved: false,
    },
    {
      id: 5,
      title: 'Port Scan Detected',
      description: 'Sequential port scan from single source IP',
      severity: 'medium',
      source: '172.16.0.25',
      destination: '192.168.1.0/24',
      timestamp: new Date(Date.now() - 60 * 60000),
      ruleId: 'RULE-012',
      acknowledged: false,
      resolved: false,
    },
    {
      id: 6,
      title: 'Suspicious File Upload',
      description: 'Executable file uploaded to document directory',
      severity: 'high',
      source: '192.168.1.75',
      destination: '10.0.0.45',
      timestamp: new Date(Date.now() - 2 * 60 * 60000),
      ruleId: 'RULE-098',
      acknowledged: true,
      resolved: true,
    },
    {
      id: 7,
      title: 'Unusual Database Access Pattern',
      description: 'Abnormal query frequency and resource consumption',
      severity: 'medium',
      source: '192.168.1.120',
      destination: '10.0.0.25',
      timestamp: new Date(Date.now() - 3 * 60 * 60000),
      ruleId: 'RULE-073',
      acknowledged: false,
      resolved: false,
    },
    {
      id: 8,
      title: 'DDoS Attack Detected',
      description: 'High volume of requests from multiple sources',
      severity: 'critical',
      source: 'Multiple IPs',
      destination: '192.168.1.10',
      timestamp: new Date(Date.now() - 4 * 60 * 60000),
      ruleId: 'RULE-002',
      acknowledged: false,
      resolved: true,
    },
  ];
}

// ===== API Routes =====

// Dashboard endpoints
app.get('/api/dashboard/summary', (req, res) => {
  res.json({
    logVolume: '2.5M',
    activeAlerts: 24,
    uniqueSources: 187,
    systemHealth: 99.2,
    uptime: '45d 12h',
  });
});

app.get('/api/dashboard/log-volume', (req, res) => {
  const timeRange = req.query.range || '24h';
  const dataPoints = timeRange === '24h' ? 24 : timeRange === '7d' ? 7 : 30;

  const data = Array.from({ length: dataPoints }, (_, i) => ({
    time: `${i}:00`,
    volume: Math.floor(Math.random() * 150000) + 50000,
  }));

  res.json(data);
});

app.get('/api/dashboard/top-sources', (req, res) => {
  const limit = req.query.limit || 10;
  const sources = [
    { ip: '192.168.1.100', country: 'China', attacks: 452 },
    { ip: '10.0.0.50', country: 'Russia', attacks: 389 },
    { ip: '172.16.0.25', country: 'North Korea', attacks: 276 },
    { ip: '203.0.113.42', country: 'Iran', attacks: 198 },
    { ip: '198.51.100.89', country: 'Vietnam', attacks: 156 },
    { ip: '192.168.50.10', country: 'China', attacks: 142 },
    { ip: '10.0.0.100', country: 'Russia', attacks: 128 },
    { ip: '172.16.0.50', country: 'North Korea', attacks: 115 },
    { ip: '203.0.113.99', country: 'Iran', attacks: 98 },
    { ip: '198.51.100.50', country: 'Vietnam', attacks: 87 },
  ];

  res.json(sources.slice(0, limit));
});

app.get('/api/dashboard/severity-distribution', (req, res) => {
  res.json([
    { name: 'Critical', value: 24 },
    { name: 'High', value: 89 },
    { name: 'Medium', value: 156 },
    { name: 'Low', value: 342 },
  ]);
});

// Logs endpoints
app.get('/api/logs', (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;
  const search = req.query.search || '';
  const source = req.query.source || '';
  const severity = req.query.severity || '';

  let filtered = mockData.logs;

  if (search) {
    filtered = filtered.filter(
      (log) =>
        log.source.includes(search) ||
        log.event.toLowerCase().includes(search.toLowerCase())
    );
  }

  if (source) {
    filtered = filtered.filter((log) => log.source === source);
  }

  if (severity) {
    filtered = filtered.filter((log) => log.severity === severity);
  }

  const start = (page - 1) * limit;
  const paginatedData = filtered.slice(start, start + limit);

  res.json({
    data: paginatedData,
    total: filtered.length,
    page,
    pageSize: limit,
    totalPages: Math.ceil(filtered.length / limit),
  });
});

app.get('/api/logs/:id', (req, res) => {
  const log = mockData.logs.find((l) => l.id === parseInt(req.params.id));
  if (!log) {
    return res.status(404).json({ error: 'Log not found' });
  }
  res.json(log);
});

// Alerts endpoints
app.get('/api/alerts', (req, res) => {
  const severity = req.query.severity || '';
  const status = req.query.status || '';
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;

  let filtered = mockData.alerts;

  if (severity) {
    filtered = filtered.filter((alert) => alert.severity === severity);
  }

  if (status === 'acknowledged') {
    filtered = filtered.filter((alert) => alert.acknowledged);
  } else if (status === 'unacknowledged') {
    filtered = filtered.filter((alert) => !alert.acknowledged);
  } else if (status === 'resolved') {
    filtered = filtered.filter((alert) => alert.resolved);
  }

  const start = (page - 1) * limit;
  const paginatedData = filtered.slice(start, start + limit);

  res.json({
    data: paginatedData,
    total: filtered.length,
    page,
    pageSize: limit,
    totalPages: Math.ceil(filtered.length / limit),
  });
});

app.get('/api/alerts/:id', (req, res) => {
  const alert = mockData.alerts.find((a) => a.id === parseInt(req.params.id));
  if (!alert) {
    return res.status(404).json({ error: 'Alert not found' });
  }
  res.json(alert);
});

app.post('/api/alerts/:id/acknowledge', (req, res) => {
  const alert = mockData.alerts.find((a) => a.id === parseInt(req.params.id));
  if (!alert) {
    return res.status(404).json({ error: 'Alert not found' });
  }
  alert.acknowledged = true;
  res.json({ success: true, alert });
});

app.post('/api/alerts/:id/resolve', (req, res) => {
  const alert = mockData.alerts.find((a) => a.id === parseInt(req.params.id));
  if (!alert) {
    return res.status(404).json({ error: 'Alert not found' });
  }
  alert.resolved = true;
  res.json({ success: true, alert });
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    error: 'Endpoint not found',
    path: req.path,
    method: req.method,
  });
});

// Error handler
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({
    error: 'Internal server error',
    message: err.message,
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`
╔════════════════════════════════════════╗
║   SIEM Dashboard Mock API Server       ║
╠════════════════════════════════════════╣
║   Server: http://localhost:${PORT}         ║
║   Status: Running ✓                    ║
╚════════════════════════════════════════╝
  `);
  console.log('Available endpoints:');
  console.log('  GET  /api/dashboard/summary');
  console.log('  GET  /api/dashboard/log-volume');
  console.log('  GET  /api/dashboard/top-sources');
  console.log('  GET  /api/dashboard/severity-distribution');
  console.log('  GET  /api/logs');
  console.log('  GET  /api/alerts');
  console.log('  POST /api/alerts/:id/acknowledge');
  console.log('  POST /api/alerts/:id/resolve');
  console.log('  GET  /api/health');
});
