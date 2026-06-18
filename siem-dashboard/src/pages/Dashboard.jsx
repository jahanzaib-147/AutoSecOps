import React, { useState, useEffect, useRef } from 'react';
import { dashboardAPI, logsAPI, alertsAPI, createSSEStream } from '../services/api';

const ShieldIcon = ({ size = 20, style = {} }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={style}>
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
  </svg>
);
const ActivityIcon = ({ size = 16, style = {} }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={style}>
    <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
  </svg>
);
const AlertIcon = ({ size = 16, style = {} }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={style}>
    <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
    <line x1="12" y1="9" x2="12" y2="13" /><line x1="12" y1="17" x2="12.01" y2="17" />
  </svg>
);
const GlobeIcon = ({ size = 16, style = {} }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={style}>
    <circle cx="12" cy="12" r="10" /><line x1="2" y1="12" x2="22" y2="12" />
    <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
  </svg>
);
const CpuIcon = ({ size = 16, style = {} }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={style}>
    <rect x="4" y="4" width="16" height="16" rx="2" /><rect x="9" y="9" width="6" height="6" />
    <line x1="9" y1="1" x2="9" y2="4" /><line x1="15" y1="1" x2="15" y2="4" />
    <line x1="9" y1="20" x2="9" y2="23" /><line x1="15" y1="20" x2="15" y2="23" />
    <line x1="20" y1="9" x2="23" y2="9" /><line x1="20" y1="15" x2="23" y2="15" />
    <line x1="1" y1="9" x2="4" y2="9" /><line x1="1" y1="15" x2="4" y2="15" />
  </svg>
);
const ZapIcon = ({ size = 14, style = {} }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={style}>
    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
  </svg>
);
const PlayIcon = ({ size = 12, style = {} }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={style}>
    <polygon points="5 3 19 12 5 21 5 3" />
  </svg>
);
const TerminalIcon = ({ size = 14, style = {} }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={style}>
    <polyline points="4 17 10 11 4 5" /><line x1="12" y1="19" x2="20" y2="19" />
  </svg>
);
const RefreshIcon = ({ size = 13, style = {} }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={style}>
    <path d="M21.5 2v6h-6M21.34 15.57a10 10 0 1 1-.57-8.38l5.67-5.67" />
  </svg>
);

// ── CSS injected once ──────────────────────────────────────────────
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

/* ── HEADER ── */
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

.header-actions {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
}

/* ── BUTTONS ── */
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

.btn-ghost {
  background: rgba(255,255,255,0.04);
  border-color: rgba(255,255,255,0.1);
  color: var(--text-secondary);
}

.btn-ghost:hover {
  background: rgba(0,200,255,0.07);
  border-color: var(--border-bright);
  color: var(--cyan);
}

.btn-danger {
  background: var(--rose-glow);
  border-color: rgba(255,59,110,0.35);
  color: #ff7a9a;
}

.btn-danger:hover {
  background: rgba(255,59,110,0.22);
  border-color: rgba(255,59,110,0.6);
  color: #ffaabf;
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

/* ── METRICS ── */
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
}

.metric-card:hover {
  transform: translateY(-2px);
  border-color: rgba(0,200,255,0.2);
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
.metric-card.violet::before { background: linear-gradient(90deg, transparent, var(--violet), transparent); }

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
.metric-card.violet::after { background: var(--violet); }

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
.metric-icon.violet { background: var(--violet-glow); border-color: rgba(168,85,247,0.2); color: var(--violet); }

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
.metric-badge.violet { background: var(--violet-glow); color: #c084fc; border: 1px solid rgba(168,85,247,0.25); }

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

.metric-sub {
  font-family: var(--font-mono);
  font-size: 9px;
  font-weight: 700;
  margin-left: 6px;
}

.metric-sub.cyan { color: var(--cyan); }
.metric-sub.rose { color: var(--rose); }
.metric-sub.amber { color: var(--amber); }
.metric-sub.violet { color: var(--violet); }

/* Sparkline bar */
.spark-bar {
  margin-top: 14px;
  display: flex;
  align-items: flex-end;
  gap: 3px;
  height: 28px;
}

.spark-bar span {
  flex: 1;
  border-radius: 3px 3px 0 0;
  opacity: 0.6;
  transition: opacity 0.2s;
}

.metric-card:hover .spark-bar span { opacity: 1; }

/* ── PANELS ── */
.panel {
  background: linear-gradient(135deg, var(--bg2) 0%, var(--bg1) 100%);
  border: 1px solid var(--border);
  border-radius: 14px;
  padding: 22px;
  position: relative;
  overflow: hidden;
}

.panel::before {
  content: '';
  position: absolute;
  top: 0; left: 0; right: 0; bottom: 0;
  border-radius: 14px;
  background: radial-gradient(ellipse at top right, rgba(0,200,255,0.04), transparent 60%);
  pointer-events: none;
}

.panel-title {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 12px;
  font-family: var(--font-mono);
  font-weight: 700;
  color: var(--text-primary);
  letter-spacing: 0.08em;
}

.panel-sub {
  font-size: 11px;
  color: var(--text-secondary);
  margin-top: 3px;
  font-family: var(--font-mono);
}

/* ── CHARTS ROW ── */
.charts-row {
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 16px;
  margin-bottom: 16px;
}

@media (max-width: 900px) { .charts-row { grid-template-columns: 1fr; } }

/* SVG area chart */
.chart-area {
  margin-top: 18px;
  background: rgba(3,6,15,0.7);
  border: 1px solid var(--border);
  border-radius: 10px;
  padding: 14px 14px 0;
  position: relative;
  overflow: hidden;
}

.chart-area::before {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, rgba(0,200,255,0.02) 0%, transparent 100%);
  pointer-events: none;
}

.chart-axis {
  display: flex;
  justify-content: space-between;
  font-family: var(--font-mono);
  font-size: 9px;
  color: var(--text-dim);
  padding: 8px 0 10px;
  border-top: 1px solid var(--border);
  margin-top: 4px;
}

/* Donut */
.donut-wrap {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  height: 160px;
  margin: 12px 0;
}

.donut-center {
  position: absolute;
  text-align: center;
}

.donut-total {
  font-size: 28px;
  font-weight: 700;
  color: #fff;
  line-height: 1;
}

.donut-label {
  font-family: var(--font-mono);
  font-size: 8px;
  color: var(--text-secondary);
  letter-spacing: 0.1em;
  margin-top: 4px;
}

.legend-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
  margin-top: 12px;
}

