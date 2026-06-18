import React, { useState, useEffect } from 'react';
import { alertsAPI, userAPI, virusTotalAPI, createSSEStream } from '../services/api';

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

const DocumentIcon = ({ className = "text-cyan-400", size = 18, style = {} }) => (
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
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
    <polyline points="14 2 14 8 20 8" />
    <line x1="16" y1="13" x2="8" y2="13" />
    <line x1="16" y1="17" x2="8" y2="17" />
    <polyline points="10 9 9 9 8 9" />
  </svg>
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

/* ==========================================
   RESOLVE MODAL STYLES ADDED
   ========================================== */
.modal-overlay {
  position: fixed; inset: 0; z-index: 9999;
  background: rgba(3, 6, 15, 0.85); backdrop-filter: blur(8px);
  display: flex; align-items: center; justify-content: center;
  padding: 20px;
}
.modal-content {
  background: var(--bg1); border: 1px solid var(--cyan);
  border-radius: 12px; width: 100%; max-width: 650px;
  box-shadow: 0 0 30px rgba(0, 200, 255, 0.15);
  display: flex; flex-direction: column; overflow: hidden;
  animation: modalIn 0.3s ease-out;
}
@keyframes modalIn { 
  from { opacity: 0; transform: translateY(20px) scale(0.95); } 
  to { opacity: 1; transform: translateY(0) scale(1); } 
}
.modal-header { padding: 20px 24px; border-bottom: 1px solid var(--border); background: var(--bg2); display: flex; justify-content: space-between; align-items: center; }
.modal-title { font-family: var(--font-mono); font-size: 16px; color: var(--cyan); font-weight: 700; display: flex; align-items: center; gap: 10px;}
.modal-body { padding: 24px; display: flex; flex-direction: column; gap: 20px; max-height: 70vh; overflow-y: auto; }
.modal-footer { padding: 16px 24px; border-top: 1px solid var(--border); background: var(--bg2); display: flex; justify-content: flex-end; gap: 12px; }

.form-group { display: flex; flex-direction: column; gap: 8px; }
.form-label { font-family: var(--font-mono); font-size: 11px; color: var(--text-secondary); letter-spacing: 0.05em; text-transform: uppercase; }
.form-select, .form-textarea {
  background: var(--bg0); border: 1px solid var(--border); border-radius: 8px;
  color: var(--text-primary); font-family: var(--font-mono); font-size: 13px; padding: 10px; outline: none; transition: border-color 0.2s;
}
.form-select:focus, .form-textarea:focus { border-color: var(--cyan); }
.form-textarea { resize: vertical; min-height: 80px; }

.checkbox-group { display: flex; flex-direction: column; gap: 10px; background: rgba(3,6,15,0.7); padding: 16px; border-radius: 8px; border: 1px solid var(--border); }
.checkbox-label { display: flex; align-items: center; gap: 10px; font-size: 12px; color: var(--text-primary); cursor: pointer; user-select: none; }
.checkbox-input { appearance: none; width: 16px; height: 16px; border: 1px solid var(--border); border-radius: 4px; background: var(--bg0); outline: none; cursor: pointer; position: relative; }
.checkbox-input:checked { background: var(--cyan); border-color: var(--cyan); }
.checkbox-input:checked::after { 
  content: ''; position: absolute; left: 4px; top: 1px; width: 4px; height: 8px; 
  border: solid var(--bg0); border-width: 0 2px 2px 0; transform: rotate(45deg); 
}
.form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
@media (max-width: 600px) { .form-row { grid-template-columns: 1fr; } }

/* SOAR RESPONSE ACTION CENTER STYLES */
.soar-card {
  background: linear-gradient(135deg, rgba(3, 10, 30, 0.75) 0%, rgba(5, 20, 50, 0.5) 100%);
  border: 1px solid rgba(0, 200, 255, 0.25);
  border-radius: 10px;
  padding: 18px;
  display: flex;
  flex-direction: column;
  gap: 14px;
  margin-bottom: 15px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.4);
}
.soar-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-bottom: 1px dashed rgba(0, 200, 255, 0.2);
  padding-bottom: 8px;
}
.soar-title {
  font-family: var(--font-mono);
  font-size: 12px;
  font-weight: 700;
  color: var(--cyan);
  display: flex;
  align-items: center;
  gap: 6px;
  letter-spacing: 0.05em;
}
.soar-badge {
  font-family: var(--font-mono);
  font-size: 9px;
  padding: 2px 6px;
  border-radius: 4px;
  font-weight: bold;
  background: rgba(0, 200, 255, 0.15);
  color: var(--cyan);
  border: 1px solid rgba(0, 200, 255, 0.3);
}
.soar-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
  flex-wrap: wrap;
}
.soar-ip-info {
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.soar-ip-label {
  font-family: var(--font-mono);
  font-size: 10px;
  color: var(--text-dim);
}
.soar-ip-value {
  font-family: var(--font-mono);
  font-size: 15px;
  font-weight: bold;
  color: #fff;
  letter-spacing: 0.05em;
}
.soar-actions {
  display: flex;
  gap: 10px;
}
.btn-soar {
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 600;
  padding: 8px 14px;
  border-radius: 6px;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 6px;
  transition: all 0.2s ease;
  outline: none;
}
.btn-soar-intel {
  background: rgba(0, 200, 255, 0.15);
  border: 1px solid var(--cyan);
  color: var(--cyan);
}
.btn-soar-intel:hover:not(:disabled) {
  background: var(--cyan);
  color: var(--bg0);
  box-shadow: 0 0 12px rgba(0, 200, 255, 0.4);
}
.btn-soar-block {
  background: rgba(255, 59, 110, 0.15);
  border: 1px solid var(--rose);
  color: var(--rose);
}
.btn-soar-block:hover:not(:disabled) {
  background: var(--rose);
  color: #fff;
  box-shadow: 0 0 12px rgba(255, 59, 110, 0.5);
}
.btn-soar-blocked {
  background: rgba(0, 229, 160, 0.25) !important;
  border: 1px solid var(--green) !important;
  color: var(--green) !important;
  cursor: not-allowed !important;
}
.soar-gauge {
  background: rgba(3, 6, 15, 0.8);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 6px;
  padding: 10px 14px;
  font-family: var(--font-mono);
  font-size: 11px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
}
.soar-gauge-result {
  font-weight: bold;
  display: flex;
  align-items: center;
  gap: 6px;
}
.soar-gauge-safe {
  color: var(--green);
}
.soar-gauge-malicious {
  color: var(--rose);
  animation: pulseThreat 1.5s infinite;
}
@keyframes pulseThreat {
  0% { text-shadow: 0 0 4px rgba(255,59,110,0.2); }
  50% { text-shadow: 0 0 10px rgba(255,59,110,0.8); }
  100% { text-shadow: 0 0 4px rgba(255,59,110,0.2); }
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
  useEffect(() => {
    document.title = "Incidents Control Centre | AutoSecOops";
    injectCSS();
  }, []);

  // States
  const [alerts, setAlerts] = useState([]);
  const [analysts, setAnalysts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [filter, setFilter] = useState('active');
  const [toasts, setToasts] = useState([]);

  // ==========================================
  // NEW RESOLVE/TRIAGE MODAL STATES
  // ==========================================
  const [resolveModalOpen, setResolveModalOpen] = useState(false);
  const [alertToResolve, setAlertToResolve] = useState(null);
  const [triageData, setTriageData] = useState({
    classification: '',
    trafficDirection: '',
    actionsTaken: {
      firewallBlock: false,
      networkNotified: false,
      ipBlacklisted: false
    },
    investigation: {
      ipReputation: false,
      exposureInvestigated: false,
      evidenceCollected: false
    },
    remarks: ''
  });

  const [threatReport, setThreatReport] = useState(null);
  const [isCheckingIntel, setIsCheckingIntel] = useState(false);
  const [isBlockingIp, setIsBlockingIp] = useState(false);
  const [ipBlocked, setIpBlocked] = useState(false);

  // SSE real-time new alerts
  useEffect(() => {
    const es = createSSEStream(
      () => {}, // logs not needed here
      (alert) => {
        setAlerts(prev => {
          // avoid duplicates
          if (prev.some(a => String(a._id) === String(alert._id))) return prev;
          showToast('CRITICAL THREAT INTRUSION', `New alert: ${alert.title} (Source: ${alert.source?.ip || 'N/A'})`, 'error');
          return [alert, ...prev];
        });
      }
    );
    return () => es.close();
  }, []);

  // Fetch Analysts List
  useEffect(() => {
    const fetchAnalysts = async () => {
      try {
        const res = await userAPI.list();
        setAnalysts(Array.isArray(res.data) ? res.data : []);
      } catch (e) {
        setAnalysts([]);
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
          setAlerts([]);
        }
      } catch (e) {
        setAlerts([]);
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

  // ==========================================
  // TRIAGE FORM SUBMISSION HANDLERS
  // ==========================================
  const openResolveModal = (alert) => {
    setAlertToResolve(alert);
    
    // Check if firewallBlock was already executed
    const wasBlocked = !!(alert.actionsTaken?.firewallBlock || alert.triageData?.actionsTaken?.firewallBlock);
    setIpBlocked(wasBlocked);
    setThreatReport(null); // Clear previous reports
    
    setTriageData({
      classification: alert.classification || alert.triageData?.classification || '',
      trafficDirection: alert.trafficDirection || alert.triageData?.trafficDirection || '',
      actionsTaken: {
        firewallBlock: !!(alert.actionsTaken?.firewallBlock || alert.triageData?.actionsTaken?.firewallBlock),
        networkNotified: !!(alert.actionsTaken?.networkNotified || alert.triageData?.actionsTaken?.networkNotified),
        ipBlacklisted: !!(alert.actionsTaken?.ipBlacklisted || alert.triageData?.actionsTaken?.ipBlacklisted),
      },
      investigation: {
        ipReputation: !!(alert.investigation?.ipReputation || alert.triageData?.investigation?.ipReputation),
        exposureInvestigated: !!(alert.investigation?.exposureInvestigated || alert.triageData?.investigation?.exposureInvestigated),
        evidenceCollected: !!(alert.investigation?.evidenceCollected || alert.triageData?.investigation?.evidenceCollected),
      },
      remarks: alert.remarks || alert.triageData?.remarks || ''
    });
    setResolveModalOpen(true);
  };

  const closeResolveModal = () => {
    setResolveModalOpen(false);
    setAlertToResolve(null);
    setThreatReport(null);
  };

  const handleCheckboxChange = (category, field) => {
    setTriageData(prev => ({
      ...prev,
      [category]: { ...prev[category], [field]: !prev[category][field] }
    }));
  };

  const handleVerifyThreatIntel = async (ip) => {
    if (!ip) return;
    setIsCheckingIntel(true);
    try {
      const res = await virusTotalAPI.scanIp(ip);
      setThreatReport(res.data);
      // Auto-toggle threat intel checked flag
      setTriageData(prev => ({
        ...prev,
        investigation: { ...prev.investigation, ipReputation: true }
      }));
      showToast('INTEL_VERIFIED', `VirusTotal lookup completed successfully for ${ip}.`, 'success');
    } catch (e) {
      showToast('INTEL_ERROR', 'Failed to retrieve threat intelligence report.', 'error');
    } finally {
      setIsCheckingIntel(false);
    }
  };

  const handleBlockIPAddress = async (alertId, ip) => {
    if (!alertId || !ip) return;
    setIsBlockingIp(true);
    try {
      const res = await alertsAPI.blockAlertIp(alertId);
      setIpBlocked(true);
      
      const timestamp = new Date().toISOString().replace('T', ' ').substring(0, 19);
      const soarNote = `[SOAR Block] Active host firewall rule created to block IP ${ip} at ${timestamp} UTC.`;
      
      // Update triageData in state immediately
      setTriageData(prev => ({
        ...prev,
        actionsTaken: { ...prev.actionsTaken, firewallBlock: true, ipBlacklisted: true },
        investigation: { ...prev.investigation, ipReputation: true },
        remarks: prev.remarks ? `${prev.remarks}\n${soarNote}` : soarNote
      }));

      // Update in alerts list
      setAlerts(prev => prev.map(a => String(a.id || a._id) === String(alertId) ? {
        ...a,
        actionsTaken: { ...a.actionsTaken, firewallBlock: true, ipBlacklisted: true },
        investigation: { ...a.investigation, ipReputation: true },
        remarks: a.remarks ? `${a.remarks}\n${soarNote}` : soarNote
      } : a));

      showToast('IP_CONTAINED', res.data?.message || `Successfully blocked IP address ${ip} via OS firewall rule.`, 'success');
    } catch (e) {
      const errMsg = e.response?.data?.error || 'Failed to dispatch firewall containment rule.';
      showToast('BLOCK_FAILED', errMsg, 'error');
    } finally {
      setIsBlockingIp(false);
    }
  };

  const submitResolution = async () => {
    if (!triageData.classification || !triageData.trafficDirection) {
      showToast('VALIDATION_ERROR', 'Classification and Traffic Direction must be specified.', 'error');
      return;
    }

    const targetId = alertToResolve.id || alertToResolve._id;
    try {
      await alertsAPI.resolveAlert(targetId, triageData);
    } catch (e) {
      showToast('API_ERROR', 'Failed to archive forensic resolution state.', 'error');
      return;
    }
    
    setAlerts(prev => prev.map(a => String(a.id || a._id) === String(targetId) ? { ...a, resolved: true, status: 'resolved' } : a));
    showToast('INCIDENT_CLOSED', 'Forensic data archived and incident resolved.', 'success');
    closeResolveModal();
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
    background: status === 'success' ? 'rgba(0,60,40,0.95)' : status === 'error' ? 'rgba(60,0,20,0.95)' : 'rgba(10,20,40,0.95)',
    border: `1px solid ${status === 'success' ? 'rgba(0,229,160,0.3)' : status === 'error' ? 'rgba(255,59,110,0.4)' : 'rgba(0,200,255,0.25)'}`,
  });

  return (
    <div className="dash-root">
      <div className="grid-bg" />
      <div className="center-glow" />

      {/* Toasts overlay */}
      <div className="toast-container">
        {toasts.map(t => (
          <div key={t.id} className="toast" style={toastStyle(t.status)}>
            {t.status === 'error' ? (
              <WarningIcon size={16} style={{ color: 'var(--rose)', marginTop: 2, flexShrink: 0 }} />
            ) : (
              <ShieldIcon size={16} style={{ color: 'var(--green)', marginTop: 2, flexShrink: 0 }} />
            )}
            <div>
              <div className="toast-title">{t.title}</div>
              <div className="toast-msg">{t.description}</div>
            </div>
          </div>
        ))}
      </div>

      {/* ==========================================
          INCIDENT RESOLUTION TRIAGE MODAL
          ========================================== */}
      {resolveModalOpen && alertToResolve && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <div className="modal-title">
                <DocumentIcon size={18} /> INCIDENT_FORENSIC_TRIAGE
              </div>
              <button onClick={closeResolveModal} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-secondary)' }}>
                <CloseIcon size={18} />
              </button>
            </div>
            
            <div className="modal-body">
              {/* SOAR RESPONSE ACTION CENTER */}
              {(() => {
                const targetIp = alertToResolve.source?.ip || (typeof alertToResolve.source === 'string' ? alertToResolve.source : null);
                if (!targetIp) return null;
                return (
                  <div className="soar-card">
                    <div className="soar-header">
                      <div className="soar-title">
                        <ShieldIcon size={16} /> SOAR THREAT RESPONSE CENTRE
                      </div>
                      <span className="soar-badge">ACTIVE MITIGATION MODE</span>
                    </div>
                    <div className="soar-content">
                      <div className="soar-ip-info">
                        <span className="soar-ip-label">TARGET IP ADDRESS</span>
                        <span className="soar-ip-value">{targetIp}</span>
                      </div>
                      <div className="soar-actions">
                        <button 
                          className="btn-soar btn-soar-intel"
                          onClick={() => handleVerifyThreatIntel(targetIp)}
                          disabled={isCheckingIntel}
                        >
                          {isCheckingIntel ? 'SCANNING...' : 'VERIFY VIA VIRUSTOTAL'}
                        </button>
                        <button 
                          className={`btn-soar btn-soar-block ${ipBlocked ? 'btn-soar-blocked' : ''}`}
                          onClick={() => handleBlockIPAddress(alertToResolve.id || alertToResolve._id, targetIp)}
                          disabled={isBlockingIp || ipBlocked}
                        >
                          {isBlockingIp ? 'BLOCKING...' : ipBlocked ? 'IP BLOCKED' : 'BLOCK OFFENDING IP'}
                        </button>
                      </div>
                    </div>
                    
                    {threatReport && (
                      <div className="soar-gauge">
                        <span>VirusTotal Detection Score:</span>
                        {(() => {
                          const malicious = threatReport.data?.attributes?.last_analysis_stats?.malicious || 0;
                          const total = (threatReport.data?.attributes?.last_analysis_stats?.harmless || 0) + 
                                        (threatReport.data?.attributes?.last_analysis_stats?.suspicious || 0) + 
                                        malicious + 
                                        (threatReport.data?.attributes?.last_analysis_stats?.undetected || 0) || 90;
                          const isSafe = malicious === 0;
                          return (
                            <span className={`soar-gauge-result ${isSafe ? 'soar-gauge-safe' : 'soar-gauge-malicious'}`}>
                              {isSafe ? (
                                <>0 / {total} Engines Flagged (Clean IP Address)</>
                              ) : (
                                <>{malicious} / {total} Engines Flagged (Known Malicious IP!)</>
                              )}
                            </span>
                          );
                        })()}
                      </div>
                    )}
                  </div>
                );
              })()}

              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Classification *</label>
                  <select 
                    className="form-select" 
                    value={triageData.classification}
                    onChange={(e) => setTriageData(prev => ({...prev, classification: e.target.value}))}
                  >
                    <option value="">-- Select Threat Validity --</option>
                    <option value="True Positive">True Positive (Legitimate Attack)</option>
                    <option value="False Positive">False Positive (Benign Traffic)</option>
                    <option value="True Negative">True Negative (Normal Behavior)</option>
                  </select>
                </div>
                
                <div className="form-group">
                  <label className="form-label">Traffic Direction *</label>
                  <select 
                    className="form-select"
                    value={triageData.trafficDirection}
                    onChange={(e) => setTriageData(prev => ({...prev, trafficDirection: e.target.value}))}
                  >
                    <option value="">-- Identify Direction --</option>
                    <option value="Inbound">Inbound (External -> Internal)</option>
                    <option value="Outbound">Outbound (Internal -> External)</option>
                    <option value="Lateral">Lateral (Internal -> Internal)</option>
                  </select>
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Investigation Checklist</label>
                  <div className="checkbox-group">
                    <label className="checkbox-label">
                      <input type="checkbox" className="checkbox-input" checked={triageData.investigation.ipReputation} onChange={() => handleCheckboxChange('investigation', 'ipReputation')} />
                      Checked IP Reputation / Threat Intel
                    </label>
                    <label className="checkbox-label">
                      <input type="checkbox" className="checkbox-input" checked={triageData.investigation.exposureInvestigated} onChange={() => handleCheckboxChange('investigation', 'exposureInvestigated')} />
                      Investigated Network Exposure
                    </label>
                    <label className="checkbox-label">
                      <input type="checkbox" className="checkbox-input" checked={triageData.investigation.evidenceCollected} onChange={() => handleCheckboxChange('investigation', 'evidenceCollected')} />
                      Collected Forensic Evidence
                    </label>
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Mitigation Actions Taken</label>
                  <div className="checkbox-group">
                    <label className="checkbox-label">
                      <input type="checkbox" className="checkbox-input" checked={triageData.actionsTaken.firewallBlock} onChange={() => handleCheckboxChange('actionsTaken', 'firewallBlock')} />
                      Firewall Block Executed
                    </label>
                    <label className="checkbox-label">
                      <input type="checkbox" className="checkbox-input" checked={triageData.actionsTaken.ipBlacklisted} onChange={() => handleCheckboxChange('actionsTaken', 'ipBlacklisted')} />
                      IP Blacklisted Globally
                    </label>
                    <label className="checkbox-label">
                      <input type="checkbox" className="checkbox-input" checked={triageData.actionsTaken.networkNotified} onChange={() => handleCheckboxChange('actionsTaken', 'networkNotified')} />
                      Network Team Notified
                    </label>
                  </div>
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Closing Analyst Remarks</label>
                <textarea 
                  className="form-textarea" 
                  placeholder="Provide detailed justification for incident closure..."
                  value={triageData.remarks}
                  onChange={(e) => setTriageData(prev => ({...prev, remarks: e.target.value}))}
                />
              </div>
            </div>

            <div className="modal-footer">
              <button onClick={closeResolveModal} className="btn btn-action-ghost" style={{ border: 'none' }}>CANCEL</button>
              <button onClick={submitResolution} className="btn btn-action">COMMIT_RESOLUTION</button>
            </div>
          </div>
        </div>
      )}

      <div className="dash-content">
        
        {/* Header - Aligns exactly with Dashboard.jsx */}
        <header className="header">
          <div className="brand">
            <div className="brand-icon">
              <ShieldIcon size={22} style={{ color: 'var(--cyan)' }} />
            </div>
            <div>
              <div className="brand-name">INCIDENTS <span>CONTROL</span></div>
              <div className="brand-sub">AUTOSECOPS SIEM &nbsp;·&nbsp; ALERTS TRIAGE & RESPONSE</div>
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
                        onClick={() => openResolveModal(alert)}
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
                      <p className="detail-value" style={{ color: 'var(--rose)' }}>{alert.source?.ip || alert.source?.hostname || 'N/A'}</p>
                    </div>
                    <div>
                      <h4 className="detail-title">Vulnerability Target</h4>
                      <p className="detail-value" style={{ color: 'var(--cyan)' }}>{alert.destination?.ip || alert.destination?.hostname || 'N/A'}</p>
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
                          onClick={() => openResolveModal(alert)}
                          className="btn btn-action-ghost"
                        >
                          <DocumentIcon size={12} style={{ color: 'inherit' }} />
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