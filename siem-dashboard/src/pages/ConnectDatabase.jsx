import React, { useState, useEffect } from 'react';

// ==========================================
// HIGH-CONTRAST SECURE CUSTOM INLINE SVGS
// ==========================================
const ShieldIcon = ({ className = "text-cyan-400", glow = false, size = 22, style = {} }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2.5" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    style={{ minWidth: size, minHeight: size, filter: glow ? 'drop-shadow(0 0 8px rgba(0, 200, 255, 0.8))' : 'none', ...style }}
    className={className}
  >
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
  </svg>
);

const StorageIcon = ({ className = "text-cyan-400", size = 22, style = {} }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2.5" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    style={{ minWidth: size, minHeight: size, ...style }}
    className={className}
  >
    <ellipse cx="12" cy="5" rx="9" ry="3" />
    <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
    <path d="M3 12c0 1.66 4 3 9 3s9-1.34 9-3" />
  </svg>
);

const RefreshIcon = ({ className = "text-slate-300", size = 16, style = {} }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2.5" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    style={{ minWidth: size, minHeight: size, ...style }}
    className={className}
  >
    <path d="M21.5 2v6h-6M21.34 15.57a10 10 0 1 1-.57-8.38l5.67-5.67" />
  </svg>
);

const DownloadIcon = ({ className = "text-cyan-400", size = 16, style = {} }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2.5" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    style={{ minWidth: size, minHeight: size, ...style }}
    className={className}
  >
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
    <polyline points="7 10 12 15 17 10" />
    <line x1="12" y1="15" x2="12" y2="3" />
  </svg>
);

const AddIcon = ({ className = "text-cyan-400", size = 18, style = {} }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2.5" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    style={{ minWidth: size, minHeight: size, ...style }}
    className={className}
  >
    <line x1="12" y1="5" x2="12" y2="19" />
    <line x1="5" y1="12" x2="19" y2="12" />
  </svg>
);

