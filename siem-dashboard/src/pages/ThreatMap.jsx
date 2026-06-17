import React, { useEffect, useRef, useState } from 'react';
import { dashboardAPI, createSSEStream } from '../services/api';

// ==========================================
// HIGH-CONTRAST SECURE CUSTOM INLINE SVGS
// ==========================================
const ShieldIcon = ({ size = 22, style = {} }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={style}><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>
);
const CrosshairIcon = ({ size = 22, style = {} }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={style}><circle cx="12" cy="12" r="10"/><line x1="22" y1="12" x2="18" y2="12"/><line x1="6" y1="12" x2="2" y2="12"/><line x1="12" y1="6" x2="12" y2="2"/><line x1="12" y1="22" x2="12" y2="18"/></svg>
);

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;700&display=swap');
*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
:root {
  --bg0: #03060f; --bg1: #070d1a; --bg2: #0c1525; --border: rgba(0,200,255,0.1);
  --cyan: #00c8ff; --rose: #ff3b6e; --amber: #ffb020;
  --text-primary: #e8f4ff; --text-secondary: #7a9ab8;
  --font-ui: 'Space Grotesk', sans-serif; --font-mono: 'JetBrains Mono', monospace;
}
.dash-root { min-height: 100vh; background: var(--bg0); color: var(--text-primary); font-family: var(--font-ui); display: flex; flex-direction: column; overflow: hidden; position: relative; }
.grid-bg { position: fixed; inset: 0; pointer-events: none; z-index: 0; background-image: linear-gradient(rgba(0,200,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(0,200,255,0.03) 1px, transparent 1px); background-size: 48px 48px; mask-image: radial-gradient(ellipse 80% 80% at 50% 40%, black 30%, transparent 80%); }
.dash-content { position: relative; z-index: 1; padding: 0 24px 24px; max-width: 1600px; margin: 0 auto; width: 100%; flex: 1; display: flex; flex-direction: column; }
.header { display: flex; align-items: center; justify-content: space-between; padding: 20px 0; border-bottom: 1px solid var(--border); margin-bottom: 24px; flex-shrink: 0; }
.map-container { flex: 1; background: #02040a; border: 1px solid var(--border); border-radius: 14px; position: relative; overflow: hidden; display: flex; box-shadow: inset 0 0 100px rgba(0,200,255,0.05); min-height: 500px; }
.radar-canvas { position: absolute; inset: 0; width: 100%; height: 100%; display: block; }
.live-log-panel { position: absolute; right: 0; top: 0; bottom: 0; width: 320px; background: rgba(7, 13, 26, 0.85); border-left: 1px solid var(--border); backdrop-filter: blur(10px); padding: 20px; display: flex; flex-direction: column; z-index: 10; }
@media (max-width: 768px) { .live-log-panel { display: none; } }
.log-entry { font-family: var(--font-mono); font-size: 10px; padding: 10px; border-bottom: 1px solid rgba(255,255,255,0.05); display: flex; flex-direction: column; gap: 4px; animation: fadeIn 0.3s ease; }
@keyframes fadeIn { from { opacity: 0; transform: translateX(10px); } to { opacity: 1; transform: translateX(0); } }
`;

const ThreatMap = () => {
  useEffect(() => {
    document.title = "Threat Intelligence Map | AutoSecOops";
    if (!document.getElementById('threatmap-css')) {
      const s = document.createElement('style'); s.id = 'threatmap-css'; s.textContent = CSS; document.head.appendChild(s);
    }
  }, []);

  const canvasRef = useRef(null);
  const [logs, setLogs] = useState([]);
  const attacksRef = useRef([]);

  // Spawn an attack vector on the canvas from a real log
  const spawnAttack = (canvas, ip, country, severity) => {
    if (!canvas) return;
    const cx = canvas.width / 2;
    const cy = canvas.height / 2;
    const startAngle = Math.random() * Math.PI * 2;
    const distance = Math.max(canvas.width, canvas.height);
    const isCritical = severity === 'critical' || severity === 'high';
    const isLAN = country === 'LAN';
    attacksRef.current.push({
      x: cx + Math.cos(startAngle) * distance,
      y: cy + Math.sin(startAngle) * distance,
      targetX: cx, targetY: cy,
      progress: 0,
      speed: 0.005 + Math.random() * 0.008,
      color: isLAN ? '#00e5a0' : (isCritical ? '#ff3b6e' : '#ffb020'),
      ip, country,
    });
    setLogs(prev => [{ id: Date.now(), ip, country: country || 'UNKNOWN', crit: isCritical, lan: isLAN }, ...prev].slice(0, 15));
  };

  // Fetch initial top sources from real DB
  useEffect(() => {
    dashboardAPI.getTopSources(20).then(res => {
      const sources = Array.isArray(res?.data) ? res.data : [];
      sources.forEach(s => {
        if (s.ip) spawnAttack(canvasRef.current, s.ip, s.country || 'Unknown', s.attacks > 50 ? 'critical' : 'high');
      });
    }).catch(() => {});
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // SSE real-time new logs
  useEffect(() => {
    const es = createSSEStream(
      (log) => {
        const ip = log.source?.ip || '';
        const country = log.source?.country || 'Unknown';
        if (ip) spawnAttack(canvasRef.current, ip, country, log.severity);
      },
      () => {} // alerts not needed here
    );
    return () => es.close();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Advanced Canvas Radar Animation
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationId;
    let angle = 0;
    const attacks = attacksRef.current;

    const resize = () => {
      const rect = canvas.parentElement.getBoundingClientRect();
      const isMobile = window.innerWidth <= 768;
      canvas.width = isMobile ? rect.width : rect.width - 320;
      canvas.height = rect.height;
    };
    window.addEventListener('resize', resize);
    resize();

    const draw = () => {
      const W = canvas.width || 800;
      const H = canvas.height || 500;
      if (!W || !H) { animationId = requestAnimationFrame(draw); return; }
      const cx = W / 2;
      const cy = H / 2;

      // Dark fade for trail effect
      ctx.fillStyle = 'rgba(2, 4, 10, 0.15)';
      ctx.fillRect(0, 0, W, H);

      // Draw Grid
      ctx.strokeStyle = 'rgba(0, 200, 255, 0.05)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(cx, 0); ctx.lineTo(cx, H);
      ctx.moveTo(0, cy); ctx.lineTo(W, cy);
      ctx.stroke();

      // Draw Concentric Radar Rings
      for(let i=1; i<=4; i++) {
        ctx.beginPath();
        ctx.arc(cx, cy, i * 150, 0, Math.PI * 2);
        ctx.strokeStyle = i % 2 === 0 ? 'rgba(0, 200, 255, 0.15)' : 'rgba(0, 200, 255, 0.05)';
        ctx.stroke();
      }

      // Draw Radar Sweep
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(angle);
      const sweep = ctx.createConicGradient(0, 0, 0);
      sweep.addColorStop(0, 'rgba(0, 200, 255, 0.4)');
      sweep.addColorStop(0.1, 'rgba(0, 200, 255, 0)');
      sweep.addColorStop(1, 'rgba(0, 200, 255, 0)');
      ctx.fillStyle = sweep;
      ctx.beginPath();
      ctx.moveTo(0,0);
      ctx.arc(0, 0, Math.max(W, H), 0, Math.PI * 2);
      ctx.fill();
      
      // Sweep leading line
      ctx.beginPath();
      ctx.moveTo(0,0);
      ctx.lineTo(Math.max(W, H), 0);
      ctx.strokeStyle = 'rgba(0, 200, 255, 0.8)';
      ctx.stroke();
      ctx.restore();

      angle += 0.03;

      // Draw Attacks
      for (let i = attacks.length - 1; i >= 0; i--) {
        let a = attacks[i];
        a.progress += a.speed;
        
        const currentX = a.x + (a.targetX - a.x) * a.progress;
        const currentY = a.y + (a.targetY - a.y) * a.progress;

        // Draw trail
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(currentX, currentY);
        ctx.strokeStyle = a.color + '40'; // add transparency
        ctx.lineWidth = 2;
        ctx.stroke();

        // Draw leading packet
        ctx.beginPath();
        ctx.arc(currentX, currentY, 3, 0, Math.PI * 2);
        ctx.fillStyle = a.color;
        ctx.shadowColor = a.color;
        ctx.shadowBlur = 10;
        ctx.fill();
        ctx.shadowBlur = 0;

        if (a.progress >= 1) {
          // Impact explosion
          ctx.beginPath();
          ctx.arc(cx, cy, 20, 0, Math.PI * 2);
          ctx.fillStyle = a.color + '80';
          ctx.fill();
          attacks.splice(i, 1);
        }
      }

      // Draw Central Server
      ctx.beginPath();
      ctx.arc(cx, cy, 8, 0, Math.PI * 2);
      ctx.fillStyle = '#00c8ff';
      ctx.shadowColor = '#00c8ff';
      ctx.shadowBlur = 15;
      ctx.fill();
      ctx.shadowBlur = 0;

      animationId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <div className="dash-root">
      <div className="grid-bg" />
      <div className="dash-content">
        <header className="header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div style={{ width: '46px', height: '46px', borderRadius: '12px', background: 'rgba(255,59,110,0.1)', border: '1px solid rgba(255,59,110,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <CrosshairIcon size={24} style={{ color: 'var(--rose)' }} />
            </div>
            <div>
              <h1 style={{ fontSize: '20px', fontWeight: 'bold', margin: 0 }}>AUTO<span style={{ color: 'var(--cyan)' }}>SEC</span>OPS MAP</h1>
              <p style={{ fontSize: '10px', color: 'var(--text-secondary)', fontFamily: 'var(--font-mono)', margin: '4px 0 0 0', letterSpacing: '0.1em' }}>GEOSPATIAL INGRESS TRAJECTORY</p>
            </div>
          </div>
          <div style={{ padding: '6px 12px', background: 'rgba(255,59,110,0.1)', border: '1px solid var(--rose)', borderRadius: '6px', color: 'var(--rose)', fontSize: '11px', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span className="animate-pulse" style={{ width: '8px', height: '8px', background: 'var(--rose)', borderRadius: '50%' }}></span>
            RADAR ACTIVE
          </div>
        </header>

        <div className="map-container">
          <canvas ref={canvasRef} className="radar-canvas"></canvas>
          
          <div className="live-log-panel">
            <h3 style={{ fontSize: '12px', color: 'var(--cyan)', borderBottom: '1px solid var(--border)', paddingBottom: '10px', marginBottom: '10px', letterSpacing: '0.1em', margin: 0 }}>
              LIVE INGRESS STREAM
            </h3>
            <div style={{ flex: 1, overflowY: 'auto' }}>
              {logs.map(log => (
                <div key={log.id} className="log-entry">
                  <div style={{ display: 'flex', justifyContent: 'space-between', color: log.lan ? '#00e5a0' : log.crit ? 'var(--rose)' : 'var(--amber)' }}>
                    <span>{log.lan ? '[LAN]' : log.crit ? '[CRITICAL]' : '[WARNING]'}</span>
                    <span>{new Date(log.id).toLocaleTimeString()}</span>
                  </div>
                  <div style={{ color: '#fff' }}>ORIGIN: {log.ip}</div>
                  <div style={{ color: 'var(--text-secondary)' }}>{log.lan ? 'HOST' : 'GEO'}: {log.country}</div>
                </div>
              ))}
              {logs.length === 0 && <div style={{ color: 'var(--text-secondary)', fontSize: '10px', textAlign: 'center', marginTop: '20px', fontFamily: 'var(--font-mono)' }}>Waiting for ingress data...</div>}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ThreatMap;