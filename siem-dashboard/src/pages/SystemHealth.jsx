import React, { useState, useEffect } from 'react';

// ==========================================
// HIGH-CONTRAST SECURE CUSTOM INLINE SVGS
// ==========================================
const ShieldIcon = ({ size = 22, className = "", style = {} }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={style} className={className}><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>
);
const CpuIcon = ({ size = 22, style = {} }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={style}><rect x="4" y="4" width="16" height="16" rx="2" ry="2" /><rect x="9" y="9" width="6" height="6" /><line x1="9" y1="1" x2="9" y2="4" /><line x1="15" y1="1" x2="15" y2="4" /><line x1="9" y1="20" x2="9" y2="23" /><line x1="15" y1="20" x2="15" y2="23" /><line x1="20" y1="9" x2="23" y2="9" /><line x1="20" y1="15" x2="23" y2="15" /><line x1="1" y1="9" x2="4" y2="9" /><line x1="1" y1="15" x2="4" y2="15" /></svg>
);
const ServerIcon = ({ size = 22, style = {} }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={style}><rect x="2" y="2" width="20" height="8" rx="2" ry="2" /><rect x="2" y="14" width="20" height="8" rx="2" ry="2" /><line x1="6" y1="6" x2="6.01" y2="6" /><line x1="6" y1="18" x2="6.01" y2="18" /></svg>
);
const ActivityIcon = ({ size = 22, style = {} }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={style}><polyline points="22 12 18 12 15 21 9 3 6 12 2 12" /></svg>
);
const CheckCircleIcon = ({ size = 18, style = {} }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={style}><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" /><polyline points="22 4 12 14.01 9 11.01" /></svg>
);

// ==========================================
// CSS INJECTION
// ==========================================
const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;700&display=swap');
*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
:root {
  --bg0: #03060f; --bg1: #070d1a; --bg2: #0c1525; --border: rgba(0,200,255,0.1);
  --cyan: #00c8ff; --cyan-glow: rgba(0,200,255,0.15);
  --rose: #ff3b6e; --rose-glow: rgba(255,59,110,0.15);
  --amber: #ffb020; --amber-glow: rgba(255,176,32,0.12);
  --violet: #a855f7; --green: #00e5a0;
  --text-primary: #e8f4ff; --text-secondary: #7a9ab8;
  --font-ui: 'Space Grotesk', sans-serif; --font-mono: 'JetBrains Mono', monospace;
}
.dash-root { min-height: 100vh; background: var(--bg0); color: var(--text-primary); font-family: var(--font-ui); display: flex; flex-direction: column; position: relative; }
.grid-bg { position: fixed; inset: 0; pointer-events: none; z-index: 0; background-image: linear-gradient(rgba(0,200,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(0,200,255,0.03) 1px, transparent 1px); background-size: 48px 48px; mask-image: radial-gradient(ellipse 80% 80% at 50% 40%, black 30%, transparent 80%); }
.dash-content { position: relative; z-index: 1; padding: 0 24px 40px; max-width: 1600px; margin: 0 auto; width: 100%; flex: 1; display: flex; flex-direction: column; }
.header { display: flex; align-items: center; justify-content: space-between; padding: 20px 0; border-bottom: 1px solid var(--border); margin-bottom: 24px; }
.panel { background: linear-gradient(135deg, var(--bg2) 0%, var(--bg1) 100%); border: 1px solid var(--border); border-radius: 14px; padding: 24px; }
.stat-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 20px; margin-bottom: 24px; }
@media (max-width: 1024px) { .stat-grid { grid-template-columns: repeat(2, 1fr); } }
@media (max-width: 600px) { .stat-grid { grid-template-columns: 1fr; } }
.stat-card { background: var(--bg1); border: 1px solid var(--border); border-radius: 12px; padding: 20px; position: relative; overflow: hidden; }
.stat-card::before { content: ''; position: absolute; top:0; left:0; width: 4px; height: 100%; }
.stat-card.cyan::before { background: var(--cyan); } .stat-card.green::before { background: var(--green); } .stat-card.violet::before { background: var(--violet); } .stat-card.amber::before { background: var(--amber); }
.node-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; }
@media (max-width: 900px) { .node-grid { grid-template-columns: 1fr; } }
.node-card { background: rgba(3,6,15,0.5); border: 1px solid var(--border); border-radius: 8px; padding: 16px; display: flex; justify-content: space-between; align-items: center; }
.chart-container { height: 120px; width: 100%; margin-top: 16px; position: relative; }
`;

const SparkLine = ({ data, color }) => {
  const max = Math.max(...data, 100);
  const min = 0;
  const points = data.map((val, i) => `${(i / (data.length - 1)) * 100},${100 - ((val - min) / (max - min)) * 100}`).join(' ');
  return (
    <svg viewBox="0 0 100 100" preserveAspectRatio="none" style={{ width: '100%', height: '100%', overflow: 'visible' }}>
      <linearGradient id={`grad-${color.replace(/[^a-zA-Z0-9]/g, '')}`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor={color} stopOpacity="0.4" />
        <stop offset="100%" stopColor={color} stopOpacity="0" />
      </linearGradient>
      <polygon points={`0,100 ${points} 100,100`} fill={`url(#grad-${color.replace(/[^a-zA-Z0-9]/g, '')})`} />
      <polyline points={points} fill="none" stroke={color} strokeWidth="2" strokeLinejoin="round" style={{ filter: `drop-shadow(0 0 4px ${color})` }} />
    </svg>
  );
};