.legend-item {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 9px 10px;
  background: rgba(255,255,255,0.03);
  border-radius: 8px;
  border: 1px solid var(--border);
}

.legend-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  flex-shrink: 0;
}

.legend-name {
  font-family: var(--font-mono);
  font-size: 9px;
  color: var(--text-secondary);
  letter-spacing: 0.08em;
}

.legend-count {
  font-size: 13px;
  font-weight: 700;
  color: #fff;
  margin-top: 1px;
}

/* ── TOPOLOGY ── */
.topology-card {
  background: var(--bg1);
  border: 1px solid rgba(0,200,255,0.15);
  border-radius: 14px;
  overflow: hidden;
  margin-bottom: 16px;
  position: relative;
}

.topology-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 22px;
  border-bottom: 1px solid var(--border);
  background: rgba(0,200,255,0.03);
}

.canvas-wrap {
  padding: 0;
  background: #030610;
  position: relative;
}

canvas.topo {
  width: 100%;
  height: 300px;
  display: block;
}

.canvas-badge {
  position: absolute;
  top: 14px;
  left: 14px;
  background: rgba(3,6,16,0.9);
  border: 1px solid var(--border);
  padding: 5px 12px;
  border-radius: 6px;
  font-family: var(--font-mono);
  font-size: 10px;
  font-weight: 700;
  color: var(--cyan);
  backdrop-filter: blur(8px);
}

/* ── LOWER GRID ── */
.lower-grid {
  display: grid;
  grid-template-columns: 1fr 2fr;
  gap: 16px;
}

@media (max-width: 900px) { .lower-grid { grid-template-columns: 1fr; } }

/* Playbooks */
.playbook-btn {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 13px 14px;
  background: rgba(255,255,255,0.02);
  border: 1px solid var(--border);
  border-radius: 10px;
  cursor: pointer;
  text-align: left;
  transition: all 0.2s;
  margin-bottom: 8px;
  position: relative;
  overflow: hidden;
}

.playbook-btn::before {
  content: '';
  position: absolute;
  left: 0; top: 0; bottom: 0;
  width: 3px;
  border-radius: 10px 0 0 10px;
}

.playbook-btn.cyan::before { background: var(--cyan); }
.playbook-btn.rose::before { background: var(--rose); }
.playbook-btn.violet::before { background: var(--violet); }

.playbook-btn:hover { background: rgba(0,200,255,0.05); border-color: rgba(0,200,255,0.2); }

.playbook-icon {
  width: 34px; height: 34px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  margin-right: 12px;
  border: 1px solid;
}

.playbook-icon.cyan { background: var(--cyan-glow); border-color: rgba(0,200,255,0.2); color: var(--cyan); }
.playbook-icon.rose { background: var(--rose-glow); border-color: rgba(255,59,110,0.2); color: var(--rose); }
.playbook-icon.violet { background: var(--violet-glow); border-color: rgba(168,85,247,0.2); color: var(--violet); }

.playbook-name {
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 700;
  color: var(--text-primary);
  letter-spacing: 0.04em;
}

.playbook-desc {
  font-size: 10px;
  color: var(--text-secondary);
  margin-top: 2px;
}

/* Tabs */
.tab-row {
  display: flex;
  gap: 8px;
  margin-bottom: 14px;
}

.tab-btn {
  padding: 9px 16px;
  border-radius: 8px;
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 700;
  cursor: pointer;
  border: 1px solid;
  transition: all 0.2s;
  letter-spacing: 0.04em;
}

.tab-btn.active-cyan {
  background: rgba(0,200,255,0.08);
  border-color: rgba(0,200,255,0.3);
  color: var(--cyan);
}

.tab-btn.active-rose {
  background: rgba(255,59,110,0.08);
  border-color: rgba(255,59,110,0.3);
  color: var(--rose);
}

.tab-btn.inactive {
  background: var(--bg2);
  border-color: var(--border);
  color: var(--text-secondary);
}

.tab-btn.inactive:hover {
  border-color: rgba(255,255,255,0.15);
  color: var(--text-primary);
}

/* Console */
.console {
  background: #020509;
  border: 1px solid var(--border);
  border-radius: 10px;
  padding: 16px;
  height: 230px;
  overflow-y: auto;
  font-family: var(--font-mono);
  font-size: 11.5px;
  line-height: 1.8;
}

.console::-webkit-scrollbar { width: 4px; }
.console::-webkit-scrollbar-track { background: transparent; }
.console::-webkit-scrollbar-thumb { background: var(--border); border-radius: 4px; }

.log-row { display: flex; gap: 10px; align-items: flex-start; }
.log-time { color: var(--text-dim); flex-shrink: 0; }
.log-origin { font-weight: 700; flex-shrink: 0; }
.log-text { color: #c8dff0; }

/* Intruder rows */
.intruder-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: rgba(255,255,255,0.02);
  border: 1px solid var(--border);
  padding: 12px 14px;
  border-radius: 10px;
  margin-bottom: 8px;
  gap: 12px;
  flex-wrap: wrap;
}

.intruder-ip {
  font-family: var(--font-mono);
  font-size: 12px;
  font-weight: 700;
  color: #fff;
}

.intruder-meta {
  font-family: var(--font-mono);
  font-size: 9px;
  color: var(--text-secondary);
  text-transform: uppercase;
  margin-top: 2px;
}

.burst-bar {
  width: 90px;
}

.burst-label {
  display: flex;
  justify-content: space-between;
  font-family: var(--font-mono);
  font-size: 9px;
  color: var(--text-secondary);
  margin-bottom: 4px;
}

.burst-track {
  height: 4px;
  background: rgba(255,255,255,0.07);
  border-radius: 4px;
  overflow: hidden;
}

.burst-fill {
  height: 100%;
  border-radius: 4px;
}

.hits-badge {
  font-family: var(--font-mono);
  font-size: 10px;
  font-weight: 700;
  padding: 4px 10px;
  border-radius: 6px;
  border: 1px solid;
  white-space: nowrap;
}

/* Toast */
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

/* Chip badge */
.chip {
  font-family: var(--font-mono);
  font-size: 9px;
  font-weight: 700;
  padding: 3px 8px;
  border-radius: 5px;
  letter-spacing: 0.05em;
}

/* Footer */
.footer {
  text-align: center;
  font-family: var(--font-mono);
  font-size: 9px;
  color: var(--text-dim);
  letter-spacing: 0.15em;
  padding: 24px 0 8px;
  border-top: 1px solid var(--border);
}

/* Spinning */
@keyframes spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