const CheckIcon = ({ className = "text-emerald-400", size = 18, style = {} }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2.5" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    style={{ minWidth: size, minHeight: size, ...style }}
    className={className}
  >
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

const CloseIcon = ({ className = "text-rose-400", size = 18, style = {} }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2.5" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    style={{ minWidth: size, minHeight: size, ...style }}
    className={className}
  >
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
  </svg>
);

const EyeIcon = ({ className = "text-slate-400", size = 18, style = {} }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    style={{ minWidth: size, minHeight: size, ...style }}
    className={className}
  >
    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
    <circle cx="12" cy="12" r="3" />
  </svg>
);

const EyeOffIcon = ({ className = "text-slate-400", size = 18, style = {} }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    style={{ minWidth: size, minHeight: size, ...style }}
    className={className}
  >
    <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" />
    <line x1="1" y1="1" x2="23" y2="23" />
  </svg>
);

const WarningIcon = ({ className = "text-rose-500", size = 20, style = {} }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2.5" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    style={{ minWidth: size, minHeight: size, ...style }}
    className={className}
  >
    <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
    <line x1="12" y1="9" x2="12" y2="13" />
    <line x1="12" y1="17" x2="12.01" y2="17" />
  </svg>
);

// Mocks of system services to enable pure, safe rendering
const companyAPI = {
  downloadIngestionBat: async () => ({ data: 'echo Autosecops Ingestion Process Initiated' })
};

const systemAPI = {
  getHealth: async () => ({ data: { db: 'connected', status: 'online' } })
};

// ==========================================
// CENTRAL THEME STYLES INJECTION
// ==========================================
const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;700&display=swap');

*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

:root {
  --bg0: #03060f;
  --bg1: #070d1a;
  --bg2: #0c1525;
  --bg3: #111d30;
  --border: rgba(0,200,255,0.1);
  --border-bright: rgba(0,200,255,0.25);
  --cyan: #00c8ff;
  --cyan-dim: rgba(0,200,255,0.6);
  --cyan-glow: rgba(0,200,255,0.15);
  --rose: #ff3b6e;
  --rose-glow: rgba(255,59,110,0.15);
  --amber: #ffb020;
  --amber-glow: rgba(255,176,32,0.12);
  --violet: #a855f7;
  --violet-glow: rgba(168,85,247,0.12);
  --green: #00e5a0;
  --green-glow: rgba(0,229,160,0.12);
  --text-primary: #e8f4ff;
  --text-secondary: #7a9ab8;
  --text-dim: #3a5570;
  --font-ui: 'Space Grotesk', sans-serif;
  --font-mono: 'JetBrains Mono', monospace;
}

.dash-root {
  min-height: 100vh;
  background: var(--bg0);
  color: var(--text-primary);
  font-family: var(--font-ui);
  overflow-x: hidden;
  position: relative;
}

/* Noise overlay */
.dash-root::before {
  content: '';
  position: fixed;
  inset: 0;
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.03'/%3E%3C/svg%3E");
  pointer-events: none;
  z-index: 0;
  opacity: 0.4;
}

/* Animated grid bg */
.grid-bg {
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: 0;
  background-image:
    linear-gradient(rgba(0,200,255,0.03) 1px, transparent 1px),
    linear-gradient(90deg, rgba(0,200,255,0.03) 1px, transparent 1px);
  background-size: 48px 48px;
  mask-image: radial-gradient(ellipse 80% 80% at 50% 40%, black 30%, transparent 80%);
}

/* Radial glow center */
.center-glow {
  position: fixed;
  top: -20%;
  left: 50%;
  transform: translateX(-50%);
  width: 900px;
  height: 600px;
  background: radial-gradient(ellipse at 50% 30%, rgba(0,100,180,0.18) 0%, transparent 70%);
  pointer-events: none;
  z-index: 0;
}

.dash-content {
  position: relative;
  z-index: 1;
  padding: 0 24px 40px;
  max-width: 1600px;
  margin: 0 auto;
}

/* HEADER */
.header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 20px 0 20px;
  border-bottom: 1px solid var(--border);
  gap: 16px;
  flex-wrap: wrap;
  position: relative;
}

.header::after {
  content: '';
  position: absolute;
  bottom: -1px;
  left: 0;
  right: 0;
  height: 1px;
  background: linear-gradient(90deg, transparent, var(--cyan), transparent);
  opacity: 0.4;
}

.brand {
  display: flex;
  align-items: center;
  gap: 16px;
}

.brand-icon {
  position: relative;
  width: 46px;
  height: 46px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, rgba(0,200,255,0.15), rgba(0,200,255,0.05));
  border: 1px solid var(--border-bright);
  border-radius: 12px;
}

.brand-icon::before {
  content: '';
  position: absolute;
  inset: -4px;
  border-radius: 16px;
  background: radial-gradient(circle, rgba(0,200,255,0.15), transparent 70%);
  filter: blur(6px);
}

.brand-name {
  font-size: 20px;
  font-weight: 700;
  letter-spacing: 0.12em;
  color: #fff;
}

.brand-name span {
  color: var(--cyan);
}

.brand-sub {
  font-family: var(--font-mono);
  font-size: 10px;
  color: var(--text-secondary);
  letter-spacing: 0.15em;
  margin-top: 2px;
}

/* Live pill */
.live-pill {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 8px 14px;
  border-radius: 8px;
  background: rgba(0,200,255,0.06);
  border: 1px solid rgba(0,200,255,0.2);
  font-family: var(--font-mono);
  font-size: 10px;
  font-weight: 700;
  color: var(--cyan);
  letter-spacing: 0.08em;
}

.live-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--cyan);
  box-shadow: 0 0 0 3px rgba(0,200,255,0.2);
  animation: livePulse 2s ease-in-out infinite;
}

@keyframes livePulse {
  0%, 100% { box-shadow: 0 0 0 3px rgba(0,200,255,0.2); }
  50% { box-shadow: 0 0 0 6px rgba(0,200,255,0.05); }
}

