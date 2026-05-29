import React, { useState, useEffect } from 'react';

// ── Icons ────────────────────────────────────────────────────────────────────
const ShieldIcon = ({ size = 22, style = {} }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ minWidth: size, ...style }}>
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
  </svg>
);
const TrashIcon = ({ size = 14, style = {} }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={style}>
    <polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
    <line x1="10" y1="11" x2="10" y2="17"/><line x1="14" y1="11" x2="14" y2="17"/>
  </svg>
);
const GlobeIcon = ({ size = 16, style = {} }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={style}>
    <circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/>
    <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
  </svg>
);
const PlusIcon = ({ size = 14, style = {} }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" style={style}>
    <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
  </svg>
);
const TerminalIcon = ({ size = 14, style = {} }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={style}>
    <polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/>
  </svg>
);
const SaveIcon = ({ size = 14, style = {} }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={style}>
    <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><polyline points="17 21 17 13 7 13 7 21"/><polyline points="7 3 7 8 15 8"/>
  </svg>
);
const DownloadIcon = ({ size = 14, style = {} }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={style}>
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>
  </svg>
);
const ArrowsIcon = ({ size = 13, style = {} }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={style}>
    <polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/><line x1="21" y1="3" x2="14" y2="10"/><line x1="3" y1="21" x2="10" y2="14"/>
  </svg>
);
const CloseIcon = ({ size = 16, style = {} }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" style={style}>
    <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
  </svg>
);
const ActivityIcon = ({ size = 16, style = {} }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={style}>
    <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>
  </svg>
);

