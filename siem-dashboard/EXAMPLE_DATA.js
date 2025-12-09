/**
 * Example Data Structures for SIEM Dashboard API
 * 
 * Use these structures when building your backend API
 * to ensure compatibility with the frontend dashboard
 */

// ==================== Dashboard ====================

/**
 * Dashboard Summary Data
 * GET /api/dashboard/summary
 */
const dashboardSummary = {
  logVolume: "2.5M",
  activeAlerts: 24,
  uniqueSources: 187,
  systemHealth: 99.2,
  uptime: "45d 12h",
  dataRetention: "30d"
};

/**
 * Log Volume Chart Data (time-series)
 * GET /api/dashboard/log-volume?range=24h
 */
const logVolumeData = [
  {
    time: "0:00",
    volume: 125000,
    alerts: 5
  },
  {
    time: "1:00",
    volume: 132000,
    alerts: 8
  },
  {
    time: "2:00",
    volume: 98000,
    alerts: 2
  }
  // ... 21 more hours
];

/**
 * Top Attack Sources (GeoIP)
 * GET /api/dashboard/top-sources?limit=10
 */
const topSources = [
  {
    ip: "192.168.1.100",
    country: "China",
    latitude: 39.9042,
    longitude: 116.4074,
    attacks: 452,
    lastSeen: "2025-12-08T10:30:00Z",
    riskScore: 95
  },
  {
    ip: "10.0.0.50",
    country: "Russia",
    latitude: 55.7558,
    longitude: 37.6173,
    attacks: 389,
    lastSeen: "2025-12-08T10:25:00Z",
    riskScore: 92
  }
  // ... more sources
];

/**
 * Severity Distribution (Pie Chart)
 * GET /api/dashboard/severity-distribution
 */
const severityDistribution = [
  {
    name: "Critical",
    value: 24,
    percentage: 4.2,
    color: "#ef4444"
  },
  {
    name: "High",
    value: 89,
    percentage: 15.6,
    color: "#f59e0b"
  },
  {
    name: "Medium",
    value: 156,
    percentage: 27.3,
    color: "#0ea5e9"
  },
  {
    name: "Low",
    value: 342,
    percentage: 59.9,
    color: "#10b981"
  }
];

// ==================== Logs ====================

/**
 * Single Log Entry
 */
const logEntry = {
  id: 1,
  timestamp: "2025-12-08T10:30:45.123Z",
  source: {
    ip: "192.168.1.100",
    hostname: "workstation-01",
    port: 54321,
    country: "United States",
    city: "New York"
  },
  destination: {
    ip: "10.0.0.50",
    hostname: "server-db-01",
    port: 3306,
    service: "MySQL"
  },
  severity: "critical",
  event: {
    type: "Failed Login Attempt",
    description: "Multiple failed authentication attempts detected",
    category: "Authentication",
    subCategory: "Failed Login"
  },
  protocol: "SSH",
  message: "10 failed attempts in 5 minutes",
  ruleId: "RULE-001",
  ruleMessage: "Brute force attack detected",
  
  // Additional metadata
  userId: "admin",
  sessionId: "sess_12345",
  sourceAsn: "AS15169",
  sourceOrganization: "Google Inc.",
  
  // Reputation scores
  sourceReputation: {
    malware: 0.95,
    spam: 0.85,
    phishing: 0.90,
    overall: 0.90
  },
  
  // Additional context
  tags: ["brute-force", "ssh", "urgent"],
  correlationId: "corr_98765",
  rawData: "Raw event data in JSON or string format"
};

/**
 * Logs List Response
 * GET /api/logs?page=1&limit=10&search=&source=&severity=
 */
const logsResponse = {
  data: [logEntry, logEntry, logEntry], // Array of log entries
  pagination: {
    page: 1,
    pageSize: 10,
    total: 127,
    totalPages: 13
  },
  filters: {
    search: "",
    source: "all",
    severity: "all",
    timeRange: "24h"
  },
  timestamp: "2025-12-08T10:30:00Z"
};

// ==================== Alerts ====================

/**
 * Single Alert
 */
