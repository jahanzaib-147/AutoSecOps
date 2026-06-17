import React, { useState, useEffect } from 'react';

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
    strokeWidth="2.5" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    style={{ minWidth: size, minHeight: size, filter: glow ? 'drop-shadow(0 0 8px rgba(0, 200, 255, 0.8))' : 'none', ...style }}
    className={className}
  >
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
  </svg>
);

const NotificationsIcon = ({ className = "text-cyan-400", size = 22, style = {} }) => (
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
    <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
    <path d="M13.73 21a2 2 0 0 1-3.46 0" />
  </svg>
);

const LockIcon = ({ className = "text-cyan-400", size = 22, style = {} }) => (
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
    <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
  </svg>
);

const ApiIcon = ({ className = "text-cyan-400", size = 20, style = {} }) => (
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
    <rect x="4" y="4" width="16" height="16" rx="2" />
    <rect x="9" y="9" width="6" height="6" />
    <line x1="9" y1="1" x2="9" y2="4" />
    <line x1="15" y1="1" x2="15" y2="4" />
    <line x1="9" y1="20" x2="9" y2="23" />
    <line x1="15" y1="20" x2="15" y2="23" />
    <line x1="20" y1="9" x2="23" y2="9" />
    <line x1="20" y1="15" x2="23" y2="15" />
    <line x1="1" y1="9" x2="4" y2="9" />
    <line x1="1" y1="15" x2="4" y2="15" />
  </svg>
);

const SaveIcon = ({ className = "text-cyan-400", size = 20, style = {} }) => (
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
    <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z" />
    <polyline points="17 21 17 13 7 13 7 21" />
    <polyline points="7 3 7 8 15 8" />
  </svg>
);

// Custom self-contained toggle button mapped cleanly into active/inactive state classes
const Switch = ({ isChecked, onChange }) => (
  <button
    onClick={() => onChange(!isChecked)}
    className={`custom-switch ${isChecked ? 'active' : ''}`}
  >
    <div className="switch-thumb" />
  </button>
);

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
  display: flex;
  flex-direction: column;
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
  width: 100%;
  flex: 1;
  display: flex;
  flex-direction: column;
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
  margin-bottom: 24px;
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