// ── CSS ───────────────────────────────────────────────────────────────────────
const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;700&display=swap');
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
:root{
  --bg0:#03060f;--bg1:#070d1a;--bg2:#0c1525;--bg3:#111d30;
  --border:rgba(0,200,255,0.1);--border-hi:rgba(0,200,255,0.28);
  --cyan:#00c8ff;--cyan-glow:rgba(0,200,255,0.12);
  --rose:#ff3b6e;--rose-glow:rgba(255,59,110,0.12);
  --amber:#ffb020;--amber-glow:rgba(255,176,32,0.1);
  --green:#00e5a0;--green-glow:rgba(0,229,160,0.1);
  --violet:#a855f7;--violet-glow:rgba(168,85,247,0.1);
  --text:#e8f4ff;--text-2:#7a9ab8;--text-3:#3a5570;
  --font-ui:'Space Grotesk',sans-serif;
  --font-mono:'JetBrains Mono',monospace;
}
.cd-root{min-height:100vh;background:var(--bg0);color:var(--text);font-family:var(--font-ui);overflow-x:hidden;position:relative}
.cd-root::before{content:'';position:fixed;inset:0;background-image:url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.03'/%3E%3C/svg%3E");pointer-events:none;z-index:0;opacity:.35}
.grid-bg{position:fixed;inset:0;pointer-events:none;z-index:0;background-image:linear-gradient(rgba(0,200,255,0.03) 1px,transparent 1px),linear-gradient(90deg,rgba(0,200,255,0.03) 1px,transparent 1px);background-size:48px 48px;mask-image:radial-gradient(ellipse 80% 80% at 50% 30%,black 20%,transparent 75%)}
.center-glow{position:fixed;top:-25%;left:50%;transform:translateX(-50%);width:900px;height:600px;background:radial-gradient(ellipse at 50% 30%,rgba(0,80,160,0.15) 0%,transparent 70%);pointer-events:none;z-index:0}
.cd-wrap{position:relative;z-index:1;padding:0 24px 40px;max-width:1600px;margin:0 auto}

/* Header */
.cd-header{display:flex;align-items:center;justify-content:space-between;padding:20px 0;border-bottom:1px solid var(--border);gap:16px;flex-wrap:wrap;position:relative}
.cd-header::after{content:'';position:absolute;bottom:-1px;left:0;right:0;height:1px;background:linear-gradient(90deg,transparent,var(--cyan),transparent);opacity:.35}
.brand{display:flex;align-items:center;gap:14px}
.brand-icon{position:relative;width:46px;height:46px;display:flex;align-items:center;justify-content:center;background:linear-gradient(135deg,rgba(0,200,255,0.14),rgba(0,200,255,0.04));border:1px solid var(--border-hi);border-radius:12px;color:var(--cyan)}
.brand-icon::before{content:'';position:absolute;inset:-5px;border-radius:16px;background:radial-gradient(circle,rgba(0,200,255,0.14),transparent 70%);filter:blur(6px)}
.brand-name{font-size:19px;font-weight:700;letter-spacing:.1em;color:#fff}
.brand-name span{color:var(--cyan)}
.brand-sub{font-family:var(--font-mono);font-size:9.5px;color:var(--text-2);letter-spacing:.14em;margin-top:3px}
.header-actions{display:flex;align-items:center;gap:9px;flex-wrap:wrap}

/* Buttons */
.btn{display:inline-flex;align-items:center;gap:7px;padding:9px 15px;border-radius:9px;font-family:var(--font-mono);font-size:11px;font-weight:700;cursor:pointer;letter-spacing:.05em;transition:all .18s;border:1px solid}
.btn-cyan{background:var(--cyan);border-color:var(--cyan);color:#000}
.btn-cyan:hover{background:#22d3ee;border-color:#22d3ee}
.btn-ghost{background:rgba(255,255,255,.04);border-color:rgba(255,255,255,.1);color:var(--text-2)}
.btn-ghost:hover{background:var(--cyan-glow);border-color:var(--border-hi);color:var(--cyan)}
.btn-green{background:var(--green-glow);border-color:rgba(0,229,160,.3);color:var(--green)}
.btn-green:hover{background:rgba(0,229,160,.18);border-color:rgba(0,229,160,.5)}
.btn-outline{background:transparent;border-color:rgba(255,255,255,.08);color:var(--text-2)}
.btn-outline:hover{border-color:rgba(255,255,255,.18);color:var(--text)}
.btn-danger{background:var(--rose-glow);border-color:rgba(255,59,110,.3);color:#ff7a9a;padding:5px 10px;font-size:10px}
.btn-danger:hover{background:rgba(255,59,110,.2);border-color:rgba(255,59,110,.5)}
.btn-sm{padding:5px 10px;font-size:10px}
.btn-block{width:100%;justify-content:center;padding:12px}

/* Live pill */
.live-pill{display:inline-flex;align-items:center;gap:7px;padding:8px 13px;border-radius:8px;background:rgba(0,200,255,0.06);border:1px solid rgba(0,200,255,.2);font-family:var(--font-mono);font-size:10px;font-weight:700;color:var(--cyan);letter-spacing:.07em}
.live-dot{width:7px;height:7px;border-radius:50%;background:var(--cyan);box-shadow:0 0 0 3px rgba(0,200,255,.2);animation:livePulse 2s ease-in-out infinite}
@keyframes livePulse{0%,100%{box-shadow:0 0 0 3px rgba(0,200,255,.2)}50%{box-shadow:0 0 0 6px rgba(0,200,255,.04)}}

/* Workspace */
.workspace{background:linear-gradient(160deg,var(--bg2),var(--bg1));border:1px solid var(--border);border-radius:14px;padding:24px;margin-top:22px;position:relative;overflow:hidden}
.workspace::before{content:'';position:absolute;inset:0;background:radial-gradient(ellipse at top right,rgba(0,200,255,.04),transparent 60%);pointer-events:none}
.ws-header{display:flex;justify-content:space-between;align-items:center;padding-bottom:18px;border-bottom:1px solid var(--border);flex-wrap:wrap;gap:10px;position:relative;z-index:1}
.ws-title-label{font-family:var(--font-mono);font-size:9px;font-weight:700;color:var(--text-3);letter-spacing:.14em;text-transform:uppercase;margin-bottom:4px}
.ws-title{font-size:15px;font-weight:700;color:#fff;letter-spacing:.06em}
.ws-badges{display:flex;gap:8px;flex-wrap:wrap}
.chip{font-family:var(--font-mono);font-size:9px;font-weight:700;padding:4px 10px;border-radius:6px;letter-spacing:.05em}
.chip-cyan{background:rgba(0,200,255,.08);color:var(--cyan);border:1px solid rgba(0,200,255,.2)}
.chip-rose{background:rgba(255,59,110,.08);color:#ff7a9a;border:1px solid rgba(255,59,110,.2)}
.chip-green{background:rgba(0,229,160,.08);color:var(--green);border:1px solid rgba(0,229,160,.2)}
.chip-amber{background:rgba(255,176,32,.08);color:var(--amber);border:1px solid rgba(255,176,32,.2)}
.chip-violet{background:rgba(168,85,247,.08);color:#c084fc;border:1px solid rgba(168,85,247,.2)}

/* Widget grid */
.widget-grid{display:grid;gap:16px;margin-top:20px;position:relative;z-index:1}

/* Widget card */
.widget-card{position:relative;background:linear-gradient(135deg,var(--bg1),var(--bg0));border:1px solid var(--border);border-radius:12px;padding:20px;overflow:hidden;transition:border-color .2s,transform .2s}
.widget-card:hover{border-color:rgba(0,200,255,.2);transform:translateY(-1px)}
.widget-card::before{content:'';position:absolute;top:0;left:0;right:0;height:1px;background:linear-gradient(90deg,transparent,rgba(0,200,255,.3),transparent)}
.widget-card::after{content:'';position:absolute;bottom:0;right:0;width:120px;height:120px;border-radius:50%;background:rgba(0,200,255,.04);filter:blur(30px);pointer-events:none}
.wc-controls{position:absolute;top:12px;right:12px;display:flex;gap:6px;opacity:0;transition:opacity .2s}
.widget-card:hover .wc-controls{opacity:1}
.wc-drag{position:absolute;top:12px;left:12px;font-family:var(--font-mono);font-size:9px;color:var(--text-3);letter-spacing:.1em;opacity:0;transition:opacity .2s;display:flex;gap:4px;align-items:center}
.widget-card:hover .wc-drag{opacity:1}

/* Widget content */
.wc-label{font-family:var(--font-mono);font-size:10px;font-weight:700;color:var(--text-2);letter-spacing:.1em;text-transform:uppercase;margin-bottom:10px}
.wc-kpi-val{font-size:38px;font-weight:700;color:#fff;letter-spacing:-.02em;line-height:1}
.wc-kpi-tick{display:inline-flex;align-items:center;gap:5px;margin-top:10px;padding:3px 10px;border-radius:20px;font-family:var(--font-mono);font-size:10px;font-weight:700;background:rgba(0,200,255,.08);border:1px solid rgba(0,200,255,.18);color:var(--cyan)}
.chart-bg{background:rgba(2,5,12,.8);border:1px solid var(--border);border-radius:8px;padding:14px;margin-top:8px;position:relative;overflow:hidden}
.chart-axis-row{display:flex;justify-content:space-between;font-family:var(--font-mono);font-size:8px;color:var(--text-3);margin-top:6px;padding-top:6px;border-top:1px solid var(--border)}

/* Empty state */
.empty-state{display:flex;flex-direction:column;align-items:center;justify-content:center;min-height:360px;border:1px dashed rgba(0,200,255,.2);border-radius:12px;padding:32px;text-align:center;position:relative;z-index:1}
.empty-icon{width:60px;height:60px;border-radius:50%;background:rgba(0,200,255,.06);border:1px solid rgba(0,200,255,.18);display:flex;align-items:center;justify-content:center;margin-bottom:16px;color:var(--cyan)}
.empty-title{font-size:16px;font-weight:700;color:#fff;letter-spacing:.05em;margin-bottom:8px}
.empty-sub{font-family:var(--font-mono);font-size:11px;color:var(--text-2);max-width:380px;line-height:1.7;margin-bottom:24px}

/* Drawer */
.drawer-overlay{position:fixed;inset:0;background:rgba(0,0,0,.65);backdrop-filter:blur(10px);z-index:200;animation:fadeIn .2s ease}
@keyframes fadeIn{from{opacity:0}to{opacity:1}}
.sidebar-drawer{position:fixed;top:0;right:0;bottom:0;width:min(500px,100%);background:linear-gradient(180deg,var(--bg2),var(--bg1));border-left:1px solid var(--border-hi);padding:28px;z-index:201;overflow-y:auto;display:flex;flex-direction:column;gap:20px;box-shadow:-20px 0 60px rgba(0,0,0,.6);animation:slideIn .25s ease}
@keyframes slideIn{from{transform:translateX(30px);opacity:0}to{transform:translateX(0);opacity:1}}
.bottom-drawer{position:fixed;bottom:0;left:0;right:0;max-height:62vh;background:linear-gradient(180deg,var(--bg2),var(--bg1));border-top:1px solid var(--border-hi);padding:28px;z-index:201;overflow-y:auto;border-radius:18px 18px 0 0;box-shadow:0 -20px 60px rgba(0,0,0,.6);animation:slideUp .25s ease}
@keyframes slideUp{from{transform:translateY(20px);opacity:0}to{transform:translateY(0);opacity:1}}
.drawer-header{display:flex;justify-content:space-between;align-items:center;padding-bottom:18px;border-bottom:1px solid var(--border)}
.drawer-title{font-family:var(--font-mono);font-size:13px;font-weight:700;color:#fff;letter-spacing:.07em;display:flex;align-items:center;gap:8px}
.close-btn{width:32px;height:32px;border-radius:8px;background:rgba(255,59,110,.1);border:1px solid rgba(255,59,110,.25);color:#ff7a9a;display:flex;align-items:center;justify-content:center;cursor:pointer;transition:all .2s}
.close-btn:hover{background:rgba(255,59,110,.2);border-color:rgba(255,59,110,.4)}

/* Tabs */
.tab-row{display:flex;gap:6px;flex-wrap:wrap}
.tab-btn{padding:8px 15px;border-radius:8px;font-family:var(--font-mono);font-size:10px;font-weight:700;cursor:pointer;border:1px solid;transition:all .18s;letter-spacing:.05em}
.tab-active{background:rgba(0,200,255,.1);border-color:rgba(0,200,255,.35);color:var(--cyan)}
.tab-inactive{background:var(--bg1);border-color:var(--border);color:var(--text-2)}
.tab-inactive:hover{border-color:rgba(255,255,255,.15);color:var(--text)}

/* Form */
.form-block{display:flex;flex-direction:column;gap:16px}
.form-group{display:flex;flex-direction:column;gap:6px}
.form-label{font-family:var(--font-mono);font-size:9.5px;font-weight:700;color:var(--text-2);letter-spacing:.12em;text-transform:uppercase}
.form-input{height:42px;padding:0 12px;background:rgba(3,6,15,.8);border:1px solid var(--border);border-radius:8px;color:#fff;font-family:var(--font-mono);font-size:12px;width:100%;transition:border-color .18s;outline:none}
.form-input:focus{border-color:var(--border-hi)}
.form-input:hover{border-color:rgba(0,200,255,.2)}
.form-select{height:42px;padding:0 12px;background:rgba(3,6,15,.8);border:1px solid var(--border);border-radius:8px;color:#fff;font-family:var(--font-mono);font-size:12px;width:100%;cursor:pointer;outline:none;transition:border-color .18s}
.form-select:focus{border-color:var(--border-hi)}
.form-textarea{padding:12px;background:rgba(3,6,15,.8);border:1px solid var(--border);border-radius:8px;color:#fff;font-family:var(--font-mono);font-size:12px;width:100%;resize:vertical;outline:none;transition:border-color .18s;line-height:1.6}
.form-textarea:focus{border-color:var(--border-hi)}

/* Chart type selector */
.chart-type-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:8px}
.ctype-btn{height:40px;border-radius:8px;font-family:var(--font-mono);font-size:10px;font-weight:700;cursor:pointer;border:1px solid;transition:all .18s;letter-spacing:.04em}
.ctype-active{background:rgba(0,200,255,.1);border-color:rgba(0,200,255,.35);color:var(--cyan)}
.ctype-inactive{background:var(--bg0);border-color:var(--border);color:var(--text-3)}
.ctype-inactive:hover{border-color:rgba(0,200,255,.2);color:var(--text-2)}

/* KPI template cards */
.kpi-card{display:flex;align-items:center;justify-content:space-between;background:rgba(3,6,15,.7);border:1px solid var(--border);padding:14px;border-radius:10px;gap:12px;transition:border-color .18s}
.kpi-card:hover{border-color:rgba(0,200,255,.2)}
.kpi-card-name{font-family:var(--font-mono);font-size:11px;font-weight:700;color:#fff;letter-spacing:.04em}
.kpi-card-meta{font-family:var(--font-mono);font-size:9px;color:var(--text-3);margin-top:3px}

/* Console */
.console{background:#02050a;border:1px solid var(--border);border-radius:10px;padding:16px;font-family:var(--font-mono);font-size:11px;line-height:1.8;overflow-y:auto}
.console::-webkit-scrollbar{width:4px}
.console::-webkit-scrollbar-thumb{background:var(--border);border-radius:4px}
.log-row{display:flex;gap:8px}
.log-time{color:var(--text-3)}
.log-green{color:var(--green)}
.log-text{color:#c8dff0}

/* Toast */
.toast-wrap{position:fixed;top:24px;right:24px;z-index:999;display:flex;flex-direction:column;gap:8px;pointer-events:none;max-width:300px}
.toast{display:flex;gap:10px;padding:14px 16px;border-radius:12px;backdrop-filter:blur(16px);box-shadow:0 8px 32px rgba(0,0,0,.5);animation:toastIn .28s ease;pointer-events:auto}
@keyframes toastIn{from{opacity:0;transform:translateX(18px)}to{opacity:1;transform:translateX(0)}}
.toast-title{font-family:var(--font-mono);font-size:10px;font-weight:700;color:#fff;text-transform:uppercase;letter-spacing:.05em}
.toast-msg{font-size:11px;color:rgba(255,255,255,.75);margin-top:3px}

/* Footer */
.cd-footer{text-align:center;font-family:var(--font-mono);font-size:9px;color:var(--text-3);letter-spacing:.14em;padding:24px 0 8px;border-top:1px solid var(--border);margin-top:8px}

/* Divider */
.divider{height:1px;background:var(--border);margin:4px 0}

/* Query split */
.query-grid{display:grid;gap:20px}
@media(min-width:700px){.query-grid{grid-template-columns:1fr 1fr}}

/* 12-col grid helpers */
@media(min-width:1024px){
  .wg-lg{grid-template-columns:repeat(12,1fr)}
  .span4{grid-column:span 4}
  .span8{grid-column:span 8}
  .span12{grid-column:span 12}
}
@media(max-width:1023px){.span4,.span8,.span12{grid-column:span 1}}
`;

function injectCSS() {
  if (!document.getElementById('cd-css')) {
    const s = document.createElement('style');
    s.id = 'cd-css';
    s.textContent = CSS;
    document.head.appendChild(s);
  }
}

// ── Mock data ─────────────────────────────────────────────────────────────────
const mockData = {
  alerts: [
    { name: 'Critical', value: 24 }, { name: 'High', value: 89 },
    { name: 'Medium', value: 156 }, { name: 'Low', value: 342 },
  ],
  logs: Array.from({ length: 24 }, (_, i) => ({ time: `${String(i).padStart(2,'0')}:00`, volume: Math.floor(Math.random() * 150000) + 70000 })),
  threats: [
    { name: 'Malware Exfil', count: 45 }, { name: 'Phishing', count: 32 },
    { name: 'DDoS Strike', count: 18 }, { name: 'API Intrusion', count: 67 },
  ],
  users: Array.from({ length: 12 }, (_, i) => ({ date: `05/${String(i+1).padStart(2,'0')}`, active: Math.floor(Math.random() * 500) + 120 })),
};

// ── Widget renderers ──────────────────────────────────────────────────────────
const WidgetContent = ({ widget }) => {
  const data = mockData[widget.dataSource] || mockData.alerts;
  const total = data.reduce((s, d) => s + (d.value || d.count || 0), 0);

  if (widget.type === 'kpi') return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '18px 0', height: '100%' }}>
      <div className="wc-kpi-val">{total.toLocaleString()}</div>
      <div className="wc-kpi-tick">
        <div className="live-dot" />
        TICK: {widget.refreshInterval || 30}s
      </div>
    </div>
  );

  if (widget.type === 'line') return (
    <div className="chart-bg">
      <svg viewBox="0 0 440 130" style={{ width: '100%', height: 130 }}>
        <defs>
          <linearGradient id="lg1" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#00c8ff" stopOpacity=".25"/>
            <stop offset="100%" stopColor="#00c8ff" stopOpacity="0"/>
          </linearGradient>
          <filter id="gf1"><feGaussianBlur stdDeviation="2" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
        </defs>
        <line x1="0" y1="30" x2="440" y2="30" stroke="rgba(255,255,255,.04)" strokeWidth="1"/>
        <line x1="0" y1="65" x2="440" y2="65" stroke="rgba(255,255,255,.04)" strokeWidth="1"/>
        <line x1="0" y1="100" x2="440" y2="100" stroke="rgba(255,255,255,.04)" strokeWidth="1"/>
        <path d="M0,115 C60,85 100,100 160,75 S260,45 320,50 S410,30 440,28 L440,130 L0,130 Z" fill="url(#lg1)"/>
        <path d="M0,115 C60,85 100,100 160,75 S260,45 320,50 S410,30 440,28" fill="none" stroke="#00c8ff" strokeWidth="2.5" filter="url(#gf1)"/>
        <circle cx="160" cy="75" r="4" fill="#00c8ff" stroke="#030610" strokeWidth="2"/>
        <circle cx="320" cy="50" r="4" fill="#ff3b6e" stroke="#030610" strokeWidth="2"/>
        <circle cx="440" cy="28" r="4" fill="#00c8ff" stroke="#030610" strokeWidth="2"/>
      </svg>
      <div className="chart-axis-row">
        <span>00:00</span><span>08:00</span><span>16:00</span><span>NOW</span>
      </div>
    </div>
  );

  if (widget.type === 'bar') return (
    <div className="chart-bg">
      <svg viewBox="0 0 440 130" style={{ width: '100%', height: 130 }}>
        {[
          { x: 30, h: 90, c: '#00c8ff' }, { x: 95, h: 70, c: '#a855f7' },
          { x: 160, h: 105, c: '#00c8ff' }, { x: 225, h: 50, c: '#a855f7' },
          { x: 290, h: 80, c: '#00c8ff' }, { x: 355, h: 115, c: '#a855f7' },
        ].map((b, i) => (
          <g key={i}>
            <rect x={b.x} y={130 - b.h} width="26" height={b.h} fill={b.c} opacity=".7" rx="3"/>
            <rect x={b.x} y={130 - b.h} width="26" height="3" fill={b.c} rx="3"/>
          </g>
        ))}
      </svg>
    </div>
  );

  if (widget.type === 'pie') return (
    <div className="chart-bg" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: 150 }}>
      <div style={{ position: 'relative' }}>
        <svg viewBox="0 0 36 36" style={{ width: 120, height: 120, transform: 'rotate(-90deg)' }}>
          <circle cx="18" cy="18" r="15.915" fill="none" stroke="#0c1525" strokeWidth="3.5"/>
          <circle cx="18" cy="18" r="15.915" fill="none" stroke="#ff3b6e" strokeWidth="3" strokeDasharray="30 100"/>
          <circle cx="18" cy="18" r="15.915" fill="none" stroke="#ffb020" strokeWidth="3" strokeDasharray="25 100" strokeDashoffset="-30"/>
          <circle cx="18" cy="18" r="15.915" fill="none" stroke="#00c8ff" strokeWidth="3" strokeDasharray="45 100" strokeDashoffset="-55"/>
        </svg>
        <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
          <span style={{ fontSize: 16, fontWeight: 700, color: '#fff' }}>SEG</span>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 8, color: 'var(--text-2)', letterSpacing: '.1em' }}>4 TYPES</span>
        </div>
      </div>
    </div>
  );

  if (widget.type === 'area') return (
    <div className="chart-bg">
      <svg viewBox="0 0 440 130" style={{ width: '100%', height: 130 }}>
        <defs>
          <linearGradient id="ag1" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#a855f7" stopOpacity=".35"/>
            <stop offset="100%" stopColor="#a855f7" stopOpacity="0"/>
          </linearGradient>
          <filter id="gf2"><feGaussianBlur stdDeviation="2" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
        </defs>
        <path d="M0,110 Q50,70 100,85 T200,40 T300,65 T440,45 L440,130 L0,130 Z" fill="url(#ag1)"/>
        <path d="M0,110 Q50,70 100,85 T200,40 T300,65 T440,45" fill="none" stroke="#a855f7" strokeWidth="2.5" filter="url(#gf2)"/>
      </svg>
    </div>
  );

  return null;
};

// ── Main component ────────────────────────────────────────────────────────────
const CustomDashboard = () => {
  useEffect(() => { injectCSS(); }, []);

  const [isLarge, setIsLarge] = useState(window.innerWidth >= 1024);
  useEffect(() => {
    const h = () => setIsLarge(window.innerWidth >= 1024);
    window.addEventListener('resize', h);
    return () => window.removeEventListener('resize', h);
  }, []);

  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isQueryOpen, setIsQueryOpen] = useState(false);
  const [toasts, setToasts] = useState([]);
  const [activeTab, setActiveTab] = useState('quick');

  const [widgets, setWidgets] = useState([
    { id: 'w-1', title: 'Total Security Incidents', type: 'kpi', dataSource: 'alerts', span: 4, refreshInterval: 15 },
    { id: 'w-2', title: 'Log Ingestion Timeline', type: 'line', dataSource: 'logs', span: 8, refreshInterval: 30 },
  ]);

  const [availableKPIs] = useState([
    { id: 'total_alerts', name: 'Total Alerts Map', field: 'alerts.count', aggregation: 'SUM' },
    { id: 'critical_alerts', name: 'Critical Incident Severity', field: 'alerts.severity', aggregation: 'COUNT' },
    { id: 'log_volume', name: 'Raw Ingestion Volume', field: 'logs.volume', aggregation: 'SUM' },
    { id: 'unique_sources', name: 'Unique IP Vectors', field: 'logs.source_ip', aggregation: 'DISTINCT' },
    { id: 'threat_count', name: 'Active Malware Footprints', field: 'threats.count', aggregation: 'SUM' },
    { id: 'active_users', name: 'Domain Operator Nodes', field: 'users.active', aggregation: 'AVG' },
  ]);

  const [newWidget, setNewWidget] = useState({ type: 'kpi', title: '', dataSource: 'alerts', refreshInterval: 30 });
  const [customQuery, setCustomQuery] = useState('');
  const [queryCollection, setQueryCollection] = useState('alerts');
  const [queryResults, setQueryResults] = useState([]);

  const showToast = (title, message, type = 'info') => {
    const id = Date.now();
    setToasts(p => [...p, { id, title, message, type }]);
    setTimeout(() => setToasts(p => p.filter(t => t.id !== id)), 4500);
  };

  const handleAddWidget = () => {
    if (!newWidget.title.trim()) { showToast('VALIDATION_ERROR', 'Widget requires a title identifier', 'error'); return; }
    setWidgets(p => [...p, {
      id: `w-${Date.now()}`,
      title: newWidget.title,
      type: newWidget.type,
      dataSource: newWidget.dataSource,
      span: newWidget.type === 'kpi' ? 4 : 8,
      refreshInterval: newWidget.refreshInterval,
    }]);
    setIsSidebarOpen(false);
    setNewWidget({ type: 'kpi', title: '', dataSource: 'alerts', refreshInterval: 30 });
    showToast('WIDGET_DEPLOYED', 'New telemetry node active on workspace.', 'success');
  };

  const handleDelete = (id) => {
    setWidgets(p => p.filter(w => w.id !== id));
    showToast('WIDGET_REMOVED', 'Node removed from workspace canvas.', 'warning');
  };

  const handleResize = (id) => {
    setWidgets(p => p.map(w => w.id !== id ? w : { ...w, span: w.span === 4 ? 8 : w.span === 8 ? 12 : 4 }));
  };

  const handleSave = () => showToast('STATE_SAVED', 'Canvas state committed to repository.', 'success');

  const handleExport = () => {
    const blob = new Blob([JSON.stringify({ widgets, exportedAt: new Date().toISOString() }, null, 2)], { type: 'application/json' });
    const a = Object.assign(document.createElement('a'), { href: URL.createObjectURL(blob), download: 'workspace_manifest.json' });
    a.click(); URL.revokeObjectURL(a.href);
    showToast('MANIFEST_EXPORTED', 'Workspace JSON manifest downloaded.', 'success');
  };

  const executeQuery = () => {
    try {
      const p = JSON.parse(customQuery || '[]');
      if (!Array.isArray(p)) throw new Error('Pipeline must be a JSON array.');
      setQueryResults([
        { severity: 'critical', count: 12, detection: 'DDoS Strike' },
        { severity: 'high', count: 24, detection: 'Trojan Exfil' },
        { severity: 'medium', count: 48, detection: 'Phishing Inbound' },
      ]);
      showToast('PIPELINE_EXECUTED', '3 rows returned from cluster.', 'success');
    } catch (e) {
      showToast('PARSE_ERROR', e.message, 'error');
    }
  };

  const toastBg = (t) => t === 'success' ? 'rgba(0,60,40,.95)' : t === 'error' ? 'rgba(100,15,30,.95)' : 'rgba(8,18,38,.95)';
  const toastBorder = (t) => t === 'success' ? 'rgba(0,229,160,.3)' : t === 'error' ? 'rgba(255,59,110,.35)' : 'rgba(0,200,255,.25)';

  const chartTypes = [
    { v: 'kpi', l: 'KPI TELEMETRY' }, { v: 'line', l: 'LINE CHART' },
    { v: 'bar', l: 'BAR CHART' }, { v: 'pie', l: 'PIE CHART' },
    { v: 'area', l: 'AREA CHART' },
  ];

  const dataSources = [
    { v: 'alerts', l: 'SECURITY ALARMS' }, { v: 'logs', l: 'INGESTION LOGS' },
    { v: 'threats', l: 'THREAT VECTORS' }, { v: 'users', l: 'PERSONNEL ACTIVITY' },
  ];

  const spanClass = (span) => span === 4 ? 'span4' : span === 8 ? 'span8' : 'span12';

  return (
    <div className="cd-root">
      <div className="grid-bg" />
      <div className="center-glow" />

      {/* Toasts */}
      <div className="toast-wrap">
        {toasts.map(t => (
          <div key={t.id} className="toast" style={{ background: toastBg(t.type), border: `1px solid ${toastBorder(t.type)}` }}>
            <ShieldIcon size={16} style={{ color: t.type === 'error' ? '#ff3b6e' : '#00c8ff', marginTop: 2, flexShrink: 0 }} />
            <div>
              <div className="toast-title">{t.title}</div>
              <div className="toast-msg">{t.message}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="cd-wrap">
        {/* Header */}
        <header className="cd-header">
          <div className="brand">
            <div className="brand-icon"><ShieldIcon size={22} /></div>
            <div>
              <div className="brand-name">AUTO<span>SEC</span>OPS<span style={{ color: 'rgba(0,200,255,.4)' }}></span></div>
              <div className="brand-sub">ORCHESTRATE · DESIGN · CONFIGURE REAL-TIME SECURITY METRICS</div>
            </div>
          </div>
          <div className="header-actions">
            <button className="btn btn-cyan" onClick={() => setIsSidebarOpen(true)}>
              <PlusIcon size={12} />ADD_WIDGET
            </button>
            <button className="btn btn-ghost" onClick={() => setIsQueryOpen(true)}>
              <TerminalIcon size={13} />&gt;_ QUERY_COMPILER
            </button>
            <button className="btn btn-green" onClick={handleSave}>
              <SaveIcon size={13} />COMMIT
            </button>
            <button className="btn btn-outline" onClick={handleExport}>
              <DownloadIcon size={13} />MANIFEST
            </button>
            <div className="live-pill">
              <div className="live-dot" />TEMPLATE_BUILDER
            </div>
          </div>
        </header>

        {/* Workspace */}
        <div className="workspace">
          {/* Workspace header */}
          <div className="ws-header">
            <div>
              <div className="ws-title-label">Active Workspace Template</div>
              <div className="ws-title">SECURITY OPERATIONS WORKSPACE</div>
            </div>
            <div className="ws-badges">
              <span className="chip chip-cyan">{widgets.length} ACTIVE_NODES</span>
              <span className="chip chip-rose">HUD_LOCK: COMPLIANT</span>
              <span className="chip chip-green">BUILDER_ONLINE</span>
            </div>
          </div>

          {/* Widgets or empty state */}
          {widgets.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon"><ShieldIcon size={28} /></div>
              <div className="empty-title">ORCHESTRATOR BOARD EMPTY</div>
              <div className="empty-sub">Build your SIEM/SOAR tracking matrix by adding and scaling metrics widgets across the operations canvas.</div>
              <button className="btn btn-cyan" onClick={() => setIsSidebarOpen(true)}>
                <PlusIcon size={12} />ADD FIRST TELEMETRY WIDGET
              </button>
            </div>
          ) : (
            <div
              className={`widget-grid ${isLarge ? 'wg-lg' : ''}`}
              style={isLarge ? {} : { gridTemplateColumns: '1fr' }}
            >
              {widgets.map(w => (
                <div
                  key={w.id}
                  className={`widget-card ${isLarge ? spanClass(w.span) : ''}`}
                  style={isLarge ? {} : {}}
                >
                  <div className="wc-drag">
                    <ActivityIcon size={10} style={{ color: 'var(--text-3)' }} />
                    DRAG_HANDLE
                  </div>
                  <div className="wc-controls">
                    <button className="btn btn-sm btn-ghost" onClick={() => handleResize(w.id)}>
                      <ArrowsIcon size={11} />RESIZE
                    </button>
                    <button className="btn btn-danger" onClick={() => handleDelete(w.id)}>
                      <TrashIcon size={11} />
                    </button>
                  </div>
                  <div className="wc-label">&gt;_ {w.title}</div>
                  <WidgetContent widget={w} />
                </div>
              ))}
            </div>
          )}
        </div>

        <footer className="cd-footer">
          ⚠ HIGHLY RESTRICTED PORTAL &nbsp;·&nbsp; SECURITY AUDIT LOGS ACTIVELY STREAMED &nbsp;·&nbsp; FIPS-140-3 COMPLIANT &nbsp;·&nbsp; v1.0.0
        </footer>
      </div>

      {/* Sidebar drawer */}
      {isSidebarOpen && (
        <div className="drawer-overlay" onClick={() => setIsSidebarOpen(false)}>
          <div className="sidebar-drawer" onClick={e => e.stopPropagation()}>
            <div className="drawer-header">
              <div className="drawer-title">
                <PlusIcon size={14} style={{ color: 'var(--cyan)' }} />
                DEPLOY_NEW_METRICS_NODE
              </div>
              <button className="close-btn" onClick={() => setIsSidebarOpen(false)}>
                <CloseIcon size={14} />
              </button>
            </div>

            <div className="tab-row">
              {[['quick', 'QUICK ADD'], ['custom', 'CUSTOM KPI'], ['templates', 'KPI TEMPLATES']].map(([v, l]) => (
                <button key={v} className={`tab-btn ${activeTab === v ? 'tab-active' : 'tab-inactive'}`} onClick={() => setActiveTab(v)}>{l}</button>
              ))}
            </div>

            {activeTab === 'quick' && (
              <div className="form-block">
                <div className="form-group">
                  <label className="form-label">TELEMETRY_NODE_NAME</label>
                  <input className="form-input" type="text" placeholder="e.g., Firewall Drops Segment-C" value={newWidget.title} onChange={e => setNewWidget(p => ({ ...p, title: e.target.value }))} />
                </div>

                <div className="form-group">
                  <label className="form-label">WIDGET_CHART_TYPE</label>
                  <div className="chart-type-grid">
                    {chartTypes.map(t => (
                      <button key={t.v} className={`ctype-btn ${newWidget.type === t.v ? 'ctype-active' : 'ctype-inactive'}`} onClick={() => setNewWidget(p => ({ ...p, type: t.v }))}>{t.l}</button>
                    ))}
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">SIEM_DATA_SOURCE</label>
                  <select className="form-select" value={newWidget.dataSource} onChange={e => setNewWidget(p => ({ ...p, dataSource: e.target.value }))}>
                    {dataSources.map(s => <option key={s.v} value={s.v} style={{ background: '#090d16' }}>{s.l}</option>)}
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label">REFRESH_TICK_INTERVAL (SEC)</label>
                  <input className="form-input" type="number" min="5" max="3600" value={newWidget.refreshInterval} onChange={e => setNewWidget(p => ({ ...p, refreshInterval: parseInt(e.target.value) || 30 }))} />
                </div>

                <div className="divider" />
                <button className="btn btn-cyan btn-block" onClick={handleAddWidget}>
                  <PlusIcon size={13} />INTEGRATE WIDGET NODE
                </button>
              </div>
            )}

            {activeTab === 'custom' && (
              <div className="form-block">
                <div className="form-group">
                  <label className="form-label">KPI_METRIC_NAME</label>
                  <input className="form-input" type="text" placeholder="e.g., Domain Exfiltration Velocity" />
                </div>
                <div className="form-group">
                  <label className="form-label">SCHEMA_DESCRIPTION</label>
                  <textarea className="form-textarea" rows={4} placeholder="Describe the telemetry objective constraints..." />
                </div>
                <div className="form-group">
                  <label className="form-label">TARGET_CLUSTER_FIELD</label>
                  <select className="form-select">
                    <option style={{ background: '#090d16' }} value="">SELECT SCHEMATIC FIELD</option>
                    <option style={{ background: '#090d16' }} value="alerts.severity">ALARM_SEVERITY_LEVEL</option>
                    <option style={{ background: '#090d16' }} value="logs.source_ip">SOURCE_IPV4_VECTORS</option>
                    <option style={{ background: '#090d16' }} value="users.login_status">LOGIN_OPERATOR_STATUS</option>
                    <option style={{ background: '#090d16' }} value="threats.type">THREAT_SIGNATURE_TYPE</option>
                  </select>
                </div>
                <div className="divider" />
                <button className="btn btn-green btn-block" onClick={() => showToast('KPI_CREATED', 'Custom KPI schema compiled.', 'success')}>
                  COMPILE CUSTOM KPI NODE
                </button>
              </div>
            )}

            {activeTab === 'templates' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {availableKPIs.map(kpi => (
                  <div key={kpi.id} className="kpi-card">
                    <div>
                      <div className="kpi-card-name">{kpi.name.toUpperCase()}</div>
                      <div className="kpi-card-meta">{kpi.field} &nbsp;//&nbsp; {kpi.aggregation}</div>
                    </div>
                    <button className="btn btn-cyan btn-sm" onClick={() => {
                      setNewWidget(p => ({ ...p, title: kpi.name, type: 'kpi' }));
                      setActiveTab('quick');
                      showToast('TEMPLATE_SELECTED', `Loaded: ${kpi.name}`, 'info');
                    }}>LOAD</button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Query drawer */}
      {isQueryOpen && (
        <div className="drawer-overlay" onClick={() => setIsQueryOpen(false)}>
          <div className="bottom-drawer" onClick={e => e.stopPropagation()}>
            <div className="drawer-header">
              <div className="drawer-title">
                <TerminalIcon size={14} style={{ color: 'var(--cyan)' }} />
                SOAR_DATABASE_AGGREGATION_PIPELINE (JSON)
              </div>
              <button className="close-btn" onClick={() => setIsQueryOpen(false)}>
                <CloseIcon size={14} />
              </button>
            </div>

            <div className="query-grid">
              <div className="form-block">
                <div className="form-group">
                  <label className="form-label">TARGET_DATA_REPOSITORY</label>
                  <select className="form-select" value={queryCollection} onChange={e => setQueryCollection(e.target.value)}>
                    <option value="alerts" style={{ background: '#090d16' }}>SECURITY_ALARM_EVENTS</option>
                    <option value="logs" style={{ background: '#090d16' }}>RAW_SYSTEM_LOGS</option>
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">MONGO_AGGREGATION_PIPELINE (JSON)</label>
                  <textarea
                    className="form-textarea"
                    rows={5}
                    style={{ color: 'var(--cyan)', fontFamily: 'var(--font-mono)' }}
                    placeholder={`[\n  { "$group": { "_id": "$severity", "count": { "$sum": 1 } } },\n  { "$sort": { "count": -1 } }\n]`}
                    value={customQuery}
                    onChange={e => setCustomQuery(e.target.value)}
                  />
                </div>
                <button className="btn btn-cyan" style={{ width: '100%', justifyContent: 'center', padding: '11px' }} onClick={executeQuery}>
                  <TerminalIcon size={13} />EXECUTE PIPELINE
                </button>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                <div className="form-label">&gt;_ RESPONSE_PAYLOAD</div>
                <div className="console" style={{ flex: 1, minHeight: 200 }}>
                  {queryResults.length > 0 ? (
                    <pre style={{ color: 'var(--green)', margin: 0 }}>{JSON.stringify(queryResults, null, 2)}</pre>
                  ) : (
                    <span style={{ color: 'var(--text-3)', fontSize: 10, letterSpacing: '.1em' }}>NO ACTIVE PIPELINE OUTPUT — EXECUTE A QUERY TO SEE RESULTS</span>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CustomDashboard;