/* PANELS */
.panel {
  background: linear-gradient(135deg, var(--bg2) 0%, var(--bg1) 100%);
  border: 1px solid var(--border);
  border-radius: 14px;
  padding: 24px;
  position: relative;
  overflow: hidden;
}

.panel-header {
  display: flex;
  align-items: center;
  gap: 10px;
  border-bottom: 1px solid var(--border);
  padding-bottom: 14px;
  margin-bottom: 16px;
}

.panel-title {
  font-family: var(--font-mono);
  font-size: 14px;
  font-weight: 700;
  color: var(--text-primary);
  letter-spacing: 0.08em;
}

/* GRID SPLIT */
.grid-split {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 24px;
  margin-top: 24px;
}

@media (max-width: 1024px) {
  .grid-split {
    grid-template-columns: 1fr;
  }
}

.sub-grid-two {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
}

.sub-grid-three {
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 16px;
}

@media (max-width: 768px) {
  .sub-grid-two, .sub-grid-three {
    grid-template-columns: 1fr;
  }
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.label {
  font-family: var(--font-mono);
  font-size: 10px;
  font-weight: 500;
  color: var(--text-secondary);
  letter-spacing: 0.1em;
  text-transform: uppercase;
}

/* Strict box layout and height alignments for standard inputs */
.input, .select {
  width: 100%;
  height: 44px;
  background: rgba(255, 255, 255, 0.02);
  border: 1px solid var(--border);
  border-radius: 8px;
  padding: 0 12px;
  color: var(--text-primary);
  font-family: var(--font-mono);
  font-size: 12px;
  outline: none;
  transition: all 0.2s ease;
}

.select {
  padding: 0 32px 0 12px;
  appearance: none;
  -webkit-appearance: none;
  -moz-appearance: none;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%2300c8ff' stroke-width='2.5' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 14px center;
}

.input:focus, .select:focus {
  border-color: var(--border-bright);
  background: rgba(0, 200, 255, 0.02);
}

/* BUTTONS */
.btn {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 10px 16px;
  border-radius: 8px;
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 600;
  cursor: pointer;
  letter-spacing: 0.05em;
  transition: all 0.2s;
  border: 1px solid;
}

.btn-primary {
  background: var(--cyan-glow);
  border-color: rgba(0,200,255,0.35);
  color: var(--cyan);
}

.btn-primary:hover {
  background: rgba(0,200,255,0.22);
  border-color: rgba(0,200,255,0.6);
  color: #fff;
}

.btn-secondary {
  background: rgba(255,255,255,0.02);
  border-color: var(--border);
  color: var(--text-secondary);
}

.btn-secondary:hover {
  background: rgba(0,200,255,0.08);
  border-color: rgba(0,200,255,0.35);
  color: var(--cyan);
}

.btn-save {
  background: var(--green-glow);
  border-color: rgba(0,229,160,0.35);
  color: var(--green);
}

.btn-save:hover {
  background: rgba(0,229,160,0.22);
  border-color: rgba(0,229,160,0.6);
  color: #fff;
}

/* TABLES */
.table {
  width: 100%;
  border-collapse: collapse;
  text-align: left;
  font-size: 13px;
}

.th {
  padding: 16px 20px;
  background-color: rgba(15, 23, 34, 0.6);
  border-bottom: 2px solid var(--border);
  color: var(--text-secondary);
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: bold;
  text-transform: uppercase;
  letter-spacing: 0.08em;
}

.td {
  padding: 16px 20px;
  border-bottom: 1px solid var(--border);
  color: var(--text-primary);
}

.table-row {
  transition: background-color 0.2s;
}

.table-row:hover {
  background-color: rgba(0, 200, 255, 0.02);
}

.badge {
  font-family: var(--font-mono);
  font-size: 9px;
  font-weight: 700;
  padding: 3px 8px;
  border-radius: 5px;
  letter-spacing: 0.05em;
  border: 1px solid;
}

.badge.connected {
  background: var(--green-glow);
  color: var(--green);
  border-color: rgba(0,229,160,0.3);
}

.badge.disconnected {
  background: var(--rose-glow);
  color: var(--rose);
  border-color: rgba(255,59,110,0.3);
}

.alert-block {
  padding: 14px 16px;
  border-radius: 8px;
  background: var(--rose-glow);
  border: 1px solid rgba(255,59,110,0.3);
  color: #ff7a9a;
  font-size: 12px;
  display: flex;
  align-items: center;
  gap: 10px;
}

.footer {
  text-align: center;
  font-family: var(--font-mono);
  font-size: 9px;
  color: var(--text-dim);
  letter-spacing: 0.15em;
  padding: 24px 0 8px;
  border-top: 1px solid var(--border);
}
`;

function injectCSS() {
  if (!document.getElementById('connect-db-css')) {
    const s = document.createElement('style');
    s.id = 'connect-db-css';
    s.textContent = CSS;
    document.head.appendChild(s);
  }
}

const ConnectDatabase = () => {
  // Styles Injection
  useEffect(() => { injectCSS(); }, []);

  // Screen-size trackers
  const [isLargeScreen, setIsLargeScreen] = useState(true);
  const [isMediumScreen, setIsMediumScreen] = useState(true);

  const [showPassword, setShowPassword] = useState(false);
  const [isConnecting, setIsConnecting] = useState(false);
  const [connectionStatus, setConnectionStatus] = useState(null);
  const [isDownloadingBat, setIsDownloadingBat] = useState(false);
  const [systemHealth, setSystemHealth] = useState({ db: 'checking...', status: 'loading' });
  const [toasts, setToasts] = useState([]);

  // Live health loop
  useEffect(() => {
    const checkHealth = async () => {
      try {
        const res = await systemAPI.getHealth();
        setSystemHealth(res.data);
      } catch (err) {
        setSystemHealth({ db: 'error', status: 'offline' });
      }
    };
    checkHealth();
    const interval = setInterval(checkHealth, 30000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const handleResize = () => {
      setIsLargeScreen(window.innerWidth >= 1024);
      setIsMediumScreen(window.innerWidth >= 768);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const [connections, setConnections] = useState([
    {
      id: 1,
      name: 'Production PostgreSQL',
      type: 'postgresql',
      host: 'prod-db.company.com',
      port: 5432,
      database: 'security_logs',
      status: 'connected',
      lastConnected: '2026-05-23 10:30:00',
    },
    {
      id: 2,
      name: 'Analytics MongoDB',
      type: 'mongodb',
      host: 'analytics.company.com',
      port: 27017,
      database: 'threat_intel',
      status: 'disconnected',
      lastConnected: '2026-05-22 15:45:00',
    },
  ]);

  const [newConnection, setNewConnection] = useState({
    name: '',
    type: 'postgresql',
    host: '',
    port: '',
    database: '',
    username: '',
    password: '',
    ssl: false,
  });

  const [previewTables, setPreviewTables] = useState([]);
  const [selectedTables, setSelectedTables] = useState(new Set());

  const mockTables = {
    postgresql: [
      { name: 'security_events', rows: 1250000, columns: ['id', 'timestamp', 'source_ip', 'event_type', 'severity'] },
      { name: 'user_activities', rows: 850000, columns: ['user_id', 'action', 'timestamp', 'resource'] },
      { name: 'network_logs', rows: 2100000, columns: ['src_ip', 'dst_ip', 'port', 'protocol', 'bytes'] },
      { name: 'alerts', rows: 45000, columns: ['alert_id', 'rule_id', 'severity', 'description', 'created_at'] },
    ],
    mongodb: [
      { name: 'threat_indicators', rows: 500000, columns: ['_id', 'ioc_type', 'value', 'confidence', 'created'] },
      { name: 'malware_samples', rows: 125000, columns: ['hash', 'family', 'detection_date', 'source'] },
      { name: 'vulnerability_scans', rows: 75000, columns: ['target', 'vulnerabilities', 'scan_date', 'severity'] },
    ],
    mysql: [
      { name: 'access_logs', rows: 950000, columns: ['id', 'user', 'timestamp', 'action', 'result'] },
      { name: 'system_metrics', rows: 3200000, columns: ['metric_name', 'value', 'timestamp', 'host'] },
    ],
  };

  const databaseTypes = [
    { value: 'postgresql', label: 'PostgreSQL' },
    { value: 'mysql', label: 'MySQL' },
    { value: 'mongodb', label: 'MongoDB' },
    { value: 'mssql', label: 'SQL Server' },
    { value: 'oracle', label: 'Oracle' },
  ];

  const handleTestConnection = async () => {
    if (!newConnection.host || !newConnection.database) {
      showToast('Validation Block', 'Host address and Database Name parameters are required.', 'error');
      return;
    }

    setIsConnecting(true);
    setConnectionStatus(null);

    // Simulate connection socket test
    setTimeout(() => {
      const success = Math.random() > 0.3; // Heuristic simulation
      
      if (success) {
        setConnectionStatus('success');
        setPreviewTables(mockTables[newConnection.type] || mockTables.postgresql);
        showToast('CONNECTION_ESTABLISHED', 'Handshake completed successfully with remote datastore segment.', 'success');
      } else {
        setConnectionStatus('error');
        showToast('HANDSHAKE_TIMEOUT', 'Remote database connection parameters failed to resolve. Check boundaries.', 'error');
      }
      setIsConnecting(false);
    }, 2000);
  };

  const handleSaveConnection = () => {
    if (connectionStatus !== 'success') {
      showToast('Action Blocked', 'Please execute a successful socket connection test before saving.', 'error');
      return;
    }

    const connection = {
      id: Date.now(),
      ...newConnection,
      status: 'connected',
      lastConnected: new Date().toLocaleString(),
    };

    setConnections([...connections, connection]);
    setNewConnection({
      name: '',
      type: 'postgresql',
      host: '',
      port: '',
      database: '',
      username: '',
      password: '',
      ssl: false,
    });
    setConnectionStatus(null);
    setPreviewTables([]);
    setSelectedTables(new Set());

    showToast('CONNECTION_REGISTERED', 'Custom database configuration active inside security parser.', 'success');
  };

  const handleTableSelection = (tableName) => {
    const newSelected = new Set(selectedTables);
    if (newSelected.has(tableName)) {
      newSelected.delete(tableName);
    } else {
      newSelected.add(tableName);
    }
    setSelectedTables(newSelected);
  };

  const showToast = (title, description, status = 'success') => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, title, description, status }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 4500);
  };

  const downloadIngestionBat = async () => {
    setIsDownloadingBat(true);
    try {
      const res = await companyAPI.downloadIngestionBat();
      const blob = new Blob([res.data], { type: 'application/octet-stream' });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'autosecoops-ingestion.bat';
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.URL.revokeObjectURL(url);
      showToast('DOWNLOAD_COMPLETE', 'Ingestion agent script downloaded. Deploy locally to stream logs.', 'success');
    } catch (err) {
      showToast('DOWNLOAD_FAILED', 'Failed to retrieve deployment batch execution file.', 'error');
    } finally {
      setIsDownloadingBat(false);
    }
  };

  const toastStyle = (status) => ({
    background: status === 'success' ? 'rgba(0,60,40,0.95)' : 'rgba(10,20,40,0.95)',
    border: `1px solid ${status === 'success' ? 'rgba(0,229,160,0.3)' : 'rgba(0,200,255,0.25)'}`,
  });

  return (
    <div className="dash-root">
      <div className="grid-bg" />
      <div className="center-glow" />

      {/* Toasts overlay */}
      <div className="toast-container">
        {toasts.map(t => (
          <div key={t.id} className="toast" style={toastStyle(t.status)}>
            <ShieldIcon size={16} style={{ color: t.status === 'success' ? 'var(--green)' : 'var(--cyan)', marginTop: 2, flexShrink: 0 }} />
            <div>
              <div className="toast-title">{t.title}</div>
              <div className="toast-msg">{t.description}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="dash-content">
        
        {/* Header - Aligns exactly with Dashboard.jsx, Alerts.jsx and Reports.jsx */}
        <header className="header">
          <div className="brand">
            <div className="brand-icon">
              <StorageIcon size={22} style={{ color: 'var(--cyan)' }} />
            </div>
            <div>
              <div className="brand-name">AUTO<span>SEC</span>OPS</div>
              <div className="brand-sub">SOAR / SIEM SECURITY PLATFORM &nbsp;·&nbsp; DATABASE CORRIDORS</div>
            </div>
          </div>
          <div className="header-actions">
            <button
              onClick={downloadIngestionBat}
              disabled={isDownloadingBat}
              className="btn btn-primary"
            >
              <DownloadIcon size={14} style={{ color: 'inherit' }} />
              <span>{isDownloadingBat ? 'DOWNLOADING...' : 'DOWNLOAD INGESTION AGENT .BAT'}</span>
            </button>
          </div>
        </header>

        {/* Primary Connectivity Health Grid */}
        <div className="panel" style={{ marginTop: '24px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border)', paddingBottom: '16px', flexWrap: 'wrap', gap: '12px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <StorageIcon size={18} />
              <h2 className="panel-title">MAIN SYSTEM CONNECTIVITY</h2>
            </div>
            <button
              onClick={async () => {
                setSystemHealth({ ...systemHealth, db: 'checking...' });
                try {
                  const res = await systemAPI.getHealth();
                  setSystemHealth(res.data);
                } catch (e) {
                  setSystemHealth({ db: 'error' });
                }
              }}
              className="btn btn-secondary"
            >
              <RefreshIcon size={12} style={{ color: 'inherit' }} />
              <span>REFRESH_STATUS</span>
            </button>
          </div>

          <div style={{ overflowX: 'auto', border: '1px solid var(--border)', borderRadius: '8px', marginTop: '16px' }}>
            <table className="table">
              <thead>
                <tr>
                  <th className="th">Component</th>
                  <th className="th">Connection String</th>
                  <th className="th">Status</th>
                </tr>
              </thead>
              <tbody>
                <tr className="table-row">
                  <td className="td" style={{ fontWeight: 'bold' }}>Core MongoDB (SIEM Store)</td>
                  <td className="td" style={{ fontFamily: 'var(--font-mono)', color: 'var(--cyan)' }}>mongodb://localhost:27017/siem_dashboard</td>
                  <td className="td">
                    <span className={`badge ${systemHealth.db === 'connected' ? 'connected' : 'disconnected'}`}>
                      {systemHealth.db.toUpperCase()}
                    </span>
                  </td>
                </tr>
                {connections.map((conn) => (
                  <tr key={conn.id} className="table-row">
                    <td className="td" style={{ fontWeight: 'bold' }}>{conn.name}</td>
                    <td className="td" style={{ fontFamily: 'var(--font-mono)', color: 'var(--text-secondary)' }}>
                      {conn.type}://{conn.host}:{conn.port}/{conn.database}
                    </td>
                    <td className="td">
                      <span className={`badge ${conn.status === 'connected' ? 'connected' : 'disconnected'}`}>
                        {conn.status.toUpperCase()}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {systemHealth.db !== 'connected' && (
            <div className="alert-block" style={{ marginTop: '16px' }}>
              <WarningIcon size={16} style={{ color: 'inherit' }} />
              <span>Database is unreachable. Please ensure MongoDB Server is running on your machine on port 27017.</span>
            </div>
          )}
        </div>

        {/* Add New Connection Form & Table Preview Split */}
        <div className="grid-split">
          
          {/* NEW CONNECTION SETTINGS */}
          <div className="panel">
            <div className="panel-header">
              <AddIcon size={18} style={{ color: 'var(--cyan)' }} />
              <h2 className="panel-title">ADD NEW REMOTE CONNECTION</h2>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <div className="sub-grid-two">
                <div className="form-group">
                  <span className="label">Connection Name</span>
                  <input
                    type="text"
                    placeholder="My Database Segment"
                    value={newConnection.name}
                    onChange={(e) => setNewConnection({ ...newConnection, name: e.target.value })}
                    className="input"
                  />
                </div>

                <div className="form-group">
                  <span className="label">Database Type</span>
                  <select
                    value={newConnection.type}
                    onChange={(e) => setNewConnection({ ...newConnection, type: e.target.value })}
                    className="select"
                  >
                    {databaseTypes.map(type => (
                      <option key={type.value} value={type.value} style={{ backgroundColor: '#090d16', color: '#ffffff' }}>
                        {type.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="sub-grid-three">
                <div className="form-group">
                  <span className="label">Host Address</span>
                  <input
                    type="text"
                    placeholder="prod-db.company.com"
                    value={newConnection.host}
                    onChange={(e) => setNewConnection({ ...newConnection, host: e.target.value })}
                    className="input"
                  />
                </div>

                <div className="form-group">
                  <span className="label">Port</span>
                  <input
                    type="text"
                    placeholder="5432"
                    value={newConnection.port}
                    onChange={(e) => setNewConnection({ ...newConnection, port: e.target.value })}
                    className="input"
                  />
                </div>
              </div>

              <div className="sub-grid-two">
                <div className="form-group">
                  <span className="label">Database Name</span>
                  <input
                    type="text"
                    placeholder="security_db"
                    value={newConnection.database}
                    onChange={(e) => setNewConnection({ ...newConnection, database: e.target.value })}
                    className="input"
                  />
                </div>

                <div className="form-group">
                  <span className="label">Username</span>
                  <input
                    type="text"
                    placeholder="siem_analyst"
                    value={newConnection.username}
                    onChange={(e) => setNewConnection({ ...newConnection, username: e.target.value })}
                    className="input"
                  />
                </div>
              </div>

              <div className="sub-grid-three">
                <div className="form-group">
                  <span className="label">Security Passkey</span>
                  <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
                    <input
                      type={showPassword ? 'text' : 'password'}
                      placeholder="••••••••"
                      value={newConnection.password}
                      onChange={(e) => setNewConnection({ ...newConnection, password: e.target.value })}
                      className="input"
                      style={{ paddingRight: '40px' }}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      style={{ position: 'absolute', right: '12px', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-secondary)' }}
                    >
                      {showPassword ? <EyeOffIcon size={16} style={{ color: 'inherit' }} /> : <EyeIcon size={16} style={{ color: 'inherit' }} />}
                    </button>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginTop: '20px' }}>
                  <input
                    type="checkbox"
                    id="enableSSL"
                    checked={newConnection.ssl}
                    onChange={(e) => setNewConnection({ ...newConnection, ssl: e.target.checked })}
                    style={{ width: '18px', height: '18px', cursor: 'pointer', accentColor: 'var(--cyan)' }}
                  />
                  <label htmlFor="enableSSL" className="label" style={{ cursor: 'pointer', marginTop: '2px' }}>Enable SSL</label>
                </div>
              </div>

              {connectionStatus && (
                <div className={connectionStatus === 'success' ? 'alert-block' : 'alert-block'} style={{
                  backgroundColor: connectionStatus === 'success' ? 'var(--green-glow)' : 'var(--rose-glow)',
                  borderColor: connectionStatus === 'success' ? 'var(--green)' : 'var(--rose)',
                  color: connectionStatus === 'success' ? 'var(--green)' : '#ff7a9a',
                }}>
                  {connectionStatus === 'success' ? <CheckIcon size={16} style={{ color: 'inherit' }} /> : <CloseIcon size={16} style={{ color: 'inherit' }} />}
                  <span>
                    {connectionStatus === 'success' 
                      ? 'Connection successful! You can now select tables to import.'
                      : 'Connection failed. Please check your credentials and try again.'
                    }
                  </span>
                </div>
              )}

              <div style={{ display: 'flex', gap: '14px', marginTop: '8px' }}>
                <button
                  onClick={handleTestConnection}
                  disabled={isConnecting}
                  className="btn btn-primary"
                  style={{ flex: 1, justifyContent: 'center' }}
                >
                  <span>{isConnecting ? 'TESTING SOCKET...' : 'TEST CONNECTION'}</span>
                </button>
                
                {connectionStatus === 'success' && (
                  <button
                    onClick={handleSaveConnection}
                    className="btn btn-save"
                    style={{ flex: 1, justifyContent: 'center' }}
                  >
                    <span>SAVE CONNECTION</span>
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* REMOTE SCHEMA TABLE MATRIX */}
          <div className="panel">
            <div className="panel-header">
              <StorageIcon size={18} style={{ color: 'var(--cyan)' }} />
              <h2 className="panel-title">AVAILABLE TELEMETRY TABLES</h2>
            </div>

            {previewTables.length > 0 ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <span style={{ fontSize: '12px', fontStyle: 'italic', color: 'var(--text-secondary)' }}>
                  Select target schemas to route data streams:
                </span>
                <div style={{ overflowX: 'auto', border: '1px solid var(--border)', borderRadius: '8px' }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th className="th">Select</th>
                        <th className="th">Table Name</th>
                        <th className="th">Rows</th>
                        <th className="th">Columns Schema</th>
                      </tr>
                    </thead>
                    <tbody>
                      {previewTables.map(table => (
                        <tr key={table.name} className="table-row">
                          <td className="td">
                            <input
                              type="checkbox"
                              checked={selectedTables.has(table.name)}
                              onChange={() => handleTableSelection(table.name)}
                              style={{ width: '18px', height: '18px', cursor: 'pointer', accentColor: 'var(--cyan)' }}
                            />
                          </td>
                          <td className="td" style={{ fontWeight: 'bold' }}>{table.name}</td>
                          <td className="td" style={{ fontFamily: 'var(--font-mono)', color: 'var(--text-secondary)' }}>{table.rows.toLocaleString()}</td>
                          <td className="td" style={{ fontFamily: 'var(--font-mono)', color: 'var(--text-dim)', fontSize: '11px', maxWidth: '200px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                            {table.columns.join(', ')}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                
                {selectedTables.size > 0 && (
                  <div style={{ fontSize: '12px', fontWeight: 'bold', color: 'var(--cyan)', letterSpacing: '0.05em', fontFamily: 'var(--font-mono)' }}>
                    &gt;_ Flagged {selectedTables.size} table(s) for active monitoring import rules
                  </div>
                )}
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '300px', border: '2px dashed var(--border)', borderRadius: '8px', padding: '24px', backgroundColor: 'rgba(11, 19, 34, 0.2)', textAlign: 'center', gap: '12px' }}>
                <div style={{ display: 'flex', justifyContent: 'center' }}>
                  <StorageIcon size={38} style={{ color: 'var(--text-dim)' }} />
                </div>
                <h3 style={{ fontSize: '14px', fontWeight: 'bold', color: '#ffffff', margin: 0 }}>NO TABLE PREVIEW LOADED</h3>
                <p style={{ fontSize: '12px', color: 'var(--text-secondary)', margin: 0, maxWidth: '300px', marginInline: 'auto', lineHeight: '1.5', fontFamily: 'var(--font-mono)' }}>
                  Configure and successfully test your target database parameters on the left to inspect dynamic tables and stream maps.
                </p>
              </div>
            )}
          </div>

        </div>

        {/* Compliance footer block */}
        <footer className="footer" style={{ marginTop: '24px' }}>
          WARNING: THIS IS A HIGHLY RESTRICTED OPERATIONS PORTAL. SECURITY AUDIT RECORDING AND TRACKING LOGS ARE ACTIVELY STREAMED (FIPS-140-3 SECURITY COMPLIANT).
        </footer>

      </div>
    </div>
  );
};

export default ConnectDatabase;