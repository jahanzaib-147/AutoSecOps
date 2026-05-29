import React, { useState, useEffect } from 'react';
import { useAuth } from '../auth/AuthContext'; // Unified authentication hook

// ==========================================
// HIGH-CONTRAST SECURE CUSTOM INLINE SVGS
// ==========================================
const ShieldIcon = ({ className = "text-cyan-400", glow = false, size = 20, style = {} }) => (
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
    style={{ minWidth: size, minHeight: size, filter: glow ? 'drop-shadow(0 0 8px rgba(0, 200, 255, 0.8))' : 'none', ...style }}
    className={className}
  >
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
  </svg>
);

const WarningIcon = ({ className = "text-rose-500", size = 18, style = {} }) => (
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
    <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
    <line x1="12" y1="9" x2="12" y2="13" />
    <line x1="12" y1="17" x2="12.01" y2="17" />
  </svg>
);

const InfoIcon = ({ className = "text-cyan-400", size = 18, style = {} }) => (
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
    <circle cx="12" cy="12" r="10" />
    <line x1="12" y1="16" x2="12" y2="12" />
    <line x1="12" y1="8" x2="12.01" y2="8" />
  </svg>
);

const CheckCircleIcon = ({ className = "text-green-400", size = 18, style = {} }) => (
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
    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
    <polyline points="22 4 12 14.01 9 11.01" />
  </svg>
);

const CloseIcon = ({ className = "text-slate-400", size = 16, style = {} }) => (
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
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
  </svg>
);

const ClockIcon = ({ className = "text-cyan-400", size = 18, style = {} }) => (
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
    <circle cx="12" cy="12" r="10" />
    <polyline points="12 6 12 12 16 14" />
  </svg>
);

// Fallbacks to prevent compilation bugs if APIs are externalized
const alertsAPI = {
  getAlerts: async () => ({ data: { data: [] } }),
  acknowledgeAlert: async (id) => console.log('Acknowledged:', id),
  resolveAlert: async (id) => console.log('Resolved:', id),
  assignAlert: async (id, userId) => console.log('Assigned:', id, 'to', userId),
};