/* CONFIGURATION CARDS */
.panel {
  background: linear-gradient(135deg, var(--bg2) 0%, var(--bg1) 100%);
  border: 1px solid var(--border);
  border-radius: 14px;
  padding: 24px;
  position: relative;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.panel-header {
  display: flex;
  align-items: center;
  gap: 12px;
  border-bottom: 1px solid var(--border);
  padding-bottom: 14px;
  margin-bottom: 4px;
}

.panel-title {
  font-family: var(--font-ui);
  font-size: 15px;
  font-weight: 700;
  color: var(--text-primary);
  letter-spacing: 0.05em;
}

.panel-sub {
  font-size: 11px;
  color: var(--text-secondary);
  font-family: var(--font-mono);
}

.settings-group {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.setting-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 20px;
  background: rgba(255, 255, 255, 0.01);
  border: 1px solid var(--border);
  border-radius: 8px;
  gap: 16px;
}

.setting-text {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.setting-label {
  font-size: 13.5px;
  font-weight: 600;
  color: #fff;
}

.setting-desc {
  font-size: 11.5px;
  color: var(--text-secondary);
  line-height: 1.4;
}

/* CUSTOM SWITCH TOGGLE */
.custom-switch {
  width: 50px;
  height: 26px;
  border-radius: 9999px;
  background-color: rgba(255, 255, 255, 0.05);
  border: 1px solid var(--border);
  position: relative;
  cursor: pointer;
  transition: background-color 0.2s, border-color 0.2s;
  padding: 0;
  outline: none;
  flex-shrink: 0;
}

.custom-switch.active {
  background-color: rgba(0, 200, 255, 0.15);
  border-color: var(--cyan);
}

.switch-thumb {
  width: 18px;
  height: 18px;
  border-radius: 50%;
  background-color: var(--text-primary);
  position: absolute;
  top: 3px;
  left: 3px;
  transition: left 0.2s, background-color 0.2s;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.4);
}

.custom-switch.active .switch-thumb {
  left: 27px;
  background-color: var(--cyan);
  box-shadow: 0 0 8px var(--cyan);
}

/* FORM FIELDS */
.grid-two {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
}

@media (max-width: 768px) {
  .grid-two {
    grid-template-columns: 1fr;
  }
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.label {
  font-family: var(--font-mono);
  font-size: 10px;
  font-weight: 500;
  color: var(--text-secondary);
  letter-spacing: 0.1em;
  text-transform: uppercase;
}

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

/* SYNC & ACTIONS */
.sync-banner {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 16px 20px;
  background: rgba(0, 200, 255, 0.06);
  border: 1px solid rgba(0, 200, 255, 0.2);
  border-radius: 8px;
  color: var(--cyan);
  font-family: var(--font-mono);
  font-size: 11px;
  line-height: 1.6;
}

.btn-save {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  height: 44px;
  padding: 0 24px;
  background: rgba(0, 200, 255, 0.12);
  border: 1px solid rgba(0, 200, 255, 0.35);
  border-radius: 8px;
  color: var(--cyan);
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 600;
  cursor: pointer;
  letter-spacing: 0.05em;
  transition: all 0.2s;
  align-self: flex-end;
  outline: none;
}

.btn-save:hover {
  background: rgba(0, 200, 255, 0.22);
  border-color: rgba(0, 200, 255, 0.6);
  color: #fff;
  box-shadow: 0 0 15px rgba(0, 200, 255, 0.15);
}

.btn-save:disabled {
  opacity: 0.5;
  cursor: not-allowed;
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

.footer {
  text-align: center;
  font-family: var(--font-mono);
  font-size: 9px;
  color: var(--text-dim);
  letter-spacing: 0.15em;
  padding: 24px 0 8px;
  border-top: 1px solid var(--border);
  margin-top: 24px;
}
`;

function injectCSS() {
  if (!document.getElementById('settings-css')) {
    const s = document.createElement('style');
    s.id = 'settings-css';
    s.textContent = CSS;
    document.head.appendChild(s);
  }
}

const Settings = () => {
  // Styles Injection
  useEffect(() => {
    document.title = "Preferences & Settings | AutoSecOops";
    injectCSS();
  }, []);

  // Screen-size trackers
  const [isLargeScreen, setIsLargeScreen] = useState(true);
  const [isMediumScreen, setIsMediumScreen] = useState(true);

  // Configuration States
  const [isSaving, setIsSaving] = useState(false);
  const [toasts, setToasts] = useState([]);
  const [settings, setSettings] = useState({
    notifications: {
      emailEnabled: true,
      criticalOnly: false,
      digestFrequency: 'daily'
    },
    security: {
      sessionTimeout: 30,
      mfaRequired: true
    },
    retention: {
      logDays: 90
    }
  });

  useEffect(() => {
    const handleResize = () => {
      setIsLargeScreen(window.innerWidth >= 1024);
      setIsMediumScreen(window.innerWidth >= 768);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleSettingChange = (section, key, value) => {
    setSettings(prev => ({
      ...prev,
      [section]: {
        ...prev[section],
        [key]: value
      }
    }));
  };

  const handleSave = () => {
    setIsSaving(true);
    showToast('PREPARING_COMMITTAL', 'Initiated database synchronization protocol...', 'info');

    setTimeout(() => {
      setIsSaving(false);
      showToast('SETTINGS_SAVED', 'Account preferences and security retention values saved successfully.', 'success');
    }, 1500);
  };

  const showToast = (title, description, status = 'success') => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, title, description, status }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 4500);
  };

  const toastStyle = (status) => ({
    background: status === 'success' ? 'rgba(0,60,40,0.95)' : 'rgba(10,20,40,0.95)',
    border: `1px solid ${status === 'success' ? 'rgba(0,229,160,0.3)' : 'rgba(0,200,255,0.25)'}`,
  });

  return (
    <div className="dash-root">
      <div className="grid-bg" />
      <div className="center-glow" />

      {/* Dynamic Toast Alerts Overlay */}
      <div className="toast-container">
        {toasts.map(toast => (
          <div key={toast.id} className="toast" style={toastStyle(toast.status)}>
            <ShieldIcon className="text-cyan-400" size={16} style={{ marginTop: 2, flexShrink: 0 }} />
            <div>
              <div className="toast-title">{toast.title}</div>
              <div className="toast-msg">{toast.description}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="dash-content">
        
        {/* Header - Aligns exactly with Dashboard.jsx, Alerts.jsx, and Reports.jsx */}
        <header className="header">
          <div className="brand">
            <div className="brand-icon">
              <ShieldIcon size={22} style={{ color: 'var(--cyan)' }} />
            </div>
            <div>
              <div className="brand-name">SYSTEM <span>PREFERENCES</span></div>
              <div className="brand-sub">AUTOSECOPS SIEM &nbsp;·&nbsp; GLOBAL ENVIRONMENT SETTINGS</div>
            </div>
          </div>
          <div className="header-actions">
            <div className="live-pill">
              <div className="live-dot" />
              SETTINGS TUNNEL OPERATIONAL
            </div>
          </div>
        </header>

        {/* Configurations Layout Grid Stack */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          
          {/* Notification Preferences Panel */}
          <div className="panel">
            <div className="panel-header">
              <NotificationsIcon size={20} style={{ color: 'var(--cyan)' }} />
              <div>
                <h2 className="panel-title">NOTIFICATIONS DISPATCH SYSTEM</h2>
                <p className="panel-sub">Manage email summaries and telemetry threshold limits</p>
              </div>
            </div>

            <div className="settings-group">
              <div className="setting-row">
                <div className="setting-text">
                  <h3 className="setting-label">Email Alerts Ingestion</h3>
                  <p className="setting-desc">Receive critical platform incident summaries directly inside mapped inbox</p>
                </div>
                <Switch 
                  isChecked={settings.notifications.emailEnabled} 
                  onChange={(val) => handleSettingChange('notifications', 'emailEnabled', val)} 
                />
              </div>

              <div className="setting-row">
                <div className="setting-text">
                  <h3 className="setting-label">Critical Level Constraints Only</h3>
                  <p className="setting-desc">Limit background SMTP notifications solely to critical security alerts and exfiltrations</p>
                </div>
                <Switch 
                  isChecked={settings.notifications.criticalOnly} 
                  onChange={(val) => handleSettingChange('notifications', 'criticalOnly', val)} 
                />
              </div>

              <div className="form-group">
                <span className="label">Audit Digest Log Frequency</span>
                <select
                  value={settings.notifications.digestFrequency}
                  onChange={(e) => handleSettingChange('notifications', 'digestFrequency', e.target.value)}
                  className="select"
                >
                  <option value="none" style={{ backgroundColor: '#090d16' }}>NONE (NO SUMMARIES)</option>
                  <option value="daily" style={{ backgroundColor: '#090d16' }}>DAILY COMPLIANCE DIGEST</option>
                  <option value="weekly" style={{ backgroundColor: '#090d16' }}>WEEKLY EXFILTRATION SUMMARY</option>
                </select>
              </div>
            </div>
          </div>

          {/* Security & Retention Settings Panel */}
          <div className="panel">
            <div className="panel-header">
              <LockIcon size={20} style={{ color: 'var(--cyan)' }} />
              <div>
                <h2 className="panel-title">SECURITY & LOG RETENTION POLICIES</h2>
                <p className="panel-sub">Configure authentication timers and physical database pruning intervals</p>
              </div>
            </div>

            <div className="settings-group">
              <div className="grid-two">
                <div className="form-group">
                  <span className="label">Console Session Timeout (minutes)</span>
                  <input
                    type="number"
                    value={settings.security.sessionTimeout}
                    onChange={(e) => handleSettingChange('security', 'sessionTimeout', parseInt(e.target.value) || 15)}
                    className="input"
                  />
                </div>

                <div className="form-group">
                  <span className="label">SIEM Database Retention (days)</span>
                  <input
                    type="number"
                    value={settings.retention.logDays}
                    onChange={(e) => handleSettingChange('retention', 'logDays', parseInt(e.target.value) || 90)}
                    className="input"
                  />
                </div>
              </div>

              <div className="setting-row">
                <div className="setting-text">
                  <h3 className="setting-label">Force Multi-Factor Authentication</h3>
                  <p className="setting-desc">Enforce compulsory token validation checkpoints for all Tier 1-3 analysts</p>
                </div>
                <Switch 
                  isChecked={settings.security.mfaRequired} 
                  onChange={(val) => handleSettingChange('security', 'mfaRequired', val)} 
                />
              </div>
            </div>
          </div>

          {/* Real-time sync alert banner */}
          <div className="sync-banner">
            <ApiIcon size={18} style={{ color: 'inherit' }} />
            <span>Real-time Sync: Modified parameters are dynamically compiled inside our central parser to control incoming network boundaries.</span>
          </div>

          {/* Commit Save Button */}
          <button
            onClick={handleSave}
            disabled={isSaving}
            className="btn-save"
          >
            <SaveIcon size={14} style={{ color: 'inherit' }} />
            <span>{isSaving ? 'PERSISTING...' : 'COMMIT_CONFIG_CHANGES'}</span>
          </button>

        </div>

        {/* Compliance footer block */}
        <footer className="footer">
          WARNING: THIS IS A HIGHLY RESTRICTED OPERATIONS PORTAL. SECURITY AUDIT RECORDING AND TRACKING LOGS ARE ACTIVELY STREAMED (FIPS-140-3 SECURITY COMPLIANT).
        </footer>

      </div>
    </div>
  );
};

export default Settings;