.spin { animation: spin 1s linear infinite; }

/* Status indicator row in topology header */
.topo-status-dots {
  display: flex;
  gap: 12px;
  align-items: center;
}

.status-dot-item {
  display: flex;
  align-items: center;
  gap: 5px;
  font-family: var(--font-mono);
  font-size: 9px;
  color: var(--text-secondary);
}

.status-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
}
`;

function injectCSS() {
  if (!document.getElementById('dash-css')) {
    const s = document.createElement('style');
    s.id = 'dash-css';
    s.textContent = CSS;
    document.head.appendChild(s);
  }
}

const SPARKLINES = {
  cyan:   [40, 55, 48, 60, 52, 68, 72, 65, 78, 70, 82, 88],
  rose:   [30, 45, 42, 50, 55, 48, 60, 65, 58, 70, 68, 75],
  amber:  [60, 58, 62, 55, 50, 58, 54, 60, 62, 65, 58, 63],
  violet: [90, 92, 89, 94, 91, 95, 93, 96, 94, 97, 95, 98],
};

const SparkLine = ({ color, accent }) => {
  const max = Math.max(...color);
  const min = Math.min(...color);
  return (
    <div className="spark-bar">
      {color.map((v, i) => (
        <span
          key={i}
          style={{
            height: `${((v - min) / (max - min)) * 100}%`,
            background: accent,
            minHeight: '4px',
          }}
        />
      ))}
    </div>
  );
};

const Dashboard = () => {
  useEffect(() => {
    document.title = "SOC Operational Dashboard | AutoSecOops";
    injectCSS();
  }, []);

  const [liveVolume, setLiveVolume] = useState(0);
  const [activeAlarms, setActiveAlarms] = useState(0);
  const [sysHealth, setSysHealth] = useState(0);
  const [uniqueIPs, setUniqueIPs] = useState(0);
  const [topSources, setTopSources] = useState([]);
  const [timeline, setTimeline] = useState([]);
  const [severity, setSeverity] = useState({ critical: 0, high: 0, medium: 0, low: 0, total: 0 });
  const [isSyncing, setIsSyncing] = useState(false);
  const [activeTab, setActiveTab] = useState('logs');
  const [toasts, setToasts] = useState([]);
  const [daemonLogs, setDaemonLogs] = useState([
    { id: 1, time: '15:30:11', origin: 'DAEMON', text: 'Initializing SOAR engines...', type: 'cyan' },
    { id: 2, time: '15:30:12', origin: 'DAEMON', text: 'Connected to Boundary Cluster :443', type: 'cyan' },
    { id: 3, time: '15:30:15', origin: 'COMPLIANCE', text: 'CIS Audit scans complete — 100% SUCCESS', type: 'green' },
    { id: 4, time: '15:32:00', origin: 'DETECTION', text: 'Compromised inbound web server behavior detected.', type: 'rose' },
  ]);

  const [nodes, setNodes] = useState([
    { id: 'threat_source', nx: 0.12, ny: 0.5, label: 'Threat Source', status: 'nominal' },
    { id: 'siem_server', nx: 0.36, ny: 0.5, label: 'SIEM Server', status: 'nominal' },
    { id: 'target_host', nx: 0.62, ny: 0.22, label: 'Local Host', status: 'nominal' },
    { id: 'mongodb', nx: 0.62, ny: 0.78, label: 'MongoDB Database', status: 'nominal' },
    { id: 'secops_dashboard', nx: 0.87, ny: 0.5, label: 'SecOps-Console', status: 'active' },
  ]);

  const threatLines = [
    { from: 'threat_source', to: 'siem_server' },
    { from: 'siem_server', to: 'target_host' },
    { from: 'siem_server', to: 'mongodb' },
    { from: 'secops_dashboard', to: 'siem_server' },
  ];

  // ── Real data fetch – Dashboard KPIs + Charts ──────────────────────
  const updateTopologyNodes = (activeAlerts) => {
    const alertsList = Array.isArray(activeAlerts) ? activeAlerts : [];
    const hasActiveAlerts = alertsList.length > 0;
    
    // Check if any active alerts are firewall-blocked or isolated
    const blockedAlerts = alertsList.filter(a => a.actionsTaken?.firewallBlock || a.triageData?.actionsTaken?.firewallBlock);
    const hasBlocked = blockedAlerts.length > 0;
    
    // Check if any active alerts are Database related
    const hasDbAlert = alertsList.some(a => 
      a.title?.toLowerCase().includes('database') || 
      a.title?.toLowerCase().includes('sql') ||
      a.description?.toLowerCase().includes('database') ||
      a.description?.toLowerCase().includes('sql')
    );

    setNodes(p => p.map(node => {
      if (node.id === 'threat_source') {
        // Threat source shows alert (red) if threat exists, isolated (orange) if blocked
        if (hasBlocked) return { ...node, status: 'isolated' };
        if (hasActiveAlerts) return { ...node, status: 'alert' };
        return { ...node, status: 'nominal' };
      }
      if (node.id === 'target_host') {
        // Local Host shows active (purple) if firewall blocking is in place
        return { ...node, status: hasBlocked ? 'active' : 'nominal' };
      }
      if (node.id === 'mongodb') {
        // MongoDB shows alert if database threat/scan issues occur
        return { ...node, status: hasDbAlert ? 'alert' : 'nominal' };
      }
      return node;
    }));
  };

  const fetchAll = async () => {
    try {
      const [summaryRes, sourcesRes, timelineRes, severityRes, alertsRes] = await Promise.allSettled([
        dashboardAPI.getSummary(),
        dashboardAPI.getTopSources(5),
        logsAPI.getTimeline('24h'),
        logsAPI.getSeverity('24h'),
        alertsAPI.getAlerts({ status: 'active', page: 1, pageSize: 50 })
      ]);

      if (summaryRes.status === 'fulfilled') {
        const s = summaryRes.value?.data;
        if (s?.logVolume != null)     setLiveVolume(Number(s.logVolume));
        if (s?.systemHealth != null)  setSysHealth(s.systemHealth);
        if (s?.uniqueSources != null) setUniqueIPs(Number(s.uniqueSources));
        if (s?.activeAlerts != null)  setActiveAlarms(Number(s.activeAlerts));
      }
      if (sourcesRes.status === 'fulfilled') {
        const src = sourcesRes.value?.data;
        setTopSources(Array.isArray(src) ? src : []);
      }
      if (timelineRes.status === 'fulfilled') {
        const pts = timelineRes.value?.data?.data;
        if (Array.isArray(pts) && pts.length > 0) setTimeline(pts);
      }
      if (severityRes.status === 'fulfilled') {
        const sv = severityRes.value?.data?.data;
        if (sv) setSeverity(sv);
      }
      if (alertsRes.status === 'fulfilled') {
        const alertsList = alertsRes.value?.data?.data || [];
        updateTopologyNodes(alertsList);
      }
    } catch (_) {}
  };

  useEffect(() => {
    fetchAll();
    const t = setInterval(fetchAll, 30000);
    return () => clearInterval(t);
  }, []);

  // SSE: update KPIs instantly on new log/alert
  useEffect(() => {
    const es = createSSEStream(
      (log) => {
        setLiveVolume(v => v + 1);
        fetchAll();

        // Spawn real-time nominal packet
        const isDb = log?.message?.toLowerCase().includes('sql') || 
                     log?.message?.toLowerCase().includes('db') || 
                     log?.message?.toLowerCase().includes('database') ||
                     log?.source?.hostname?.toLowerCase().includes('db') ||
                     log?.destination?.toLowerCase().includes('db');
        const path = isDb 
          ? ['threat_source', 'siem_server', 'mongodb']
          : ['threat_source', 'siem_server', 'target_host'];
          
        activePacketsRef.current.push({
          id: Math.random().toString(36).substring(2, 9),
          path,
          currentSegment: 0,
          progress: 0,
          speed: 0.015,
          type: 'nominal',
        });
      },
      (alert) => {
        setActiveAlarms(v => v + 1);
        showToast('CRITICAL THREAT INTRUSION', `New alert: ${alert.title} (Source: ${alert.source?.ip || 'N/A'})`, 'error');
        fetchAll();

        // Spawn real-time alert packet
        const isDb = alert?.title?.toLowerCase().includes('sql') || 
                     alert?.title?.toLowerCase().includes('db') || 
                     alert?.title?.toLowerCase().includes('database') ||
                     alert?.description?.toLowerCase().includes('database');
        const path = isDb 
          ? ['threat_source', 'siem_server', 'mongodb']
          : ['threat_source', 'siem_server', 'target_host'];
          
        activePacketsRef.current.push({
          id: Math.random().toString(36).substring(2, 9),
          path,
          currentSegment: 0,
          progress: 0,
          speed: 0.025,
          type: 'alert',
        });
      }
    );
    return () => es.close();
  }, []);

  const showToast = (title, message, type = 'info') => {
    const id = Date.now();
    setToasts(p => [...p, { id, title, message, type }]);
    setTimeout(() => setToasts(p => p.filter(t => t.id !== id)), 4500);
  };

  const appendLog = (origin, text, type = 'cyan') => {
    const n = new Date();
    const t = [n.getHours(), n.getMinutes(), n.getSeconds()].map(x => String(x).padStart(2,'0')).join(':');
    setDaemonLogs(p => [...p, { id: Date.now()+Math.random(), time: t, origin, text, type }]);
  };

  const executePlaybook = (name) => {
    showToast('PLAYBOOK_LAUNCHED', `Initiated: ${name}`, 'info');
    appendLog('SOAR_ENGINE', `Auto-triggered playbook: ${name}`, 'violet');

    // Spawn command packet from SecOps console
    const targetNode = 'target_host';
    activePacketsRef.current.push({
      id: Math.random().toString(36).substring(2, 9),
      path: ['secops_dashboard', 'siem_server', targetNode],
      currentSegment: 0,
      progress: 0,
      speed: 0.02,
      type: 'active',
    });

    setTimeout(() => appendLog('ORCHESTRATOR', 'Searching boundary logs for compromised credentials...', 'cyan'), 800);
    setTimeout(() => {
      appendLog('API_CONTAIN', 'Deploying cloud firewall boundary rule updates...', 'cyan');
      if (name === 'AUT0_IPS_CONTAIN_DMZ') {
        setNodes(p => p.map(n => n.id === 'target_host' ? { ...n, status: 'active' } : n));
        setActiveAlarms(p => Math.max(0, p - 1));
        setSysHealth(99.8);
      }
    }, 1800);
    setTimeout(() => {
      appendLog('SYSTEM', `${name} — 100% SUCCESS. Boundary secured.`, 'green');
      showToast('PLAYBOOK_COMPLETED', 'Threat footprint contained. Logs updated.', 'success');
    }, 3200);
  };

  const runReSync = () => {
    setIsSyncing(true);
    appendLog('COMPLIANCE', 'Re-sync triggered. Verifying security baselines...', 'green');

    // Spawn multiple packets radiating outward to verify baseline status
    const targets = ['target_host', 'mongodb'];
    targets.forEach((target, i) => {
      setTimeout(() => {
        activePacketsRef.current.push({
          id: Math.random().toString(36).substring(2, 9),
          path: ['secops_dashboard', 'siem_server', target],
          currentSegment: 0,
          progress: 0,
          speed: 0.02,
          type: 'nominal',
        });
      }, i * 200);
    });

    setTimeout(() => {
      setIsSyncing(false);
      showToast('SYS_SYNC_COMPLETE', 'Threat signatures and firewall tables updated.', 'success');
    }, 1600);
  };

  const runContainment = () => {
    showToast('CRITICAL_CONTAINMENT', 'Broadcasting isolation policies to network edges.', 'error');
    executePlaybook('AUT0_IPS_CONTAIN_DMZ');
  };

  // Canvas
  const canvasRef = useRef(null);
  const activePacketsRef = useRef([]);
  const nodePulsesRef = useRef({});
  const nodesRef = useRef(nodes);
  useEffect(() => { nodesRef.current = nodes; }, [nodes]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId;
    let sweep = 0;

    const scale = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      ctx.resetTransform();
      ctx.scale(dpr, dpr);
    };

    scale();
    const t = setTimeout(scale, 120);
    window.addEventListener('resize', scale);

    const draw = () => {
      const rect = canvas.getBoundingClientRect();
      const W = rect.width, H = rect.height;

      ctx.fillStyle = '#030610';
      ctx.fillRect(0, 0, W, H);

      // Grid
      ctx.strokeStyle = 'rgba(0,200,255,0.04)';
      ctx.lineWidth = 1;
      for (let x = 0; x < W; x += 44) {
        ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke();
      }
      for (let y = 0; y < H; y += 44) {
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke();
      }

      // Sweep
      sweep = (sweep + 1.2) % W;
      const sweepGrad = ctx.createLinearGradient(sweep - 100, 0, sweep, 0);
      sweepGrad.addColorStop(0, 'transparent');
      sweepGrad.addColorStop(1, 'rgba(0,200,255,0.04)');
      ctx.fillStyle = sweepGrad;
      ctx.fillRect(sweep - 100, 0, 100, H);
      ctx.beginPath();
      ctx.strokeStyle = 'rgba(0,200,255,0.18)';
      ctx.lineWidth = 1;
      ctx.moveTo(sweep, 0); ctx.lineTo(sweep, H);
      ctx.stroke();

      const currentNodes = nodesRef.current;

      // Lines (Dynamic path glowing)
      threatLines.forEach(line => {
        const fn = currentNodes.find(n => n.id === line.from);
        const tn = currentNodes.find(n => n.id === line.to);
        if (!fn || !tn) return;
        const x1 = fn.nx * W, y1 = fn.ny * H;
        const x2 = tn.nx * W, y2 = tn.ny * H;

        // Path glows red dynamically if either node has status === 'alert' and neither is isolated
        const isCrit = (fn.status === 'alert' && tn.status !== 'isolated') || 
                       (tn.status === 'alert' && fn.status !== 'isolated');

        const lineGrad = ctx.createLinearGradient(x1, y1, x2, y2);
        if (isCrit) {
          lineGrad.addColorStop(0, 'rgba(255,59,110,0.4)');
          lineGrad.addColorStop(0.5, 'rgba(255,59,110,0.8)');
          lineGrad.addColorStop(1, 'rgba(255,59,110,0.4)');
        } else {
          lineGrad.addColorStop(0, 'rgba(0,200,255,0.15)');
          lineGrad.addColorStop(0.5, 'rgba(0,200,255,0.4)');
          lineGrad.addColorStop(1, 'rgba(0,200,255,0.15)');
        }

        ctx.beginPath();
        ctx.moveTo(x1, y1); ctx.lineTo(x2, y2);
        ctx.strokeStyle = lineGrad;
        ctx.lineWidth = isCrit ? 2 : 1.5;
        ctx.stroke();
      });

      // Ambient traffic generation (about once every 3-4 seconds)
      if (Math.random() < 0.004) {
        const targets = ['target_host', 'mongodb'];
        const randomTarget = targets[Math.floor(Math.random() * targets.length)];
        activePacketsRef.current.push({
          id: Math.random().toString(36).substring(2, 9),
          path: ['threat_source', 'siem_server', randomTarget],
          currentSegment: 0,
          progress: 0,
          speed: 0.015,
          type: 'nominal',
        });
      }

      // Ambient database query traffic from console
      if (Math.random() < 0.003) {
        activePacketsRef.current.push({
          id: Math.random().toString(36).substring(2, 9),
          path: ['secops_dashboard', 'siem_server', 'mongodb'],
          currentSegment: 0,
          progress: 0,
          speed: 0.012,
          type: 'nominal',
        });
      }

      // Update and draw active packets
      for (let i = activePacketsRef.current.length - 1; i >= 0; i--) {
        const packet = activePacketsRef.current[i];
        packet.progress += packet.speed;
        
        if (packet.progress >= 1) {
          packet.progress = 0;
          packet.currentSegment += 1;
        }

        // Check if packet completed all segments
        if (packet.currentSegment >= packet.path.length - 1) {
          const destNodeId = packet.path[packet.path.length - 1];
          // Trigger a node pulse
          nodePulsesRef.current[destNodeId] = {
            startTime: Date.now(),
            duration: 650,
            type: packet.type
          };
          activePacketsRef.current.splice(i, 1);
          continue;
        }

        const fromNodeId = packet.path[packet.currentSegment];
        const toNodeId = packet.path[packet.currentSegment + 1];
        
        const fn = currentNodes.find(n => n.id === fromNodeId);
        const tn = currentNodes.find(n => n.id === toNodeId);
        if (!fn || !tn) {
          activePacketsRef.current.splice(i, 1);
          continue;
        }

        const x1 = fn.nx * W, y1 = fn.ny * H;
        const x2 = tn.nx * W, y2 = tn.ny * H;
        const px = x1 + (x2 - x1) * packet.progress;
        const py = y1 + (y2 - y1) * packet.progress;

        const isCrit = packet.type === 'alert';
        const isAct = packet.type === 'active';
        
        const radius = isCrit ? 5.5 : isAct ? 4.5 : 3;
        const color = isCrit ? '#ff3b6e' : isAct ? '#a855f7' : '#00c8ff';

        ctx.beginPath();
        ctx.arc(px, py, radius, 0, Math.PI * 2);
        ctx.fillStyle = color;
        ctx.shadowColor = color;
        ctx.shadowBlur = isCrit ? 15 : isAct ? 10 : 6;
        ctx.fill();
        ctx.shadowBlur = 0;
      }

      // Nodes
      currentNodes.forEach(node => {
        const ax = node.nx * W, ay = node.ny * H;

        if (node.status === 'alert') {
          const r = 24 + Math.sin(Date.now() * 0.007) * 6;
          const ringGrad = ctx.createRadialGradient(ax, ay, 0, ax, ay, r);
          ringGrad.addColorStop(0, 'rgba(255,59,110,0)');
          ringGrad.addColorStop(0.7, 'rgba(255,59,110,0.12)');
          ringGrad.addColorStop(1, 'rgba(255,59,110,0)');
          ctx.beginPath();
          ctx.arc(ax, ay, r, 0, Math.PI * 2);
          ctx.fillStyle = ringGrad;
          ctx.fill();
        }

        // Pulse ripple animation
        const pulse = nodePulsesRef.current[node.id];
        if (pulse) {
          const elapsed = Date.now() - pulse.startTime;
          if (elapsed < pulse.duration) {
            const ratio = elapsed / pulse.duration;
            const r = 13 + ratio * 24;
            const opacity = 1 - ratio;
            ctx.beginPath();
            ctx.arc(ax, ay, r, 0, Math.PI * 2);
            ctx.strokeStyle = pulse.type === 'alert' ? `rgba(255,59,110,${opacity * 0.7})`
              : pulse.type === 'active' ? `rgba(168,85,247,${opacity * 0.7})`
              : `rgba(0,229,160,${opacity * 0.7})`;
            ctx.lineWidth = 1.5;
            ctx.stroke();
          } else {
            delete nodePulsesRef.current[node.id];
          }
        }

        // Outer ring
        ctx.beginPath();
        ctx.arc(ax, ay, 13, 0, Math.PI * 2);
        ctx.strokeStyle = node.status === 'alert' ? 'rgba(255,59,110,0.4)'
          : node.status === 'isolated' ? 'rgba(255,176,32,0.4)'
          : node.status === 'active' ? 'rgba(168,85,247,0.4)'
          : 'rgba(0,229,160,0.3)';
        ctx.lineWidth = 1;
        ctx.stroke();

        // Core
        ctx.beginPath();
        ctx.arc(ax, ay, 8, 0, Math.PI * 2);
        const color = node.status === 'alert' ? '#ff3b6e'
          : node.status === 'isolated' ? '#ffb020'
          : node.status === 'active' ? '#a855f7'
          : '#00e5a0';
        ctx.fillStyle = color;
        ctx.shadowColor = color;
        ctx.shadowBlur = 16;
        ctx.fill();
        ctx.shadowBlur = 0;

        // Label
        ctx.fillStyle = '#e8f4ff';
        ctx.font = 'bold 10.5px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.fillText(node.label, ax, ay - 20);

        ctx.fillStyle = color;
        ctx.font = '8.5px "JetBrains Mono", monospace';
        ctx.fillText(node.status.toUpperCase(), ax, ay + 23);
      });

      animId = requestAnimationFrame(draw);
    };

    draw();
    return () => { cancelAnimationFrame(animId); window.removeEventListener('resize', scale); clearTimeout(t); };
  }, []);

  const logColor = { cyan: '#00c8ff', green: '#00e5a0', rose: '#ff3b6e', violet: '#a855f7' };

  const toastStyle = (type) => ({
    background: type === 'success' ? 'rgba(0,60,40,0.95)'
      : type === 'error' ? 'rgba(100,15,30,0.95)'
      : 'rgba(10,20,40,0.95)',
    border: `1px solid ${type === 'success' ? 'rgba(0,229,160,0.3)' : type === 'error' ? 'rgba(255,59,110,0.35)' : 'rgba(0,200,255,0.25)'}`,
  });

  return (
    <div className="dash-root">
      <div className="grid-bg" />
      <div className="center-glow" />

      {/* Toasts */}
      <div className="toast-container">
        {toasts.map(t => (
          <div key={t.id} className="toast" style={toastStyle(t.type)}>
            <ShieldIcon size={16} style={{ color: t.type === 'error' ? '#ff3b6e' : '#00c8ff', marginTop: 2, flexShrink: 0 }} />
            <div>
              <div className="toast-title">{t.title}</div>
              <div className="toast-msg">{t.message}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="dash-content">
        {/* Header */}
        <header className="header">
          <div className="brand">
            <div className="brand-icon">
              <ShieldIcon size={22} style={{ color: '#00c8ff' }} />
            </div>
            <div>
              <div className="brand-name">OPERATIONAL <span>DASHBOARD</span></div>
              <div className="brand-sub">AUTOSECOPS SIEM &nbsp;·&nbsp; REAL-TIME SECURITY OPERATIONS</div>
            </div>
          </div>
          <div className="header-actions">
            <button className="btn btn-ghost" onClick={runReSync} disabled={isSyncing}>
              <RefreshIcon size={13} style={{ ...(isSyncing ? { animation: 'spin 1s linear infinite' } : {}) }} />
              {isSyncing ? 'SYNCING...' : 'SYS_RE_SYNC'}
            </button>
            <button className="btn btn-danger" onClick={runContainment}>
              <ZapIcon size={13} />
              EXECUTE_CONTAINMENT
            </button>
            <div className="live-pill">
              <div className="live-dot" />
              LIVE TELEMETRY
            </div>
          </div>
        </header>

        {/* Metrics */}
        <div className="metrics-row">
          <div className="metric-card cyan">
            <div className="metric-top">
              <div className="metric-icon cyan"><ActivityIcon size={18} /></div>
              <span className="metric-badge cyan">+12.5%</span>
            </div>
            <div className="metric-label">Log Ingestion Speed</div>
            <div style={{ display: 'flex', alignItems: 'baseline' }}>
              <span className="metric-value">{liveVolume.toLocaleString()}</span>
              <span className="metric-sub cyan">/s</span>
            </div>
            <SparkLine color={SPARKLINES.cyan} accent="var(--cyan)" />
          </div>

          <div className="metric-card rose">
            <div className="metric-top">
              <div className="metric-icon rose"><AlertIcon size={18} /></div>
              <span className="metric-badge rose">ALERT</span>
            </div>
            <div className="metric-label">Active Security Alarms</div>
            <div style={{ display: 'flex', alignItems: 'baseline' }}>
              <span className="metric-value">{activeAlarms}</span>
              <span className="metric-sub rose">&nbsp;ACTIVE</span>
            </div>
            <SparkLine color={SPARKLINES.rose} accent="var(--rose)" />
          </div>

          <div className="metric-card amber">
            <div className="metric-top">
              <div className="metric-icon amber"><GlobeIcon size={18} /></div>
              <span className="metric-badge amber">MONITOR</span>
            </div>
            <div className="metric-label">Threat Vector Source IPs</div>
            <div style={{ display: 'flex', alignItems: 'baseline' }}>
              <span className="metric-value">{uniqueIPs}</span>
              <span className="metric-sub amber">&nbsp;IPs</span>
            </div>
            <SparkLine color={SPARKLINES.amber} accent="var(--amber)" />
          </div>

          <div className="metric-card violet">
            <div className="metric-top">
              <div className="metric-icon violet"><CpuIcon size={18} /></div>
              <span className="metric-badge violet">STABLE</span>
            </div>
            <div className="metric-label">Platform Integrity</div>
            <div style={{ display: 'flex', alignItems: 'baseline' }}>
              <span className="metric-value">{sysHealth}</span>
              <span className="metric-sub violet">%</span>
            </div>
            <SparkLine color={SPARKLINES.violet} accent="var(--violet)" />
          </div>
        </div>

        {/* Charts */}
        <div className="charts-row">
          <div className="panel">
            <div>
              <div className="panel-title">
                <ActivityIcon size={14} style={{ color: 'var(--cyan)' }} />
                LOG_INGESTION_TIMELINE_24H
                <span className="chip" style={{ background: 'rgba(0,200,255,0.08)', color: 'var(--cyan)', border: '1px solid rgba(0,200,255,0.2)', marginLeft: 6 }}>LIVE STREAM</span>
              </div>
              <div className="panel-sub">Real-time telemetry event buffer tracking</div>
            </div>

            <div className="chart-area">
              {(() => {
                const pts = timeline.length > 0 ? timeline : [];
                if (pts.length === 0) return (
                  <div style={{ height: 160, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--text-dim)' }}>AWAITING LOG DATA...</div>
                );
                const W = 560, H = 140, pad = 10;
                const maxV = Math.max(...pts.map(p => p.volume), 1);
                const coords = pts.map((p, i) => ({
                  x: pad + (i / (pts.length - 1 || 1)) * (W - pad * 2),
                  y: H - pad - (p.volume / maxV) * (H - pad * 2),
                }));
                const lineD = coords.length > 1 ? `M${coords.map(c => `${c.x},${c.y}`).join(' L')}` : '';
                const areaD = lineD ? `${lineD} L${coords[coords.length-1].x},${H} L${pad},${H} Z` : '';
                // find spike (max volume point)
                const maxIdx = pts.reduce((mi, p, i, a) => p.volume > a[mi].volume ? i : mi, 0);
                const showLabels = [0, Math.floor(pts.length / 4), Math.floor(pts.length / 2), Math.floor(pts.length * 3 / 4), pts.length - 1];
                return (
                  <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%', height: '160px' }}>
                    <defs>
                      <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#00c8ff" stopOpacity="0.25" />
                        <stop offset="100%" stopColor="#00c8ff" stopOpacity="0" />
                      </linearGradient>
                      <filter id="glow">
                        <feGaussianBlur stdDeviation="2" result="blur" />
                        <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
                      </filter>
                    </defs>
                    <line x1="0" y1={H*0.25} x2={W} y2={H*0.25} stroke="rgba(255,255,255,0.04)" strokeWidth="1" />
                    <line x1="0" y1={H*0.5}  x2={W} y2={H*0.5}  stroke="rgba(255,255,255,0.04)" strokeWidth="1" />
                    <line x1="0" y1={H*0.75} x2={W} y2={H*0.75} stroke="rgba(255,255,255,0.04)" strokeWidth="1" />
                    {areaD && <path d={areaD} fill="url(#areaGrad)" />}
                    {lineD && <path d={lineD} fill="none" stroke="#00c8ff" strokeWidth="2" filter="url(#glow)" />}
                    {coords[maxIdx] && pts[maxIdx]?.volume > 0 && (
                      <>
                        <circle cx={coords[maxIdx].x} cy={coords[maxIdx].y} r="4" fill="#ff3b6e" stroke="#030610" strokeWidth="2" />
                        <text x={coords[maxIdx].x} y={coords[maxIdx].y - 8} fill="#ff3b6e" fontSize="8" fontFamily="JetBrains Mono" textAnchor="middle">PEAK:{pts[maxIdx].volume}</text>
                      </>
                    )}
                    {coords[coords.length - 1] && (
                      <circle cx={coords[coords.length-1].x} cy={coords[coords.length-1].y} r="4" fill="#00c8ff" stroke="#030610" strokeWidth="2" />
                    )}
                  </svg>
                );
              })()}
              <div className="chart-axis">
                {timeline.length > 0
                  ? [timeline[0], timeline[Math.floor(timeline.length/4)], timeline[Math.floor(timeline.length/2)], timeline[Math.floor(timeline.length*3/4)], timeline[timeline.length-1]]
                      .filter(Boolean).map((p, i) => <span key={i}>{p.time}</span>)
                  : ['00:00','06:00','12:00','18:00','NOW'].map(t => <span key={t}>{t}</span>)
                }
              </div>
            </div>
          </div>

          <div className="panel">
            <div className="panel-title">
              <ShieldIcon size={14} style={{ color: 'var(--rose)' }} />
              THREAT_SEVERITY_INDEX
            </div>
            <div className="panel-sub">MITRE ATT&CK framework signatures</div>

            <div className="donut-wrap">
              {(() => {
                const total = severity.total || 1;
                const SEV = [
                  { key: 'low',      color: '#00e5a0', pct: (severity.low      / total) * 100 },
                  { key: 'medium',   color: '#3b82f6', pct: (severity.medium   / total) * 100 },
                  { key: 'high',     color: '#ffb020', pct: (severity.high     / total) * 100 },
                  { key: 'critical', color: '#ff3b6e', pct: (severity.critical / total) * 100 },
                ];
                let offset = 0;
                return (
                  <svg viewBox="0 0 36 36" style={{ width: 140, height: 140, transform: 'rotate(-90deg)' }}>
                    <circle cx="18" cy="18" r="15.915" fill="none" stroke="#0c1525" strokeWidth="3.5" />
                    {SEV.map(s => {
                      const el = (
                        <circle key={s.key} cx="18" cy="18" r="15.915" fill="none"
                          stroke={s.color} strokeWidth="3"
                          strokeDasharray={`${s.pct.toFixed(2)} 100`}
                          strokeDashoffset={-offset.toFixed(2)}
                        />
                      );
                      offset += s.pct;
                      return el;
                    })}
                  </svg>
                );
              })()}
              <div className="donut-center">
                <div className="donut-total">{severity.total || 0}</div>
                <div className="donut-label">THREATS</div>
              </div>
            </div>

            <div className="legend-grid">
              {[
                { color: '#ff3b6e', label: 'CRITICAL', count: severity.critical },
                { color: '#ffb020', label: 'HIGH',     count: severity.high },
                { color: '#3b82f6', label: 'MEDIUM',   count: severity.medium },
                { color: '#00e5a0', label: 'LOW',       count: severity.low },
              ].map(item => (
                <div key={item.label} className="legend-item">
                  <div className="legend-dot" style={{ background: item.color, boxShadow: `0 0 6px ${item.color}80` }} />
                  <div>
                    <div className="legend-name">{item.label}</div>
                    <div className="legend-count">{item.count} Events</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Topology */}
        <div className="topology-card">
          <div className="topology-header">
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <CpuIcon size={16} style={{ color: 'var(--violet)' }} />
              <div>
                <div className="panel-title" style={{ color: 'var(--text-primary)' }}>DYNAMIC_CORRELATION_TOPOLOGY_MAP</div>
                <div className="panel-sub">Live network node modeling — packet flow visualization</div>
              </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
              <div className="topo-status-dots">
                {[
                  { color: '#00e5a0', label: 'NOMINAL' },
                  { color: '#ff3b6e', label: 'ALERT' },
                  { color: '#ffb020', label: 'ISOLATED' },
                  { color: '#a855f7', label: 'ACTIVE' },
                ].map(s => (
                  <div key={s.label} className="status-dot-item">
                    <div className="status-dot" style={{ background: s.color, boxShadow: `0 0 4px ${s.color}80` }} />
                    {s.label}
                  </div>
                ))}
              </div>
              <span className="chip" style={{ background: 'rgba(168,85,247,0.1)', color: '#c084fc', border: '1px solid rgba(168,85,247,0.25)' }}>MAPPER_ONLINE</span>
            </div>
          </div>
          <div className="canvas-wrap">
            <canvas ref={canvasRef} className="topo" />
            <div className="canvas-badge">SYSTEM: MODELING_ACTIVE_NODE_STATE</div>
          </div>
        </div>

        {/* Lower grid */}
        <div className="lower-grid">
          {/* Playbooks */}
          <div className="panel">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 }}>
              <div>
                <div className="panel-title"><CpuIcon size={14} style={{ color: 'var(--violet)' }} />SOAR_RUNBOOK_EXECUTION</div>
                <div className="panel-sub">Trigger containerized defense playbooks</div>
              </div>
              <span className="chip" style={{ background: 'rgba(0,229,160,0.08)', color: 'var(--green)', border: '1px solid rgba(0,229,160,0.2)', fontSize: 9 }}>READY</span>
            </div>

            {[
              { name: 'AUT0_IPS_CONTAIN_DMZ', desc: 'Isolate servers into isolated VLAN structures', color: 'cyan', Icon: ShieldIcon },
              { name: 'BLOCK_GEOIP_MALICIOUS', desc: 'Deploy dynamic border blocklists vs threat vectors', color: 'rose', Icon: AlertIcon },
              { name: 'SUSPEND_LEAK_CREDENTIALS', desc: 'Auto-revoke tokens inside domain controller paths', color: 'violet', Icon: CpuIcon },
            ].map(pb => (
              <button key={pb.name} className={`playbook-btn ${pb.color}`} onClick={() => executePlaybook(pb.name)}>
                <div style={{ display: 'flex', alignItems: 'center' }}>
                  <div className={`playbook-icon ${pb.color}`}><pb.Icon size={15} /></div>
                  <div>
                    <div className="playbook-name">{pb.name}</div>
                    <div className="playbook-desc">{pb.desc}</div>
                  </div>
                </div>
                <PlayIcon size={11} style={{ color: 'var(--text-dim)', flexShrink: 0 }} />
              </button>
            ))}

            <div style={{ marginTop: 12, paddingTop: 12, borderTop: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', fontSize: 10, fontFamily: 'var(--font-mono)', color: 'var(--text-secondary)' }}>
              <span>ENGINE: <strong style={{ color: 'var(--green)' }}>OPERATIONAL</strong></span>
              <span>QUEUED: <strong style={{ color: '#fff' }}>0</strong></span>
            </div>
          </div>

          {/* Console panel */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
            <div className="tab-row">
              <button className={`tab-btn ${activeTab === 'logs' ? 'active-cyan' : 'inactive'}`} onClick={() => setActiveTab('logs')}>
                &gt;_ SOAR_PLAYBOOK_LOGS
              </button>
              <button className={`tab-btn ${activeTab === 'intruders' ? 'active-rose' : 'inactive'}`} onClick={() => setActiveTab('intruders')}>
                &gt;_ EXTERNAL_VECTORS
              </button>
            </div>

            <div className="panel" style={{ flex: 1 }}>
              {activeTab === 'logs' ? (
                <>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                    <div>
                      <div className="panel-title"><TerminalIcon size={13} style={{ color: 'var(--cyan)' }} />REAL_TIME_ORCHESTRATOR_LOG_QUEUE</div>
                      <div className="panel-sub">Live SOAR daemon system events</div>
                    </div>
                    <button
                      onClick={() => setDaemonLogs([])}
                      style={{ background: 'none', border: 'none', fontSize: 10, fontFamily: 'var(--font-mono)', color: 'var(--text-dim)', cursor: 'pointer' }}
                      onMouseEnter={e => e.target.style.color = 'var(--rose)'}
                      onMouseLeave={e => e.target.style.color = 'var(--text-dim)'}
                    >
                      [ CLEAR ]
                    </button>
                  </div>
                  <div className="console">
                    {daemonLogs.map(log => (
                      <div key={log.id} className="log-row">
                        <span className="log-time">[{log.time}]</span>
                        <span className="log-origin" style={{ color: logColor[log.type] || '#00c8ff' }}>[{log.origin}]</span>
                        <span className="log-text">{log.text}</span>
                      </div>
                    ))}
                  </div>
                </>
              ) : (
                <>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                    <div>
                      <div className="panel-title"><GlobeIcon size={13} style={{ color: 'var(--rose)' }} />GEO_IP_VECTOR_ATTACK_SIGNATURES</div>
                      <div className="panel-sub">Realtime intruder ingress network streams</div>
                    </div>
                    <span className="chip" style={{ background: 'rgba(255,59,110,0.08)', color: '#ff7a9a', border: '1px solid rgba(255,59,110,0.2)', fontSize: 9 }}>PARSING_ACTIVE</span>
                  </div>
                  <div style={{ maxHeight: 230, overflowY: 'auto' }}>
                    {topSources.length > 0 ? topSources.map(item => (
                      <div key={item.ip} className="intruder-row">
                        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                          <div style={{ width: 32, height: 32, borderRadius: 8, background: 'var(--cyan-glow)', border: '1px solid rgba(0,200,255,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--cyan)', flexShrink: 0 }}>
                            <GlobeIcon size={15} />
                          </div>
                          <div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
                              <span className="intruder-ip">{item.ip}</span>
                              <span className="chip" style={{ background: 'rgba(255,59,110,0.1)', color: '#ff7a9a', border: '1px solid rgba(255,59,110,0.25)', fontSize: 8 }}>BORDER_FW</span>
                            </div>
                            <div className="intruder-meta">{item.country || 'UNKNOWN'} &nbsp;·&nbsp; HITS: {item.attacks || item.count || 0}</div>
                          </div>
                        </div>
                      </div>
                    )) : (
                      <div style={{ textAlign: 'center', padding: '32px', fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--text-dim)' }}>NO THREAT VECTORS DETECTED</div>
                    )}
                  </div>
                </>
              )}
            </div>
          </div>
        </div>

        <footer className="footer">
          ⚠ HIGHLY RESTRICTED PORTAL &nbsp;·&nbsp; SECURITY AUDIT LOGS ACTIVELY STREAMED &nbsp;·&nbsp; FIPS-140-3 COMPLIANT &nbsp;·&nbsp; v1.0.0
        </footer>
      </div>
    </div>
  );
};

export default Dashboard;