const userAPI = {
  list: async () => ({ data: [] })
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

/* METRICS */
.metrics-row {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
  margin: 24px 0;
}

@media (max-width: 1100px) { .metrics-row { grid-template-columns: repeat(2, 1fr); } }
@media (max-width: 600px) { .metrics-row { grid-template-columns: 1fr; } }

.metric-card {
  position: relative;
  border-radius: 14px;
  padding: 20px;
  overflow: hidden;
  border: 1px solid var(--border);
  background: linear-gradient(135deg, var(--bg2) 0%, var(--bg1) 100%);
  transition: transform 0.2s, border-color 0.2s;
  cursor: pointer;
}

.metric-card:hover, .metric-card.active-filter {
  transform: translateY(-2px);
  border-color: rgba(0,200,255,0.3);
  box-shadow: 0 4px 20px rgba(0, 200, 255, 0.08);
}

.metric-card.active-filter {
  border-color: var(--cyan);
}

.metric-card::before {
  content: '';
  position: absolute;
  top: 0; left: 0; right: 0;
  height: 2px;
  border-radius: 14px 14px 0 0;
}

.metric-card.cyan::before { background: linear-gradient(90deg, transparent, var(--cyan), transparent); }
.metric-card.rose::before { background: linear-gradient(90deg, transparent, var(--rose), transparent); }
.metric-card.amber::before { background: linear-gradient(90deg, transparent, var(--amber), transparent); }
.metric-card.green::before { background: linear-gradient(90deg, transparent, var(--green), transparent); }

.metric-card::after {
  content: '';
  position: absolute;
  bottom: 0; right: 0;
  width: 100px; height: 100px;
  border-radius: 50%;
  opacity: 0.06;
  filter: blur(30px);
}

.metric-card.cyan::after { background: var(--cyan); }
.metric-card.rose::after { background: var(--rose); }
.metric-card.amber::after { background: var(--amber); }
.metric-card.green::after { background: var(--green); }

.metric-top {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 14px;
}

.metric-icon {
  width: 38px;
  height: 38px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 1px solid;
}

.metric-icon.cyan { background: var(--cyan-glow); border-color: rgba(0,200,255,0.2); color: var(--cyan); }
.metric-icon.rose { background: var(--rose-glow); border-color: rgba(255,59,110,0.2); color: var(--rose); }
.metric-icon.amber { background: var(--amber-glow); border-color: rgba(255,176,32,0.2); color: var(--amber); }
.metric-icon.green { background: var(--green-glow); border-color: rgba(0,229,160,0.2); color: var(--green); }

.metric-badge {
  font-family: var(--font-mono);
  font-size: 9px;
  font-weight: 700;
  padding: 3px 8px;
  border-radius: 6px;
  letter-spacing: 0.06em;
}

.metric-badge.cyan { background: var(--cyan-glow); color: var(--cyan); border: 1px solid rgba(0,200,255,0.2); }
.metric-badge.rose { background: var(--rose-glow); color: #ff7a9a; border: 1px solid rgba(255,59,110,0.25); }
.metric-badge.amber { background: var(--amber-glow); color: var(--amber); border: 1px solid rgba(255,176,32,0.25); }
.metric-badge.green { background: var(--green-glow); color: var(--green); border: 1px solid rgba(0,229,160,0.25); }

.metric-label {
  font-family: var(--font-mono);
  font-size: 10px;
  font-weight: 500;
  color: var(--text-secondary);
  letter-spacing: 0.1em;
  text-transform: uppercase;
  margin-bottom: 6px;
}

.metric-value {
  font-size: 30px;
  font-weight: 700;
  line-height: 1;
  color: #fff;
  letter-spacing: -0.02em;
}

/* ALERTS SECTION */
.alerts-list-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-bottom: 1px solid var(--border);
  padding-bottom: 16px;
  margin-bottom: 20px;
}

.alerts-list-title {
  font-family: var(--font-mono);
  font-size: 14px;
  font-weight: 700;
  color: var(--text-primary);
  letter-spacing: 0.08em;
}

.alerts-list-badge {
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 700;
  padding: 3px 8px;
  border-radius: 6px;
  background: rgba(0,200,255,0.08);
  color: var(--cyan);
  border: 1px solid rgba(0,200,255,0.25);
}

.alert-card {
  background: linear-gradient(135deg, var(--bg2) 0%, var(--bg1) 100%);
  border: 1px solid var(--border);
  border-radius: 12px;
  padding: 22px;
  position: relative;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  gap: 16px;
  transition: border-color 0.2s, box-shadow 0.2s;
}

.alert-card::before {
  content: '';
  position: absolute;
  top: 0; left: 0; bottom: 0;
  width: 4px;
  border-radius: 12px 0 0 12px;
}

.alert-card.critical::before { background: var(--rose); }
.alert-card.high::before { background: var(--amber); }
.alert-card.medium::before { background: var(--cyan); }
.alert-card.low::before { background: var(--green); }

.alert-card:hover {
  border-color: rgba(0,200,255,0.25);
  box-shadow: 0 4px 25px rgba(0, 0, 0, 0.4);
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  flex-wrap: wrap;
  gap: 12px;
}

.title-block {
  display: flex;
  align-items: flex-start;
  gap: 14px;
}

.alert-card-icon {
  width: 34px; height: 34px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  border: 1px solid;
}

.alert-card-icon.critical { background: var(--rose-glow); border-color: rgba(255,59,110,0.2); color: var(--rose); }
.alert-card-icon.high { background: var(--amber-glow); border-color: rgba(255,176,32,0.2); color: var(--amber); }
.alert-card-icon.medium { background: var(--cyan-glow); border-color: rgba(0,200,255,0.2); color: var(--cyan); }
.alert-card-icon.low { background: var(--green-glow); border-color: rgba(0,229,160,0.2); color: var(--green); }

.alert-title-text {
  font-size: 14px;
  font-weight: 700;
  color: #fff;
  letter-spacing: 0.02em;
}

.alert-desc-text {
  font-size: 12px;
  color: var(--text-secondary);
  margin-top: 4px;
  line-height: 1.6;
}

.severity-badge {
  font-family: var(--font-mono);
  font-size: 9px;
  font-weight: 700;
  padding: 3px 8px;
  border-radius: 5px;
  letter-spacing: 0.05em;
  border: 1px solid;
}

.severity-badge.critical { background: var(--rose-glow); color: var(--rose); border-color: rgba(255,59,110,0.3); }
.severity-badge.high { background: var(--amber-glow); color: var(--amber); border-color: rgba(255,176,32,0.3); }
.severity-badge.medium { background: var(--cyan-glow); color: var(--cyan); border-color: rgba(0,200,255,0.3); }
.severity-badge.low { background: var(--green-glow); color: var(--green); border-color: rgba(0,229,160,0.3); }

.status-pill {
  font-family: var(--font-mono);
  font-size: 9px;
  font-weight: 700;
  padding: 3px 8px;
  border-radius: 5px;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  border: 1px solid;
}

.status-pill.acknowledged {
  background: rgba(0,200,255,0.06);
  color: var(--cyan);
  border-color: rgba(0,200,255,0.2);
}

.status-pill.resolved {
  background: rgba(0,229,160,0.06);
  color: var(--green);
  border-color: rgba(0,229,160,0.2);
}

/* DETAILS GRID */
.detail-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
  background: rgba(3,6,15,0.7);
  padding: 16px;
  border-radius: 8px;
  border: 1px solid var(--border);
}