const alertEntry = {
  id: 1,
  title: "Multiple Failed Authentication Attempts",
  description: "Brute force attack detected on SSH port 22 from external IP",
  severity: "critical", // critical, high, medium, low
  
  source: {
    ip: "203.0.113.42",
    hostname: "attacker.com",
    port: 54321,
    country: "Iran"
  },
  destination: {
    ip: "192.168.1.100",
    hostname: "mail-server",
    port: 22,
    service: "SSH"
  },
  
  timestamp: "2025-12-08T10:30:00Z",
  detectedAt: "2025-12-08T10:30:05Z",
  firstSeen: "2025-12-08T10:25:00Z",
  lastSeen: "2025-12-08T10:35:00Z",
  
  ruleId: "RULE-001",
  ruleMessage: "SSH Brute Force Attack",
  ruleName: "Detect Brute Force SSH Attacks",
  
  // Status tracking
  status: "active", // active, resolved, suppressed
  acknowledged: true,
  acknowledgedBy: "admin@company.com",
  acknowledgedAt: "2025-12-08T10:31:00Z",
  resolved: false,
  resolvedBy: null,
  resolvedAt: null,
  
  // Additional data
  eventCount: 42,
  affectedAssets: ["192.168.1.100", "192.168.1.101"],
  affectedUsers: ["admin", "user1"],
  failedAttempts: 42,
  successfulAttempts: 0,
  
  // Context and intelligence
  threatIntel: {
    ioc: ["203.0.113.42"],
    type: "IP",
    reputation: "malicious",
    confidence: 0.98,
    source: "AbuseIPDB"
  },
  
  // Actions and response
  actions: [
    {
      id: "action_1",
      type: "block_ip",
      status: "pending",
      timestamp: "2025-12-08T10:31:00Z",
      details: "Block IP 203.0.113.42 on firewall"
    }
  ],
  
  // Recommendations
  recommendations: [
    "Implement account lockout policy",
    "Enable MFA for all SSH users",
    "Consider blocking SSH from non-VPN sources"
  ],
  
  // Custom fields
  customFields: {
    ticketId: "SEC-12345",
    incidentSeverity: "P1",
    assignedTo: "soc-team"
  }
};

/**
 * Alerts List Response
 * GET /api/alerts?page=1&severity=&status=
 */
const alertsResponse = {
  data: [alertEntry, alertEntry, alertEntry], // Array of alerts
  pagination: {
    page: 1,
    pageSize: 10,
    total: 8,
    totalPages: 1
  },
  statistics: {
    total: 8,
    critical: 2,
    high: 2,
    medium: 2,
    low: 2,
    active: 6,
    resolved: 2,
    acknowledged: 4,
    unacknowledged: 4
  },
  timestamp: "2025-12-08T10:30:00Z"
};

// ==================== Settings ====================

/**
 * Application Settings
 * GET /api/settings
 */
const applicationSettings = {
  general: {
    timeZone: "UTC",
    dateFormat: "YYYY-MM-DD",
    timeFormat: "HH:mm:ss",
    itemsPerPage: 10,
    language: "en"
  },
  notifications: {
    emailAlerts: true,
    criticalOnly: false,
    dailyDigest: true,
    notificationEmail: "admin@example.com",
    slackIntegration: true,
    webhookUrl: "https://slack.com/webhooks/..."
  },
  security: {
    sessionTimeout: 30,
    requireMFA: false,
    apiKeyRotation: 90,
    passwordExpiry: 90,
    auditLogging: true
  },
  appearance: {
    theme: "dark",
    compactMode: false,
    customColors: {
      primary: "#0ea5e9",
      danger: "#ef4444"
    }
  },
  api: {
    baseUrl: "http://localhost:3001/api",
    timeout: 10,
    retryAttempts: 3,
    rateLimitPerMinute: 60
  }
};

// ==================== Health/System ====================

/**
 * Health Check Response
 * GET /api/health
 */
const healthCheckResponse = {
  status: "ok",
  timestamp: "2025-12-08T10:30:00Z",
  uptime: 3600,
  services: {
    database: "healthy",
    cache: "healthy",
    messageQueue: "healthy",
    externalAPI: "healthy"
  },
  performance: {
    avgResponseTime: 45,
    p95ResponseTime: 120,
    p99ResponseTime: 250
  }
};

// ==================== Error Responses ====================

/**
 * Error Response Format
 */
const errorResponse = {
  error: true,
  code: "INVALID_REQUEST",
  message: "The request parameters are invalid",
  details: {
    field: "severity",
    issue: "Invalid severity level. Must be one of: critical, high, medium, low"
  },
  timestamp: "2025-12-08T10:30:00Z",
  requestId: "req_12345"
};

/**
 * 404 Not Found
 */
const notFoundResponse = {
  error: true,
  code: "NOT_FOUND",
  message: "Resource not found",
  resource: "Alert",
  id: 999,
  timestamp: "2025-12-08T10:30:00Z"
};

/**
 * 401 Unauthorized
 */
const unauthorizedResponse = {
  error: true,
  code: "UNAUTHORIZED",
  message: "Authentication required. Please provide valid credentials.",
  timestamp: "2025-12-08T10:30:00Z"
};

/**
 * 500 Server Error
 */
const serverErrorResponse = {
  error: true,
  code: "INTERNAL_SERVER_ERROR",
  message: "An unexpected error occurred while processing your request",
  requestId: "req_12345",
  timestamp: "2025-12-08T10:30:00Z",
  // Only in development:
  // details: "Error stack trace..."
};

// ==================== Export All Examples ====================

module.exports = {
  // Dashboard
  dashboardSummary,
  logVolumeData,
  topSources,
  severityDistribution,
  
  // Logs
  logEntry,
  logsResponse,
  
  // Alerts
  alertEntry,
  alertsResponse,
  
  // Settings
  applicationSettings,
  
  // Health
  healthCheckResponse,
  
  // Errors
  errorResponse,
  notFoundResponse,
  unauthorizedResponse,
  serverErrorResponse
};
