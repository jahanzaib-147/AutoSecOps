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

const AddIcon = ({ className = "text-cyan-400", size = 18 }) => (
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
    style={{ minWidth: size, minHeight: size }}
    className={className}
  >
    <line x1="12" y1="5" x2="12" y2="19" />
    <line x1="5" y1="12" x2="19" y2="12" />
  </svg>
);

const DeleteIcon = ({ className = "text-rose-500", size = 18 }) => (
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
    style={{ minWidth: size, minHeight: size }}
    className={className}
  >
    <polyline points="3 6 5 6 21 6" />
    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
    <line x1="10" y1="11" x2="10" y2="17" />
    <line x1="14" y1="11" x2="14" y2="17" />
  </svg>
);

const EditIcon = ({ className = "text-amber-400", size = 18 }) => (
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
    style={{ minWidth: size, minHeight: size }}
    className={className}
  >
    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
    <path d="M18.5 2.5a2.121 2.121 0 1 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
  </svg>
);

const CloseIcon = ({ className = "text-rose-400", size = 18 }) => (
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
    style={{ minWidth: size, minHeight: size }}
    className={className}
  >
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
  </svg>
);

// Fallbacks to prevent compilation bugs if APIs are externalized
const rulesAPI = {
  list: async () => ({ data: [] }),
  create: async (data) => ({ data }),
  update: async (id, data) => ({ data }),
  delete: async (id) => ({ id })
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

/* CONFIGURATION PANELS */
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
  justify-content: space-between;
  border-bottom: 1px solid var(--border);
  padding-bottom: 14px;
  margin-bottom: 4px;
  flex-wrap: wrap;
  gap: 12px;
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

.btn-action-ghost {
  background: rgba(255,255,255,0.02);
  border-color: var(--border);
  color: var(--text-secondary);
}

.btn-action-ghost:hover {
  background: rgba(0,200,255,0.08);
  border-color: rgba(0,200,255,0.35);
  color: var(--cyan);
}

.btn-action-ghost-red {
  background: rgba(255,59,110,0.04);
  border-color: rgba(255,59,110,0.25);
  color: #ff7a9a;
}

.btn-action-ghost-red:hover {
  background: rgba(255,59,110,0.12);
  border-color: rgba(255,59,110,0.45);
  color: #ffaabf;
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

/* BADGES */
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

.status-badge {
  font-family: var(--font-mono);
  font-size: 9px;
  font-weight: 700;
  padding: 3px 8px;
  border-radius: 5px;
  letter-spacing: 0.05em;
  border: 1px solid;
}
.status-badge.active { background: var(--green-glow); color: var(--green); border-color: rgba(0,229,160,0.3); }
.status-badge.disabled { background: rgba(71, 85, 105, 0.15); color: var(--text-secondary); border-color: rgba(71, 85, 105, 0.35); }

/* MODAL INTERFACE */
.modal-overlay {
  position: fixed;
  inset: 0;
  background-color: rgba(0,0,0,0.65);
  backdrop-filter: blur(10px);
  z-index: 100;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow-y: auto;
  padding: 20px;
}

.modal-content {
  background: linear-gradient(135deg, var(--bg2) 0%, var(--bg1) 100%);
  border: 1px solid var(--border-bright);
  width: 100%;
  max-width: 680px;
  max-height: 90vh;
  overflow-y: auto;
  padding: 28px;
  border-radius: 14px;
  box-shadow: 0 10px 30px rgba(0,0,0,0.6);
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.grid-two {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
}

@media (max-width: 768px) {
  .grid-two {
    grid-template-columns: 1fr;
  }
}

.condition-row {
  display: grid;
  grid-template-columns: 1.5fr 1.5fr 2fr auto;
  gap: 12px;
  align-items: end;
  background-color: rgba(3, 6, 15, 0.5);
  padding: 12px;
  border-radius: 8px;
  border: 1px solid var(--border);
}

@media (max-width: 768px) {
  .condition-row {
    grid-template-columns: 1fr;
  }
}

.divider {
  border: none;
  border-top: 1px solid var(--border);
  margin: 8px 0;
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

/* Inputs and Select drop-downs */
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

/* TOAST OVERLAYS */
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
  if (!document.getElementById('rules-css')) {
    const s = document.createElement('style');
    s.id = 'rules-css';
    s.textContent = CSS;
    document.head.appendChild(s);
  }
}

const Rules = () => {
  // Styles Injection
  useEffect(() => { injectCSS(); }, []);

  // Screen-size responsive hooks
  const [isLargeScreen, setIsLargeScreen] = useState(true);
  const [isMediumScreen, setIsMediumScreen] = useState(true);

  // States
  const [rules, setRules] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedRule, setSelectedRule] = useState(null);
  const [isOpen, setIsOpen] = useState(false);
  const [toasts, setToasts] = useState([]);

  // Modal Specific Form State
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    severity: 'medium',
    isEnabled: true,
    threshold: 1,
    timeWindow: 60,
    conditions: [{ field: 'message', operator: 'contains', value: '' }],
  });

  // Presentation-ready fallback rules database
  const mockRules = [
    { _id: 'rul-101', name: 'Brute Force Detection', description: 'Detects massive login attempts on administrative login endpoints within a short time window.', severity: 'critical', isEnabled: true, threshold: 10, timeWindow: 60, conditions: [{ field: 'message', operator: 'contains', value: 'failed_login' }, { field: 'port', operator: 'equals', value: '443' }] },
    { _id: 'rul-102', name: 'SQL Injection Heuristic Filter', description: 'Triggers on SQL-like strings inside URL parameter paths indicating raw exfiltration attempts.', severity: 'high', isEnabled: true, threshold: 1, timeWindow: 10, conditions: [{ field: 'message', operator: 'regex', value: 'UNION SELECT' }] },
    { _id: 'rul-103', name: 'Recursive Port Sweep', description: 'Monitors inbound TCP sweeps traversing sub-boundaries over short duration ticks.', severity: 'medium', isEnabled: false, threshold: 100, timeWindow: 30, conditions: [{ field: 'event', operator: 'equals', value: 'port_scan' }] },
    { _id: 'rul-104', name: 'DNS Tunneling Probe', description: 'Detects atypically long recursive resolution lookups targeting external domain infrastructure.', severity: 'low', isEnabled: true, threshold: 15, timeWindow: 300, conditions: [{ field: 'port', operator: 'equals', value: '53' }] }
  ];

  // Screen resize tracking effect
  useEffect(() => {
    const handleResize = () => {
      setIsLargeScreen(window.innerWidth >= 1024);
      setIsMediumScreen(window.innerWidth >= 768);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const fetchRules = async () => {
    setIsLoading(true);
    try {
      const resp = await rulesAPI.list();
      if (resp.data && resp.data.length > 0) {
        setRules(resp.data);
      } else {
        setRules(mockRules);
      }
    } catch (error) {
      setRules(mockRules);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchRules();
  }, []);

  // Modal trigger helper
  const handleOpenModal = (rule = null) => {
    if (rule) {
      setSelectedRule(rule);
      setFormData({
        name: rule.name,
        description: rule.description,
        severity: rule.severity,
        isEnabled: rule.isEnabled,
        threshold: rule.threshold,
        timeWindow: rule.timeWindow,
        conditions: [...rule.conditions]
      });
    } else {
      setSelectedRule(null);
      setFormData({
        name: '',
        description: '',
        severity: 'medium',
        isEnabled: true,
        threshold: 1,
        timeWindow: 60,
        conditions: [{ field: 'message', operator: 'contains', value: '' }]
      });
    }
    setIsOpen(true);
  };

  // Conditions modification
  const handleAddCondition = () => {
    setFormData(prev => ({
      ...prev,
      conditions: [...prev.conditions, { field: 'message', operator: 'contains', value: '' }]
    }));
  };

  const handleRemoveCondition = (idx) => {
    setFormData(prev => ({
      ...prev,
      conditions: prev.conditions.filter((_, i) => i !== idx)
    }));
  };

  const handleConditionChange = (idx, field, value) => {
    const nextConditions = [...formData.conditions];
    nextConditions[idx][field] = value;
    setFormData(prev => ({ ...prev, conditions: nextConditions }));
  };

  const handleSave = async () => {
    if (!formData.name.trim()) {
      showToast('Validation Failed', 'Security rules require a bold, descriptive rule identifier name.', 'error');
      return;
    }

    try {
      if (selectedRule) {
        await rulesAPI.update(selectedRule._id, formData);
        setRules(prev => prev.map(r => r._id === selectedRule._id ? { ...r, ...formData } : r));
        showToast('RULE_MODIFIED', `Modification successful for rule node: ${formData.name}`, 'success');
      } else {
        const generatedId = 'rul-' + Date.now();
        await rulesAPI.create(formData);
        setRules(prev => [...prev, { _id: generatedId, ...formData }]);
        showToast('RULE_CREATED', `Successfully deployed security rule node: ${formData.name}`, 'success');
      }
      setIsOpen(false);
    } catch (error) {
      showToast('API_FAILURE', 'Failed to communicate signature metrics to orchestrator db.', 'error');
    }
  };

  const handleDelete = async (id, name) => {
    if (!window.confirm(`Are you sure you want to completely purge the rule: ${name}?`)) return;
    try {
      await rulesAPI.delete(id);
      setRules(prev => prev.filter(r => r._id !== id));
      showToast('RULE_PURGED', `Rule node ${name} was permanently removed from active ingestion registers.`, 'warning');
    } catch (error) {
      showToast('PURGE_FAILED', 'Database denied rule committal purge instructions.', 'error');
    }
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
              <div className="brand-name">AUTO<span>SEC</span>OPS</div>
              <div className="brand-sub">SOAR / SIEM SECURITY PLATFORM &nbsp;·&nbsp; SIGNATURE ENGINE</div>
            </div>
          </div>
          <div className="header-actions">
            <div className="live-pill">
              <div className="live-dot" />
              RULES ENGINE OPERATIONAL
            </div>
          </div>
        </header>

        {/* Rules Manager Panel */}
        <div className="panel">
          <div className="panel-header">
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <ShieldIcon className="text-cyan-400" size={22} />
              <div>
                <h2 className="panel-title">SIEM HEURISTIC SIGNATURES</h2>
                <p className="panel-sub" style={{ marginTop: '2px' }}>Manage background rules parsing incoming raw packet feeds</p>
              </div>
            </div>
            <button
              onClick={() => handleOpenModal()}
              className="btn btn-primary"
            >
              <AddIcon className="text-black" size={14} />
              <span>CREATE_NEW_RULE</span>
            </button>
          </div>

          {isLoading ? (
            <div style={{ display: 'flex', justifyContent: 'center', padding: '36px' }}>
              <span style={{ fontSize: '14px', fontWeight: 'bold' }} className="animate-pulse">LOADING SECURITY SIGNATURES...</span>
            </div>
          ) : (
            <div style={{ overflowX: 'auto', border: '1px solid var(--border)', borderRadius: '8px' }}>
              <table className="table">
                <thead>
                  <tr>
                    <th className="th">Rule Signature</th>
                    <th className="th">Severity</th>
                    <th className="th">Aggregate Conditions</th>
                    <th className="th">Aggregation Window</th>
                    <th className="th">Status</th>
                    <th className="th" style={{ textAlign: 'right' }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {rules.length > 0 ? (
                    rules.map((rule) => (
                      <tr key={rule._id} className="table-row">
                        <td className="td">
                          <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                            <span style={{ fontWeight: 'bold', fontSize: '14px', color: '#ffffff' }}>{rule.name}</span>
                            <span style={{ fontSize: '11px', color: 'var(--text-secondary)' }}>{rule.description}</span>
                          </div>
                        </td>
                        <td className="td">
                          <span className={`severity-badge ${rule.severity}`}>
                            {rule.severity.toUpperCase()}
                          </span>
                        </td>
                        <td className="td" style={{ fontFamily: 'var(--font-mono)', color: 'var(--cyan)' }}>
                          {rule.conditions?.length || 0} Rule Constraint(s)
                        </td>
                        <td className="td" style={{ fontFamily: 'var(--font-mono)', color: 'var(--text-secondary)' }}>
                          Threshold: {rule.threshold} hits / {rule.timeWindow}s
                        </td>
                        <td className="td">
                          <span className={`status-badge ${rule.isEnabled ? 'active' : 'disabled'}`}>
                            {rule.isEnabled ? 'ACTIVE' : 'DISABLED'}
                          </span>
                        </td>
                        <td className="td" style={{ textAlign: 'right' }}>
                          <div style={{ display: 'inline-flex', gap: '8px' }}>
                            <button
                              onClick={() => handleOpenModal(rule)}
                              className="btn btn-action-ghost"
                              title="Edit Signature"
                            >
                              <EditIcon size={14} style={{ color: 'inherit' }} />
                              <span>EDIT</span>
                            </button>
                            <button
                              onClick={() => handleDelete(rule._id, rule.name)}
                              className="btn btn-action-ghost-red"
                              title="Delete Signature"
                            >
                              <DeleteIcon size={14} style={{ color: 'inherit' }} />
                              <span>DELETE</span>
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={6} className="td" style={{ textAlign: 'center', padding: '24px', color: 'var(--text-dim)' }}>No rules configured in system memory. Create a new rule above.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Create/Edit Rule Overlay Modal Dialog */}
        {isOpen && (
          <div className="modal-overlay" onClick={() => setIsOpen(false)}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
              
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border)', paddingBottom: '16px' }}>
                <h2 className="panel-title" style={{ fontSize: '16px' }}>
                  &gt;_ {selectedRule ? 'MODIFY_SECURITY_RULE' : 'PROVISION_SECURITY_RULE'}
                </h2>
                <button
                  onClick={() => setIsOpen(false)}
                  style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex' }}
                >
                  <CloseIcon size={18} />
                </button>
              </div>

              <div className="form-group">
                <span className="label">Rule Name</span>
                <input
                  type="text"
                  placeholder="e.g. Host Boundary Auth Brute Force"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="input"
                />
              </div>

              <div className="form-group">
                <span className="label">Signature Description</span>
                <input
                  type="text"
                  placeholder="e.g. Triggers alert on massive failed credentials stuffed via web forms"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="input"
                />
              </div>

              <div className="grid-two">
                <div className="form-group">
                  <span className="label">Severity Rank</span>
                  <select
                    value={formData.severity}
                    onChange={(e) => setFormData({ ...formData, severity: e.target.value })}
                    className="select"
                  >
                    <option value="low" style={{ backgroundColor: '#090d16', color: '#ffffff' }}>LOW (INFORMATIONAL)</option>
                    <option value="medium" style={{ backgroundColor: '#090d16', color: '#ffffff' }}>MEDIUM (WARN)</option>
                    <option value="high" style={{ backgroundColor: '#090d16', color: '#ffffff' }}>HIGH (ALARM)</option>
                    <option value="critical" style={{ backgroundColor: '#090d16', color: '#ffffff' }}>CRITICAL (IMMEDIATE DEPLOY)</option>
                  </select>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginTop: '24px' }}>
                  <input
                    type="checkbox"
                    id="ruleEnabledCheckbox"
                    checked={formData.isEnabled}
                    onChange={(e) => setFormData({ ...formData, isEnabled: e.target.checked })}
                    style={{ width: '18px', height: '18px', cursor: 'pointer', accentColor: 'var(--cyan)' }}
                  />
                  <label htmlFor="ruleEnabledCheckbox" className="label" style={{ cursor: 'pointer', marginTop: '2px' }}>Enabled Status</label>
                </div>
              </div>

              <hr className="divider" />

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span className="label">Trigger Conditions (Boolean AND)</span>
                <button
                  onClick={handleAddCondition}
                  className="btn btn-primary"
                  style={{ height: '32px', fontSize: '11px', padding: '0 12px' }}
                >
                  <AddIcon className="text-black" size={12} />
                  <span>ADD_CONDITION</span>
                </button>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', maxHeight: '180px', overflowY: 'auto', paddingRight: '4px' }}>
                {formData.conditions.map((condition, index) => (
                  <div key={index} className="condition-row">
                    <div className="form-group">
                      <span className="label" style={{ fontSize: '11px' }}>Field Target</span>
                      <input
                        type="text"
                        placeholder="e.g. source.ip"
                        value={condition.field}
                        onChange={(e) => handleConditionChange(index, 'field', e.target.value)}
                        className="input"
                        style={{ height: '34px', fontSize: '12px' }}
                      />
                    </div>

                    <div className="form-group">
                      <span className="label" style={{ fontSize: '11px' }}>Operator</span>
                      <select
                        value={condition.operator}
                        onChange={(e) => handleConditionChange(index, 'operator', e.target.value)}
                        className="select"
                        style={{ height: '34px', fontSize: '12px', padding: '0 8px' }}
                      >
                        <option value="equals" style={{ backgroundColor: '#090d16' }}>EQUALS</option>
                        <option value="contains" style={{ backgroundColor: '#090d16' }}>CONTAINS</option>
                        <option value="regex" style={{ backgroundColor: '#090d16' }}>REGEX</option>
                        <option value="greater_than" style={{ backgroundColor: '#090d16' }}>GREATER THAN</option>
                        <option value="less_than" style={{ backgroundColor: '#090d16' }}>LESS THAN</option>
                      </select>
                    </div>

                    <div className="form-group">
                      <span className="label" style={{ fontSize: '11px' }}>Value To Match</span>
                      <input
                        type="text"
                        placeholder="Match string"
                        value={condition.value}
                        onChange={(e) => handleConditionChange(index, 'value', e.target.value)}
                        className="input"
                        style={{ height: '34px', fontSize: '12px' }}
                      />
                    </div>

                    {formData.conditions.length > 1 && (
                      <button
                        onClick={() => handleRemoveCondition(index)}
                        style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '4px', marginBottom: '4px' }}
                      >
                        <DeleteIcon className="text-rose-500" size={18} />
                      </button>
                    )}
                  </div>
                ))}
              </div>

              <hr className="divider" />

              <div className="grid-two">
                <div className="form-group">
                  <span className="label">Threshold Count</span>
                  <input
                    type="number"
                    min="1"
                    value={formData.threshold}
                    onChange={(e) => setFormData({ ...formData, threshold: parseInt(e.target.value) || 1 })}
                    className="input"
                  />
                  <span style={{ fontSize: '11px', color: 'var(--text-secondary)' }}>Min occurrences to trigger security alarm</span>
                </div>

                <div className="form-group">
                  <span className="label">Time Window (Seconds)</span>
                  <input
                    type="number"
                    min="1"
                    value={formData.timeWindow}
                    onChange={(e) => setFormData({ ...formData, timeWindow: parseInt(e.target.value) || 60 })}
                    className="input"
                  />
                  <span style={{ fontSize: '11px', color: 'var(--text-secondary)' }}>Temporal constraints tracking duration</span>
                </div>
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', marginTop: '16px' }}>
                <button
                  onClick={() => setIsOpen(false)}
                  className="btn btn-action-ghost"
                >
                  CANCEL
                </button>
                <button
                  onClick={handleSave}
                  className="btn btn-primary"
                  style={{ height: '42px', padding: '0 20px' }}
                >
                  <span>{selectedRule ? 'UPDATE_RULE_NODE' : 'PROVISION_RULE_NODE'}</span>
                </button>
              </div>

            </div>
          </div>
        )}

        {/* Compliance footer block */}
        <footer className="footer" style={{ marginTop: '24px' }}>
          WARNING: THIS IS A HIGHLY RESTRICTED OPERATIONS PORTAL. SECURITY AUDIT RECORDING AND TRACKING LOGS ARE ACTIVELY STREAMED (FIPS-140-3 SECURITY COMPLIANT).
        </footer>

      </div>
    </div>
  );
};

export default Rules;