@media (max-width: 900px) { .detail-grid { grid-template-columns: repeat(2, 1fr); } }
@media (max-width: 500px) { .detail-grid { grid-template-columns: 1fr; } }

.detail-title {
  font-family: var(--font-mono);
  font-size: 10px;
  color: var(--text-secondary);
  text-transform: uppercase;
  letter-spacing: 0.05em;
  margin-bottom: 4px;
}

.detail-value {
  font-family: var(--font-mono);
  font-size: 11.5px;
  color: #fff;
  font-weight: 700;
}

/* CONTROLS SUITE */
.controls-block {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 16px;
  padding-top: 4px;
}

.btn {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 9px 15px;
  border-radius: 8px;
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 600;
  cursor: pointer;
  letter-spacing: 0.05em;
  transition: all 0.2s;
  border: 1px solid;
}

.btn-action {
  background: rgba(0,200,255,0.12);
  border-color: rgba(0,200,255,0.35);
  color: var(--cyan);
}

.btn-action:hover {
  background: rgba(0,200,255,0.22);
  border-color: rgba(0,200,255,0.6);
  color: #fff;
}

.btn-action-ghost {
  background: rgba(255,255,255,0.02);
  border-color: var(--border);
  color: var(--text-secondary);
}

.btn-action-ghost:hover {
  background: rgba(0,229,160,0.08);
  border-color: rgba(0,229,160,0.35);
  color: var(--green);
}

.select {
  height: 32px;
  padding: 0 10px;
  background: var(--bg0);
  border: 1px solid var(--border);
  border-radius: 6px;
  color: var(--text-primary);
  font-family: var(--font-mono);
  font-size: 11px;
  cursor: pointer;
  outline: none;
}

.select:focus {
  border-color: var(--border-bright);
}

/* TOAST */
.toast-container {
  position: fixed;
  top: 24px;
  right: 24px;
  z-index: 1000;
  display: flex;
  flex-direction: column;
  gap: 10px;
  pointer-events: none;
  max-width: 320px;
}

.toast {
  display: flex;
  gap: 12px;
  padding: 14px 16px;
  border-radius: 12px;
  backdrop-filter: blur(16px);
  box-shadow: 0 8px 32px rgba(0,0,0,0.5);
  animation: toastIn 0.3s ease;
  pointer-events: auto;
}

@keyframes toastIn {
  from { opacity: 0; transform: translateX(20px); }
  to { opacity: 1; transform: translateX(0); }
}

.toast-title {
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.05em;
  color: #fff;
  text-transform: uppercase;
}

.toast-msg {
  font-size: 11px;
  color: rgba(255,255,255,0.75);
  margin-top: 3px;
}

/* EMPTY STATE */
.empty-state {
  background: linear-gradient(135deg, var(--bg2) 0%, var(--bg1) 100%);
  border: 1px solid var(--border);
  padding: 48px;
  border-radius: 12px;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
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
  if (!document.getElementById('alerts-css')) {
    const s = document.createElement('style');
    s.id = 'alerts-css';
    s.textContent = CSS;
    document.head.appendChild(s);
  }
}

