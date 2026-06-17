import React, { useState, useEffect } from 'react';
import { virusTotalAPI, logsAPI } from '../services/api';

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;700&display=swap');
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
:root{
  --bg0:#03060f;--bg1:#070d1a;--bg2:#0c1525;--border:rgba(0,200,255,0.1);--border-hi:rgba(0,200,255,0.26);
  --cyan:#00c8ff;--rose:#ff3b6e;--amber:#ffb020;--green:#00e5a0;--violet:#a855f7;
  --text:#e8f4ff;--text-2:#7a9ab8;--text-3:#3a5570;
  --font-ui:'Space Grotesk',sans-serif;--font-mono:'JetBrains Mono',monospace;
}
.vt-root{min-height:100vh;background:var(--bg0);color:var(--text);font-family:var(--font-ui);position:relative;}
.grid-bg{position:fixed;inset:0;pointer-events:none;z-index:0;background-image:linear-gradient(rgba(0,200,255,0.03) 1px,transparent 1px),linear-gradient(90deg,rgba(0,200,255,0.03) 1px,transparent 1px);background-size:48px 48px;mask-image:radial-gradient(ellipse 80% 80% at 50% 40%,black 30%,transparent 80%)}
.vt-wrap{position:relative;z-index:1;padding:0 24px 40px;max-width:1400px;margin:0 auto}
.header{display:flex;align-items:center;justify-content:space-between;padding:20px 0;border-bottom:1px solid var(--border);margin-bottom:24px;flex-wrap:wrap;gap:12px}
.brand{display:flex;align-items:center;gap:14px}
.brand-icon{width:46px;height:46px;display:flex;align-items:center;justify-content:center;background:linear-gradient(135deg,rgba(0,200,255,0.14),rgba(0,200,255,0.04));border:1px solid var(--border-hi);border-radius:12px;color:var(--cyan);font-size:22px}
.brand-name{font-size:19px;font-weight:700;letter-spacing:.1em;color:#fff}
.brand-name span{color:var(--cyan)}
.brand-sub{font-family:var(--font-mono);font-size:9.5px;color:var(--text-2);letter-spacing:.14em;margin-top:3px}
.live-pill{display:inline-flex;align-items:center;gap:7px;padding:8px 14px;border-radius:8px;background:rgba(0,200,255,0.06);border:1px solid rgba(0,200,255,0.2);font-family:var(--font-mono);font-size:10px;font-weight:700;color:var(--cyan);letter-spacing:.08em}
.live-dot{width:7px;height:7px;border-radius:50%;background:var(--cyan);box-shadow:0 0 0 3px rgba(0,200,255,0.2);animation:pulse 2s ease-in-out infinite}
@keyframes pulse{0%,100%{box-shadow:0 0 0 3px rgba(0,200,255,0.2)}50%{box-shadow:0 0 0 6px rgba(0,200,255,0.05)}}
.panel{background:linear-gradient(135deg,var(--bg2),var(--bg1));border:1px solid var(--border);border-radius:14px;padding:24px;margin-bottom:20px}
.scan-row{display:flex;gap:12px;align-items:flex-end}
.scan-input{flex:1;height:48px;background:rgba(3,6,15,0.8);border:1px solid var(--border);border-radius:10px;color:#fff;font-family:var(--font-mono);font-size:13px;padding:0 16px;outline:none;transition:border-color .18s}
.scan-input:focus{border-color:var(--border-hi)}
.scan-btn{height:48px;padding:0 28px;background:rgba(0,200,255,0.12);border:1px solid rgba(0,200,255,0.35);border-radius:10px;color:var(--cyan);font-family:var(--font-mono);font-size:12px;font-weight:700;cursor:pointer;letter-spacing:.06em;transition:all .18s;white-space:nowrap}
.scan-btn:hover:not(:disabled){background:rgba(0,200,255,0.22);color:#fff}
.scan-btn:disabled{opacity:.5;cursor:not-allowed}
.quick-ips{display:flex;gap:8px;flex-wrap:wrap;margin-top:12px}
.quick-ip{padding:5px 12px;background:rgba(0,200,255,0.06);border:1px solid rgba(0,200,255,0.15);border-radius:6px;font-family:var(--font-mono);font-size:11px;color:var(--text-2);cursor:pointer;transition:all .15s}
.quick-ip:hover{border-color:var(--cyan);color:var(--cyan)}
.result-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:16px;margin-bottom:20px}
@media(max-width:900px){.result-grid{grid-template-columns:repeat(2,1fr)}}
.stat-card{background:var(--bg2);border:1px solid var(--border);border-radius:12px;padding:18px;position:relative;overflow:hidden}
.stat-card::before{content:'';position:absolute;top:0;left:0;right:0;height:2px}
.stat-card.green::before{background:linear-gradient(90deg,transparent,var(--green),transparent)}
.stat-card.rose::before{background:linear-gradient(90deg,transparent,var(--rose),transparent)}
.stat-card.amber::before{background:linear-gradient(90deg,transparent,var(--amber),transparent)}
.stat-card.cyan::before{background:linear-gradient(90deg,transparent,var(--cyan),transparent)}
.stat-label{font-family:var(--font-mono);font-size:10px;color:var(--text-2);letter-spacing:.1em;margin-bottom:8px}
.stat-value{font-size:28px;font-weight:700;color:#fff}
.stat-sub{font-family:var(--font-mono);font-size:10px;margin-top:4px}
.detail-table{width:100%;border-collapse:collapse}
.detail-table th{padding:12px 16px;background:rgba(3,6,15,0.8);border-bottom:1px solid var(--border);font-family:var(--font-mono);font-size:10px;color:var(--text-2);text-transform:uppercase;letter-spacing:.08em;text-align:left}
.detail-table td{padding:12px 16px;border-bottom:1px solid rgba(0,200,255,0.05);font-family:var(--font-mono);font-size:12px;color:var(--text)}
.detail-table tr:last-child td{border-bottom:none}
.detail-table tr:hover td{background:rgba(0,200,255,0.03)}
.badge{font-family:var(--font-mono);font-size:9px;font-weight:700;padding:3px 8px;border-radius:5px;border:1px solid}
.badge-clean{background:rgba(0,229,160,0.08);color:var(--green);border-color:rgba(0,229,160,0.25)}
.badge-malicious{background:rgba(255,59,110,0.08);color:#ff7a9a;border-color:rgba(255,59,110,0.25)}
.badge-suspicious{background:rgba(255,176,32,0.08);color:var(--amber);border-color:rgba(255,176,32,0.25)}
.badge-unknown{background:rgba(0,200,255,0.06);color:var(--cyan);border-color:rgba(0,200,255,0.2)}
.error-box{padding:16px;background:rgba(255,59,110,0.08);border:1px solid rgba(255,59,110,0.25);border-radius:10px;color:#ff7a9a;font-family:var(--font-mono);font-size:12px}
.loading-bar{height:3px;background:rgba(0,200,255,0.1);border-radius:3px;overflow:hidden;margin-top:16px}
.loading-bar::after{content:'';display:block;height:100%;width:40%;background:linear-gradient(90deg,transparent,var(--cyan),transparent);animation:slide 1.4s ease-in-out infinite}
@keyframes slide{0%{margin-left:-40%}100%{margin-left:100%}}
.empty-state{text-align:center;padding:48px;color:var(--text-3);font-family:var(--font-mono);font-size:11px;letter-spacing:.1em}
`;

function injectCSS() {
  if (!document.getElementById('vt-css')) {
    const s = document.createElement('style');
    s.id = 'vt-css';
    s.textContent = CSS;
    document.head.appendChild(s);
  }
}

const VirusTotalScan = () => {
  useEffect(() => {
    document.title = "VirusTotal Scanner | AutoSecOops";
    injectCSS();
  }, []);

  const [ip, setIp] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [recentIps, setRecentIps] = useState([]);

  // Load recent source IPs from logs for quick scan
  useEffect(() => {
    logsAPI.getLogs({ limit: 50 }).then(res => {
      const logs = res?.data?.data || [];
      const ips = [...new Set(logs.map(l => l.source?.ip).filter(Boolean))].slice(0, 6);
      setRecentIps(ips);
    }).catch(() => {});
  }, []);

  const handleScan = async (scanIp) => {
    const target = scanIp || ip.trim();
    if (!target) return;
    setIp(target);
    setLoading(true);
    setError(null);
    setResult(null);
    try {
      const { data } = await virusTotalAPI.scanIp(target);
      setResult(data);
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Scan failed');
    } finally {
      setLoading(false);
    }
  };

  const attrs = result?.data?.attributes;
  const stats = attrs?.last_analysis_stats;
  const engines = attrs?.last_analysis_results ? Object.entries(attrs.last_analysis_results) : [];
  const maliciousCount = stats?.malicious || 0;
  const suspiciousCount = stats?.suspicious || 0;
  const cleanCount = stats?.harmless || 0;
  const totalEngines = engines.length || 0;
  const reputation = attrs?.reputation || 0;
  const country = attrs?.country || 'N/A';
  const asOwner = attrs?.as_owner || 'N/A';

  const getVerdictBadge = (category) => {
    if (category === 'malicious') return 'badge badge-malicious';
    if (category === 'suspicious') return 'badge badge-suspicious';
    if (category === 'harmless' || category === 'undetected') return 'badge badge-clean';
    return 'badge badge-unknown';
  };

  return (
    <div className="vt-root">
      <div className="grid-bg" />
      <div className="vt-wrap">

        <header className="header">
          <div className="brand">
            <div className="brand-icon">🦠</div>
            <div>
              <div className="brand-name">VIRUSTOTAL <span>INTELLIGENCE</span></div>
              <div className="brand-sub">AUTOSECOPS SIEM &nbsp;·&nbsp; FILE & IP REPUTATION SCANNER</div>
            </div>
          </div>
          <div className="live-pill">
            <div className="live-dot" />
            VIRUSTOTAL API ACTIVE
          </div>
        </header>

        {/* Scan Input Panel */}
        <div className="panel">
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--text-2)', marginBottom: 12, letterSpacing: '.06em' }}>
            ENTER IP ADDRESS TO SCAN AGAINST 70+ SECURITY ENGINES
          </div>
          <div className="scan-row">
            <input
              className="scan-input"
              type="text"
              placeholder="e.g. 185.220.101.5"
              value={ip}
              onChange={e => setIp(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleScan()}
            />
            <button className="scan-btn" onClick={() => handleScan()} disabled={loading || !ip.trim()}>
              {loading ? 'SCANNING...' : '⚡ SCAN IP'}
            </button>
          </div>

          {recentIps.length > 0 && (
            <div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--text-3)', letterSpacing: '.1em', margin: '12px 0 8px' }}>
                QUICK SCAN — RECENT LOG SOURCE IPs:
              </div>
              <div className="quick-ips">
                {recentIps.map(rip => (
                  <button key={rip} className="quick-ip" onClick={() => handleScan(rip)}>{rip}</button>
                ))}
              </div>
            </div>
          )}

          {loading && <div className="loading-bar" />}
          {error && <div className="error-box" style={{ marginTop: 16 }}>⚠ {error}</div>}
        </div>

        {/* Results */}
        {attrs && (
          <>
            {/* Stats Cards */}
            <div className="result-grid">
              <div className={`stat-card ${maliciousCount > 0 ? 'rose' : 'green'}`}>
                <div className="stat-label">MALICIOUS DETECTIONS</div>
                <div className="stat-value" style={{ color: maliciousCount > 0 ? 'var(--rose)' : 'var(--green)' }}>{maliciousCount}</div>
                <div className="stat-sub" style={{ color: 'var(--text-2)' }}>of {totalEngines} engines</div>
              </div>
              <div className={`stat-card ${suspiciousCount > 0 ? 'amber' : 'green'}`}>
                <div className="stat-label">SUSPICIOUS FLAGS</div>
                <div className="stat-value" style={{ color: suspiciousCount > 0 ? 'var(--amber)' : 'var(--green)' }}>{suspiciousCount}</div>
                <div className="stat-sub" style={{ color: 'var(--text-2)' }}>of {totalEngines} engines</div>
              </div>
              <div className="stat-card green">
                <div className="stat-label">CLEAN RESULTS</div>
                <div className="stat-value" style={{ color: 'var(--green)' }}>{cleanCount}</div>
                <div className="stat-sub" style={{ color: 'var(--text-2)' }}>harmless engines</div>
              </div>
              <div className={`stat-card ${reputation < 0 ? 'rose' : 'cyan'}`}>
                <div className="stat-label">REPUTATION SCORE</div>
                <div className="stat-value" style={{ color: reputation < 0 ? 'var(--rose)' : 'var(--cyan)' }}>{reputation}</div>
                <div className="stat-sub" style={{ color: 'var(--text-2)' }}>{country} · {asOwner.slice(0, 20)}</div>
              </div>
            </div>

            {/* Engine Results Table */}
            <div className="panel">
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, fontWeight: 700, color: 'var(--text)', marginBottom: 16, letterSpacing: '.06em' }}>
                SECURITY ENGINE SCAN RESULTS — {ip}
                <span style={{ marginLeft: 10, fontSize: 10, color: 'var(--text-2)' }}>
                  {maliciousCount + suspiciousCount > 0
                    ? `⚠ THREAT DETECTED — ${maliciousCount} malicious, ${suspiciousCount} suspicious`
                    : '✓ NO THREATS DETECTED'}
                </span>
              </div>
              <div style={{ overflowX: 'auto', border: '1px solid var(--border)', borderRadius: 8, maxHeight: 400, overflowY: 'auto' }}>
                <table className="detail-table">
                  <thead>
                    <tr>
                      <th>Engine</th>
                      <th>Verdict</th>
                      <th>Result</th>
                      <th>Method</th>
                    </tr>
                  </thead>
                  <tbody>
                    {engines
                      .sort((a, b) => {
                        const order = { malicious: 0, suspicious: 1, harmless: 2, undetected: 3 };
                        return (order[a[1].category] ?? 4) - (order[b[1].category] ?? 4);
                      })
                      .map(([engine, data]) => (
                        <tr key={engine}>
                          <td style={{ fontWeight: 700 }}>{engine}</td>
                          <td><span className={getVerdictBadge(data.category)}>{data.category?.toUpperCase()}</span></td>
                          <td style={{ color: data.result ? 'var(--rose)' : 'var(--text-3)' }}>{data.result || '—'}</td>
                          <td style={{ color: 'var(--text-3)' }}>{data.method || '—'}</td>
                        </tr>
                      ))}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        )}

        {!attrs && !loading && !error && (
          <div className="empty-state">
            ENTER AN IP ADDRESS ABOVE TO BEGIN THREAT INTELLIGENCE SCAN
          </div>
        )}

      </div>
    </div>
  );
};

export default VirusTotalScan;