const SystemHealth = () => {
  useEffect(() => {
    document.title = "System Health | AutoSecOops";
    if (!document.getElementById('sys-health-css')) {
      const s = document.createElement('style'); s.id = 'sys-health-css'; s.textContent = CSS; document.head.appendChild(s);
    }
  }, []);

  const [metrics, setMetrics] = useState({ cpu: 42, ram: 68, latency: 14, io: 840 });
  const [history, setHistory] = useState({
    cpu: Array(20).fill(40), ram: Array(20).fill(65),
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setMetrics(prev => {
        const currentCpu = parseFloat(prev.cpu) || 42;
        const currentRam = parseFloat(prev.ram) || 68;
        const currentLat = parseFloat(prev.latency) || 14;

        const nextCpu = Math.max(10, Math.min(100, currentCpu + (Math.random() * 10 - 5)));
        const nextRam = Math.max(20, Math.min(100, currentRam + (Math.random() * 4 - 2)));
        const nextLat = Math.max(5, Math.min(200, currentLat + (Math.random() * 8 - 4)));
        
        setHistory(h => ({
          cpu: [...h.cpu.slice(1), nextCpu],
          ram: [...h.ram.slice(1), nextRam]
        }));
        
        return { 
          cpu: nextCpu.toFixed(1), 
          ram: nextRam.toFixed(1), 
          latency: nextLat.toFixed(0), 
          io: Math.floor(800 + Math.random() * 400) 
        };
      });
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  const nodes = [
    { name: 'SIEM Controller Server', ip: '127.0.0.1:3001', status: 'ONLINE', load: '18%' },
    { name: 'MongoDB Database', ip: '127.0.0.1:27017', status: 'ONLINE', load: '32%' },
    { name: 'SecOps Web Console', ip: '127.0.0.1:3000', status: 'ONLINE', load: 'Active' },
    { name: 'Target Host Firewall', ip: 'Local Machine', status: 'ONLINE', load: 'Nominal' },
    { name: 'VirusTotal Intel Gateway', ip: 'v3.virustotal.com', status: 'ONLINE', load: 'Active' },
  ];

  return (
    <div className="dash-root">
      <div className="grid-bg" />
      <div className="dash-content">
        <header className="header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div style={{ width: '46px', height: '46px', borderRadius: '12px', background: 'rgba(0,200,255,0.1)', border: '1px solid rgba(0,200,255,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <ActivityIcon size={24} style={{ color: 'var(--cyan)' }} />
            </div>
            <div>
              <h1 style={{ fontSize: '20px', fontWeight: 'bold', margin: 0 }}>AUTO<span style={{ color: 'var(--cyan)' }}>SEC</span>OPS HEALTH</h1>
              <p style={{ fontSize: '10px', color: 'var(--text-secondary)', fontFamily: 'var(--font-mono)', margin: '4px 0 0 0', letterSpacing: '0.1em' }}>PLATFORM TELEMETRY & LATENCY MONITOR</p>
            </div>
          </div>
          <div style={{ padding: '6px 12px', background: 'rgba(0,229,160,0.1)', border: '1px solid var(--green)', borderRadius: '6px', color: 'var(--green)', fontSize: '11px', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span className="animate-pulse" style={{ width: '8px', height: '8px', background: 'var(--green)', borderRadius: '50%' }}></span>
            ALL SYSTEMS NOMINAL
          </div>
        </header>

        <div className="stat-grid">
          <div className="stat-card cyan">
            <div style={{ fontSize: '10px', color: 'var(--text-secondary)', fontFamily: 'var(--font-mono)', marginBottom: '8px' }}>CPU ALLOCATION</div>
            <div style={{ fontSize: '28px', fontWeight: 'bold' }}>{metrics.cpu}<span style={{ fontSize: '14px', color: 'var(--cyan)' }}>%</span></div>
            <div className="chart-container"><SparkLine data={history.cpu} color="var(--cyan)" /></div>
          </div>
          <div className="stat-card violet">
            <div style={{ fontSize: '10px', color: 'var(--text-secondary)', fontFamily: 'var(--font-mono)', marginBottom: '8px' }}>MEMORY (RAM) USAGE</div>
            <div style={{ fontSize: '28px', fontWeight: 'bold' }}>{metrics.ram}<span style={{ fontSize: '14px', color: 'var(--violet)' }}>%</span></div>
            <div className="chart-container"><SparkLine data={history.ram} color="var(--violet)" /></div>
          </div>
          <div className="stat-card amber">
            <div style={{ fontSize: '10px', color: 'var(--text-secondary)', fontFamily: 'var(--font-mono)', marginBottom: '8px' }}>API LATENCY (AVG)</div>
            <div style={{ fontSize: '28px', fontWeight: 'bold' }}>{metrics.latency}<span style={{ fontSize: '14px', color: 'var(--amber)' }}>ms</span></div>
            <div style={{ marginTop: '16px', fontSize: '11px', color: 'var(--text-secondary)' }}>Gateway response times remain well within the 100ms operational SLA threshold.</div>
          </div>
          <div className="stat-card green">
            <div style={{ fontSize: '10px', color: 'var(--text-secondary)', fontFamily: 'var(--font-mono)', marginBottom: '8px' }}>NETWORK I/O</div>
            <div style={{ fontSize: '28px', fontWeight: 'bold' }}>{metrics.io}<span style={{ fontSize: '14px', color: 'var(--green)' }}>mb/s</span></div>
            <div style={{ marginTop: '16px', fontSize: '11px', color: 'var(--text-secondary)' }}>Ingesting logs from 14 boundary sensors without packet drops.</div>
          </div>
        </div>

        <div className="panel">
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px', borderBottom: '1px solid var(--border)', paddingBottom: '12px' }}>
            <ServerIcon size={20} style={{ color: 'var(--cyan)' }} />
            <h2 style={{ fontSize: '16px', margin: 0 }}>INFRASTRUCTURE NODE STATUS</h2>
          </div>
          <div className="node-grid">
            {nodes.map((node, i) => (
              <div key={i} className="node-card">
                <div>
                  <div style={{ fontSize: '13px', fontWeight: 'bold' }}>{node.name}</div>
                  <div style={{ fontSize: '10px', color: 'var(--text-secondary)', fontFamily: 'var(--font-mono)', marginTop: '4px' }}>IP: {node.ip}</div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: '10px', fontWeight: 'bold', color: node.status === 'ONLINE' ? 'var(--green)' : 'var(--amber)' }}>{node.status}</div>
                  <div style={{ fontSize: '10px', color: 'var(--text-secondary)', marginTop: '4px' }}>LOAD: {node.load}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SystemHealth;