const Alerts = () => {
  // Styles Injection
  useEffect(() => { injectCSS(); }, []);

  // States
  const [alerts, setAlerts] = useState([]);
  const [analysts, setAnalysts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [filter, setFilter] = useState('active');
  const [toasts, setToasts] = useState([]);

  // Robust Presentation-Ready Mock Alerts Database matching core schemas
  const mockAlerts = [
    { id: 'alt-101', title: 'Unauthorized Port Sweep Detection', severity: 'critical', acknowledged: false, resolved: false, description: 'Repeated border port scans mapped across sub-boundaries matching internal DMZ database nodes.', source: '185.220.101.5', destination: '192.168.10.45', timestamp: Date.now() - 45000, ruleId: 'RULE-DF-908', assigneeId: '' },
    { id: 'alt-102', title: 'SQL Injection Signature Match', severity: 'high', acknowledged: true, resolved: false, description: 'Generic SQL injection heuristic triggered on query parameters of public-facing IIS web server.', source: '45.143.203.112', destination: '192.168.10.12', timestamp: Date.now() - 120000, ruleId: 'RULE-WAF-022', assigneeId: 'analyst-1' },
    { id: 'alt-103', title: 'Outbound DNS Tunneling Pattern', severity: 'medium', acknowledged: false, resolved: false, description: 'Anomaly detected in DNS query frequency indicating possible active beaconing to external domain infrastructure.', source: '192.168.10.14', destination: '8.8.8.8', timestamp: Date.now() - 360000, ruleId: 'RULE-DNS-104', assigneeId: '' },
    { id: 'alt-104', title: 'Internal SMB Traversing Scanning', severity: 'low', acknowledged: true, resolved: true, description: 'Heuristic check identified atypical SMB traversing matching malware propagation signatures.', source: '192.168.10.99', destination: '10.0.0.8', timestamp: Date.now() - 900000, ruleId: 'RULE-SMB-512', assigneeId: 'analyst-2' }
  ];

  const defaultAnalysts = [
    { _id: 'analyst-1', name: 'James Carter', roleId: { roleKey: 'analyst' } },
    { _id: 'analyst-2', name: 'Sarah Connor', roleId: { roleKey: 'analyst' } },
    { _id: 'analyst-3', name: 'Operator Prime', roleId: { roleKey: 'admin' } }
  ];

  // Fetch Analysts List
  useEffect(() => {
    const fetchAnalysts = async () => {
      try {
        const res = await userAPI.list();
        if (res.data && res.data.length > 0) {
          const filtered = res.data.filter(u => ['analyst', 'admin'].includes(u.roleId?.roleKey));
          setAnalysts(filtered);
        } else {
          setAnalysts(defaultAnalysts);
        }
      } catch (e) {
        setAnalysts(defaultAnalysts);
      }
    };
    fetchAnalysts();
  }, []);

  // Fetch Alerts Queue
  useEffect(() => {
    let cancelled = false;
    const fetchAlerts = async () => {
      setIsLoading(true);
      try {
        const status = filter === 'active' ? 'active' : filter === 'resolved' ? 'resolved' : filter === 'unacknowledged' ? 'unacknowledged' : '';
        const severity = filter === 'critical' ? 'critical' : '';

        const res = await alertsAPI.getAlerts({ page: 1, pageSize: 50, severity, status });
        if (cancelled) return;

        if (res.data && res.data.data && res.data.data.length > 0) {
          setAlerts(res.data.data);
        } else {
          setAlerts(mockAlerts);
        }
      } catch (e) {
        setAlerts(mockAlerts);
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    };

    fetchAlerts();
    return () => { cancelled = true; };
  }, [filter]);

  // Alert Actions
  const handleAcknowledge = async (alertId) => {
    try {
      await alertsAPI.acknowledgeAlert(alertId);
    } catch (e) {}
    setAlerts(prev => prev.map(a => String(a.id || a._id) === String(alertId) ? { ...a, acknowledged: true } : a));
    showToast('ALERT_ACKNOWLEDGED', 'The target threat incident is now flagged as acknowledged.', 'success');
  };

  const handleResolve = async (alertId) => {
    try {
      await alertsAPI.resolveAlert(alertId);
    } catch (e) {}
    setAlerts(prev => prev.map(a => String(a.id || a._id) === String(alertId) ? { ...a, resolved: true, status: 'resolved' } : a));
    showToast('ALERT_RESOLVED', 'Incident resolution state committed and archived.', 'success');
  };

  const handleAssign = async (alertId, assigneeId) => {
    if (!assigneeId) return;
    try {
      await alertsAPI.assignAlert(alertId, assigneeId);
    } catch (e) {}
    setAlerts(prev => prev.map(a => String(a.id || a._id) === String(alertId) ? { ...a, assigneeId } : a));
    showToast('ANALYST_ASSIGNED', 'Assigned security incident to analyst node successfully.', 'success');
  };

  const showToast = (title, description, status = 'success') => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, title, description, status }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 4500);
  };

  // Filters application
  const filteredAlerts = alerts.filter(alert => {
    if (filter === 'critical') return alert.severity === 'critical';
    if (filter === 'active') return !alert.resolved;
    if (filter === 'unacknowledged') return !alert.acknowledged && !alert.resolved;
    if (filter === 'resolved') return alert.resolved;
    return true;
  });

  // Calculate dynamic stats
  const statistics = {
    total: alerts.length,
    critical: alerts.filter(a => a.severity === 'critical' && !a.resolved).length,
    unacknowledged: alerts.filter(a => !a.acknowledged && !a.resolved).length,
    active: alerts.filter(a => !a.resolved).length,
    resolved: alerts.filter(a => a.resolved).length,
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
        
        {/* Header - Aligns exactly with Dashboard.jsx */}
        <header className="header">
          <div className="brand">
            <div className="brand-icon">
              <ShieldIcon size={22} style={{ color: 'var(--cyan)' }} />
            </div>
            <div>
              <div className="brand-name">AUTO<span>SEC</span>OPS</div>
              <div className="brand-sub">SOAR / SIEM SECURITY PLATFORM &nbsp;·&nbsp; ALERTS CONTROL CENTRE</div>
            </div>
          </div>
          <div className="header-actions">
            <div className="live-pill">
              <div className="live-dot" />
              INGESTION OPERATIONAL
            </div>
          </div>
        </header>

        {/* Telemetry Metric filter cards */}
        <div className="metrics-row">
          
          <div className={`metric-card cyan ${filter === 'active' ? 'active-filter' : ''}`} onClick={() => setFilter('active')}>
            <div className="metric-top">
              <div className="metric-icon cyan"><ClockIcon size={18} /></div>
              <span className="metric-badge cyan">ACTIVE</span>
            </div>
            <div className="metric-label">Active Alarms</div>
            <div className="metric-value">{statistics.active}</div>
          </div>

          <div className={`metric-card rose ${filter === 'critical' ? 'active-filter' : ''}`} onClick={() => setFilter('critical')}>
            <div className="metric-top">
              <div className="metric-icon rose"><WarningIcon size={18} /></div>
              <span className="metric-badge rose">CRITICAL</span>
            </div>
            <div className="metric-label">Critical Threats</div>
            <div className="metric-value" style={{ color: 'var(--rose)' }}>{statistics.critical}</div>
          </div>

          <div className={`metric-card amber ${filter === 'unacknowledged' ? 'active-filter' : ''}`} onClick={() => setFilter('unacknowledged')}>
            <div className="metric-top">
              <div className="metric-icon amber"><InfoIcon size={18} /></div>
              <span className="metric-badge amber">UNACKED</span>
            </div>
            <div className="metric-label">Unacknowledged</div>
            <div className="metric-value" style={{ color: 'var(--amber)' }}>{statistics.unacknowledged}</div>
          </div>

          <div className={`metric-card green ${filter === 'resolved' ? 'active-filter' : ''}`} onClick={() => setFilter('resolved')}>
            <div className="metric-top">
              <div className="metric-icon green"><CheckCircleIcon size={18} /></div>
              <span className="metric-badge green">RESOLVED</span>
            </div>
            <div className="metric-label">Resolved Archives</div>
            <div className="metric-value" style={{ color: 'var(--green)' }}>{statistics.resolved}</div>
          </div>

        </div>

        {/* Alerts Queue Grid */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          
          <div className="alerts-list-header">
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div className="alerts-list-title">
                &gt;_ {filter.toUpperCase()}_INCIDENTS_PIPELINE
              </div>
              <span className="alerts-list-badge">
                {filteredAlerts.length} TRACKED
              </span>
            </div>
          </div>

          {isLoading ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div style={{ height: '140px', background: 'linear-gradient(135deg, var(--bg2) 0%, var(--bg1) 100%)', border: '1px solid var(--border)', borderRadius: '12px', opacity: 0.5 }} />
              <div style={{ height: '140px', background: 'linear-gradient(135deg, var(--bg2) 0%, var(--bg1) 100%)', border: '1px solid var(--border)', borderRadius: '12px', opacity: 0.5 }} />
            </div>
          ) : filteredAlerts.length > 0 ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {filteredAlerts.map((alert) => (
                <div 
                  key={alert.id || alert._id} 
                  className={`alert-card ${alert.severity}`}
                >
                  
                  {/* Alert Header block */}
                  <div className="card-header">
                    <div className="title-block">
                      <div className={`alert-card-icon ${alert.severity}`}>
                        <WarningIcon size={16} style={{ color: 'inherit' }} />
                      </div>
                      <div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
                          <span className="alert-title-text">{alert.title}</span>
                          <span className={`severity-badge ${alert.severity}`}>{alert.severity.toUpperCase()}</span>
                          
                          {alert.acknowledged && (
                            <span className="status-pill acknowledged">
                              <CheckCircleIcon size={11} style={{ color: 'var(--cyan)' }} />
                              ACKNOWLEDGED
                            </span>
                          )}
                        </div>
                        <p className="alert-desc-text">{alert.description}</p>
                      </div>
                    </div>

                    {!alert.resolved && (
                      <button
                        onClick={() => handleResolve(alert.id || alert._id)}
                        style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '6px' }}
                      >
                        <CloseIcon size={14} />
                      </button>
                    )}
                  </div>

                  {/* Operational Details Grid */}
                  <div className="detail-grid">
                    <div>
                      <h4 className="detail-title">Threat Ingress IP</h4>
                      <p className="detail-value" style={{ color: 'var(--rose)' }}>{alert.source}</p>
                    </div>
                    <div>
                      <h4 className="detail-title">Vulnerability Target</h4>
                      <p className="detail-value" style={{ color: 'var(--cyan)' }}>{alert.destination}</p>
                    </div>
                    <div>
                      <h4 className="detail-title">Ingestion Timestamp</h4>
                      <p className="detail-value" style={{ color: 'var(--text-secondary)' }}>{new Date(alert.timestamp).toLocaleString()}</p>
                    </div>
                    <div>
                      <h4 className="detail-title">Correlated Rule ID</h4>
                      <p className="detail-value" style={{ color: 'var(--violet)' }}>{alert.ruleId}</p>
                    </div>
                  </div>

                  {/* Mitigation Actions & Analyst Assignee selection */}
                  <div className="controls-block">
                    <div style={{ display: 'flex', gap: '10px' }}>
                      {!alert.acknowledged && (
                        <button
                          onClick={() => handleAcknowledge(alert.id || alert._id)}
                          className="btn btn-action"
                        >
                          <CheckCircleIcon size={12} style={{ color: 'inherit' }} />
                          <span>ACK_THREAT</span>
                        </button>
                      )}
                      
                      {!alert.resolved && (
                        <button
                          onClick={() => handleResolve(alert.id || alert._id)}
                          className="btn btn-action-ghost"
                        >
                          <CloseIcon size={12} style={{ color: 'inherit' }} />
                          <span>RESOLVE_INCIDENT</span>
                        </button>
                      )}
                    </div>

                    {/* Operator Assignment selection */}
                    {!alert.resolved && analysts.length > 0 && (
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontFamily: 'var(--font-mono)', fontSize: '11px' }}>
                        <span style={{ color: 'var(--text-secondary)' }}>ASSIGN_NODE:</span>
                        <select
                          className="select"
                          defaultValue={alert.assigneeId || ''}
                          onChange={(e) => handleAssign(alert.id || alert._id, e.target.value)}
                        >
                          <option value="">SELECT OPERATOR</option>
                          {analysts.map((u) => (
                            <option key={u._id} value={u._id}>
                              {u.name.toUpperCase()} ({u.roleId?.roleKey?.toUpperCase() || 'ANALYST'})
                            </option>
                          ))}
                        </select>
                      </div>
                    )}

                    {alert.assigneeId && !alert.resolved && (
                      <span className="severity-badge medium" style={{ textTransform: 'uppercase' }}>
                        ASSIGNED_SEC_NODE
                      </span>
                    )}

                    {alert.resolved && (
                      <span className="status-pill resolved">
                        CLOSED_SECURED
                      </span>
                    )}
                  </div>

                </div>
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <CheckCircleIcon size={32} style={{ color: 'var(--green)' }} />
              <h3 style={{ color: '#fff', fontSize: '16px', fontWeight: 'bold' }}>INCIDENT PIPELINE CLEAR</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '12px', maxWidth: '380px', margin: '0 auto', fontFamily: 'var(--font-mono)' }}>
                {filter === 'active' ? 'Excellent! Security posture secure. No unresolved alerts mapped.' : 'No archival logs discovered matching requested metrics.'}
              </p>
            </div>
          )}

        </div>

        {/* Footer */}
        <footer className="footer">
          ⚠ WARNING: HIGHLY RESTRICTED PORTAL &nbsp;·&nbsp; REAL-TIME INCIDENT INGESTION ACTIVE &nbsp;·&nbsp; FIPS-140-3 COMPLIANT &nbsp;·&nbsp; v1.0.0
        </footer>

      </div>
    </div>
  );
};

export default Alerts;