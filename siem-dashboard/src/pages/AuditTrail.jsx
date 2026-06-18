import React, { useState, useEffect } from 'react';
import { auditAPI, alertsAPI } from '../services/api';

// ==========================================
// HIGH-CONTRAST SECURE CUSTOM INLINE SVGS
// ==========================================
const ShieldIcon = ({ size = 22, style = {} }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={style}><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>
);
const SearchIcon = ({ size = 18, style = {} }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={style}><circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" /></svg>
);
const HistoryIcon = ({ size = 22, style = {} }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={style}><path d="M12 8v4l3 3" /><path d="M3.05 11a9 9 0 1 1 .5 4m-.5 5v-5h5" /></svg>
);

// ==========================================
// CSS INJECTION
// ==========================================
const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;700&display=swap');
*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
:root {
  --bg0: #03060f; --bg1: #070d1a; --bg2: #0c1525; --border: rgba(0,200,255,0.1);
  --cyan: #00c8ff; --rose: #ff3b6e; --amber: #ffb020; --violet: #a855f7; --green: #00e5a0;
  --text-primary: #e8f4ff; --text-secondary: #7a9ab8; --text-dim: #3a5570;
  --font-ui: 'Space Grotesk', sans-serif; --font-mono: 'JetBrains Mono', monospace;
}
.dash-root { min-height: 100vh; background: var(--bg0); color: var(--text-primary); font-family: var(--font-ui); display: flex; flex-direction: column; position: relative; }
.grid-bg { position: fixed; inset: 0; pointer-events: none; z-index: 0; background-image: linear-gradient(rgba(0,200,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(0,200,255,0.03) 1px, transparent 1px); background-size: 48px 48px; mask-image: radial-gradient(ellipse 80% 80% at 50% 40%, black 30%, transparent 80%); }
.dash-content { position: relative; z-index: 1; padding: 0 24px 40px; max-width: 1600px; margin: 0 auto; width: 100%; flex: 1; display: flex; flex-direction: column;}
.header { display: flex; align-items: center; justify-content: space-between; padding: 20px 0; border-bottom: 1px solid var(--border); margin-bottom: 24px; }
.panel { background: linear-gradient(135deg, var(--bg2) 0%, var(--bg1) 100%); border: 1px solid var(--border); border-radius: 14px; padding: 24px; }
.search-input { width: 100%; height: 44px; background: rgba(255,255,255,0.02); border: 1px solid var(--border); border-radius: 8px; padding: 0 16px 0 44px; color: #fff; font-family: var(--font-mono); font-size: 13px; outline: none; transition: border-color 0.2s; }
.search-input:focus { border-color: var(--cyan); }
.table { width: 100%; border-collapse: collapse; text-align: left; font-size: 13px; }
.th { padding: 16px; background-color: rgba(15, 23, 34, 0.6); border-bottom: 2px solid var(--border); color: var(--text-secondary); font-family: var(--font-mono); font-size: 11px; font-weight: bold; text-transform: uppercase; letter-spacing: 0.08em; }
.td { padding: 16px; border-bottom: 1px solid var(--border); color: var(--text-primary); }
.action-badge { padding: 4px 8px; border-radius: 4px; font-size: 10px; font-weight: bold; font-family: var(--font-mono); border: 1px solid; }
`;

const AuditTrail = () => {
  useEffect(() => {
    document.title = "Audit Trail | AutoSecOops";
    if (!document.getElementById('audit-css')) {
      const s = document.createElement('style'); s.id = 'audit-css'; s.textContent = CSS; document.head.appendChild(s);
    }
  }, []);

  const [search, setSearch] = useState('');
  const [logs, setLogs] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [blockedMap, setBlockedMap] = useState({});
  const [isTogglingMap, setIsTogglingMap] = useState({});

  const loadAuditLogs = () => {
    setIsLoading(true);
    auditAPI.list()
      .then(res => {
        const logList = Array.isArray(res.data) ? res.data : [];
        setLogs(logList);
        
        // Dynamically compute the current blocked status of each IP based on log history
        const initialBlocked = {};
        [...logList].reverse().forEach(log => {
          const ip = log.details?.ipAddress || log.ipAddress;
          if (ip) {
            if (log.action === 'IP_BLOCKED') {
              initialBlocked[ip] = true;
            } else if (log.action === 'IP_UNBLOCKED') {
              initialBlocked[ip] = false;
            }
          }
        });
        setBlockedMap(initialBlocked);
      })
      .catch(() => setLogs([]))
      .finally(() => setIsLoading(false));
  };

  useEffect(() => {
    loadAuditLogs();
  }, []);

  const handleToggleIPBlock = async (ip, isCurrentlyBlocked) => {
    if (!ip) return;
    setIsTogglingMap(prev => ({ ...prev, [ip]: true }));
    try {
      if (isCurrentlyBlocked) {
        await alertsAPI.unblockIpAddress(ip);
        setBlockedMap(prev => ({ ...prev, [ip]: false }));
      } else {
        await alertsAPI.blockIpAddress(ip);
        setBlockedMap(prev => ({ ...prev, [ip]: true }));
      }
      
      // Reload logs so the new action appears in the table list instantly!
      auditAPI.list()
        .then(res => setLogs(Array.isArray(res.data) ? res.data : []))
        .catch(() => {});
    } catch (e) {
      console.error('Failed to toggle IP containment status:', e);
    } finally {
      setIsTogglingMap(prev => ({ ...prev, [ip]: false }));
    }
  };

  const filteredLogs = logs.filter(log =>
    (log.user_id?.name || '').toLowerCase().includes(search.toLowerCase()) ||
    (log.action || '').toLowerCase().includes(search.toLowerCase()) ||
    (log.resource || '').toLowerCase().includes(search.toLowerCase())
  );

  const getBadgeStyle = (action = '') => {
    if (action.includes('CREATED')) return { color: 'var(--green)', borderColor: 'var(--green)', background: 'rgba(0,229,160,0.1)' };
    if (action.includes('DELETED')) return { color: 'var(--rose)', borderColor: 'var(--rose)', background: 'rgba(255,59,110,0.1)' };
    if (action.includes('UPDATED') || action.includes('ACKNOWLEDGED')) return { color: 'var(--cyan)', borderColor: 'var(--cyan)', background: 'rgba(0,200,255,0.1)' };
    return { color: 'var(--violet)', borderColor: 'var(--violet)', background: 'rgba(168,85,247,0.1)' };
  };

  return (
    <div className="dash-root">
      <div className="grid-bg" />
      <div className="dash-content">
        <header className="header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div style={{ width: '46px', height: '46px', borderRadius: '12px', background: 'rgba(168,85,247,0.1)', border: '1px solid rgba(168,85,247,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <HistoryIcon size={24} style={{ color: 'var(--violet)', marginLeft: '11px', marginTop: '11px' }} />
            </div>
            <div>
              <h1 style={{ fontSize: '20px', fontWeight: 'bold', margin: 0 }}>AUTO<span style={{ color: 'var(--cyan)' }}>SEC</span>OPS AUDIT</h1>
              <p style={{ fontSize: '10px', color: 'var(--text-secondary)', fontFamily: 'var(--font-mono)', margin: '4px 0 0 0', letterSpacing: '0.1em' }}>CRYPTOGRAPHIC ACCOUNTABILITY TRAIL</p>
            </div>
          </div>
        </header>

        <div className="panel">
          <div style={{ position: 'relative', marginBottom: '24px' }}>
            <div style={{ position: 'absolute', left: '16px', top: '14px', color: 'var(--text-secondary)' }}><SearchIcon /></div>
            <input 
              type="text" 
              className="search-input" 
              placeholder="Search audit trail by Operator, Action, or Target Resource..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div style={{ overflowX: 'auto', border: '1px solid var(--border)', borderRadius: '8px' }}>
            <table className="table">
              <thead>
                <tr>
                  <th className="th">Timestamp (UTC)</th>
                  <th className="th">Operator</th>
                  <th className="th">Action Triggered</th>
                  <th className="th">Target Resource</th>
                  <th className="th">Origin IP</th>
                  <th className="th" style={{ textAlign: 'right' }}>SOAR Active Containment</th>
                </tr>
              </thead>
              <tbody>
                {isLoading ? (
                  <tr><td colSpan={6} className="td" style={{ textAlign: 'center', padding: '40px', color: 'var(--text-secondary)' }}>Loading audit logs...</td></tr>
                ) : filteredLogs.length > 0 ? filteredLogs.map(log => (
                  <tr key={log._id} style={{ borderBottom: '1px solid var(--border)', transition: 'background-color 0.2s' }} onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.02)'} onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}>
                    <td className="td" style={{ fontFamily: 'var(--font-mono)', color: 'var(--text-secondary)', fontSize: '11px' }}>
                      {new Date(log.timestamp).toLocaleString()}
                    </td>
                    <td className="td">
                      <div style={{ fontWeight: 'bold', color: '#fff' }}>{log.user_id?.name || 'System'}</div>
                      <div style={{ fontSize: '10px', color: 'var(--cyan)', fontFamily: 'var(--font-mono)' }}>[{log.user_id?.email || 'N/A'}]</div>
                    </td>
                    <td className="td">
                      <span className="action-badge" style={getBadgeStyle(log.action)}>{log.action}</span>
                    </td>
                    <td className="td" style={{ fontWeight: '500' }}>{log.resource}</td>
                    <td className="td" style={{ fontFamily: 'var(--font-mono)', color: 'var(--text-dim)', fontSize: '12px' }}>
                      {log.details?.ipAddress || log.ipAddress || '127.0.0.1'}
                    </td>
                    <td className="td" style={{ textAlign: 'right' }}>
                      {(() => {
                        const ip = log.details?.ipAddress || log.ipAddress;
                        // Avoid local loopbacks/system logs
                        if (!ip || ip === '127.0.0.1') {
                          return <span style={{ color: 'var(--text-dim)', fontSize: '11px', fontFamily: 'var(--font-mono)' }}>N/A</span>;
                        }
                        const isBlocked = !!blockedMap[ip];
                        const isToggling = !!isTogglingMap[ip];
                        return (
                          <button
                            onClick={() => handleToggleIPBlock(ip, isBlocked)}
                            disabled={isToggling}
                            style={{
                              fontFamily: 'var(--font-mono)',
                              fontSize: '10px',
                              fontWeight: '700',
                              padding: '6px 12px',
                              borderRadius: '6px',
                              cursor: isToggling ? 'not-allowed' : 'pointer',
                              border: '1px solid',
                              transition: 'all 0.2s ease',
                              outline: 'none',
                              color: isBlocked ? 'var(--rose)' : 'var(--cyan)',
                              borderColor: isBlocked ? 'rgba(255, 59, 110, 0.4)' : 'rgba(0, 200, 255, 0.4)',
                              background: isBlocked ? 'rgba(255, 59, 110, 0.1)' : 'rgba(0, 200, 255, 0.1)',
                            }}
                            onMouseEnter={(e) => {
                              if (!isToggling) {
                                e.currentTarget.style.background = isBlocked ? 'var(--rose)' : 'var(--cyan)';
                                e.currentTarget.style.color = '#000';
                                e.currentTarget.style.boxShadow = isBlocked ? '0 0 8px rgba(255, 59, 110, 0.4)' : '0 0 8px rgba(0, 200, 255, 0.4)';
                              }
                            }}
                            onMouseLeave={(e) => {
                              if (!isToggling) {
                                e.currentTarget.style.color = isBlocked ? 'var(--rose)' : 'var(--cyan)';
                                e.currentTarget.style.background = isBlocked ? 'rgba(255, 59, 110, 0.1)' : 'rgba(0, 200, 255, 0.1)';
                                e.currentTarget.style.boxShadow = 'none';
                              }
                            }}
                          >
                            {isToggling ? 'PROVISIONING...' : isBlocked ? 'UNBLOCK IP' : 'BLOCK IP'}
                          </button>
                        );
                      })()}
                    </td>
                  </tr>
                )) : (
                  <tr><td colSpan={6} className="td" style={{ textAlign: 'center', padding: '40px', color: 'var(--text-secondary)' }}>No audit records found.</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuditTrail;