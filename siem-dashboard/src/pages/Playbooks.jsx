import React, { useState, useEffect } from 'react';
import { alertsAPI, userAPI } from '../services/api';

// ==========================================
// HIGH-CONTRAST SECURE CUSTOM INLINE SVGS
// ==========================================
const ShieldIcon = ({ className = "text-cyan-400", size = 20, style = {} }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ minWidth: size, minHeight: size, ...style }} className={className}>
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
  </svg>
);

const BookIcon = ({ className = "text-violet-400", size = 18, style = {} }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ minWidth: size, minHeight: size, ...style }} className={className}>
    <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
    <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
  </svg>
);

const UserIcon = ({ className = "text-slate-400", size = 16, style = {} }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ minWidth: size, minHeight: size, ...style }} className={className}>
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
    <circle cx="12" cy="7" r="4" />
  </svg>
);

const CheckCircleIcon = ({ className = "text-green-400", size = 18, style = {} }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ minWidth: size, minHeight: size, ...style }} className={className}>
    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
    <polyline points="22 4 12 14.01 9 11.01" />
  </svg>
);

const CloseIcon = ({ className = "text-slate-400", size = 16, style = {} }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ minWidth: size, minHeight: size, ...style }} className={className}>
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
  </svg>
);

const ArchiveIcon = ({ className = "text-cyan-400", size = 18, style = {} }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ minWidth: size, minHeight: size, ...style }} className={className}>
    <polyline points="21 8 21 21 3 21 3 8" />
    <rect x="1" y="3" width="22" height="5" />
    <line x1="10" y1="12" x2="14" y2="12" />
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
  --border: rgba(0,200,255,0.1);
  --cyan: #00c8ff;
  --cyan-glow: rgba(0,200,255,0.15);
  --green: #00e5a0;
  --green-glow: rgba(0,229,160,0.12);
  --violet: #a855f7;
  --violet-glow: rgba(168,85,247,0.12);
  --rose: #ff3b6e;
  --text-primary: #e8f4ff;
  --text-secondary: #7a9ab8;
  --font-ui: 'Space Grotesk', sans-serif;
  --font-mono: 'JetBrains Mono', monospace;
}

.dash-root { min-height: 100vh; background: var(--bg0); color: var(--text-primary); font-family: var(--font-ui); overflow-x: hidden; position: relative; }
.grid-bg { position: fixed; inset: 0; pointer-events: none; z-index: 0; background-image: linear-gradient(rgba(0,200,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(0,200,255,0.03) 1px, transparent 1px); background-size: 48px 48px; mask-image: radial-gradient(ellipse 80% 80% at 50% 40%, black 30%, transparent 80%); }
.dash-content { position: relative; z-index: 1; padding: 0 24px 40px; max-width: 1600px; margin: 0 auto; }

/* HEADER */
.header { display: flex; align-items: center; justify-content: space-between; padding: 20px 0; border-bottom: 1px solid var(--border); margin-bottom: 30px; position: relative; }
.header::after { content: ''; position: absolute; bottom: -1px; left: 0; right: 0; height: 1px; background: linear-gradient(90deg, transparent, var(--cyan), transparent); opacity: 0.4; }
.brand { display: flex; align-items: center; gap: 16px; }
.brand-icon { position: relative; width: 46px; height: 46px; display: flex; align-items: center; justify-content: center; background: linear-gradient(135deg, rgba(168,85,247,0.15), rgba(168,85,247,0.05)); border: 1px solid rgba(168,85,247,0.25); border-radius: 12px; }
.brand-name { font-size: 20px; font-weight: 700; letter-spacing: 0.12em; color: #fff; }
.brand-name span { color: var(--violet); }
.brand-sub { font-family: var(--font-mono); font-size: 10px; color: var(--text-secondary); letter-spacing: 0.15em; margin-top: 2px; }

/* PLAYBOOK CARDS */
.playbook-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(400px, 1fr)); gap: 20px; }
.playbook-card { background: linear-gradient(135deg, var(--bg2) 0%, var(--bg1) 100%); border: 1px solid var(--border); border-radius: 12px; padding: 24px; position: relative; display: flex; flex-direction: column; gap: 16px; transition: border-color 0.2s, box-shadow 0.2s; cursor: pointer; }
.playbook-card::before { content: ''; position: absolute; top: 0; left: 0; bottom: 0; width: 4px; border-radius: 12px 0 0 12px; background: var(--violet); }
.playbook-card:hover { border-color: rgba(168,85,247,0.4); box-shadow: 0 4px 25px rgba(168,85,247,0.1); transform: translateY(-2px); }

.pb-header { display: flex; justify-content: space-between; align-items: flex-start; }
.pb-title { font-size: 16px; font-weight: 700; color: #fff; letter-spacing: 0.02em; margin-bottom: 4px; }
.pb-rule { font-family: var(--font-mono); font-size: 11px; color: var(--violet); background: var(--violet-glow); padding: 3px 8px; border-radius: 4px; border: 1px solid rgba(168,85,247,0.2); }

.pb-tags { display: flex; gap: 8px; flex-wrap: wrap; margin-top: 8px; }
.pb-tag { font-family: var(--font-mono); font-size: 10px; padding: 4px 10px; border-radius: 6px; border: 1px solid; }
.pb-tag.classification { background: rgba(0,229,160,0.06); color: var(--green); border-color: rgba(0,229,160,0.2); }
.pb-tag.direction { background: rgba(0,200,255,0.06); color: var(--cyan); border-color: rgba(0,200,255,0.2); }

.pb-meta { display: flex; justify-content: space-between; font-family: var(--font-mono); font-size: 11px; color: var(--text-secondary); border-top: 1px solid var(--border); padding-top: 16px; margin-top: auto; }
.pb-assignee { display: flex; align-items: center; gap: 6px; color: #fff; }

/* FORENSIC MODAL */
.modal-overlay { position: fixed; inset: 0; z-index: 9999; background: rgba(3, 6, 15, 0.85); backdrop-filter: blur(8px); display: flex; align-items: center; justify-content: center; padding: 20px; }
.modal-content { background: var(--bg1); border: 1px solid var(--violet); border-radius: 12px; width: 100%; max-width: 850px; box-shadow: 0 0 40px rgba(168,85,247,0.15); display: flex; flex-direction: column; overflow: hidden; animation: modalIn 0.3s ease-out; max-height: 90vh; }
@keyframes modalIn { from { opacity: 0; transform: translateY(20px) scale(0.95); } to { opacity: 1; transform: translateY(0) scale(1); } }
.modal-header { padding: 20px 24px; border-bottom: 1px solid var(--border); background: var(--bg2); display: flex; justify-content: space-between; align-items: center; }
.modal-title { font-family: var(--font-mono); font-size: 16px; color: var(--violet); font-weight: 700; display: flex; align-items: center; gap: 10px; }
.modal-body { padding: 0; overflow-y: auto; display: flex; flex-direction: column; }

.forensic-section { padding: 24px; border-bottom: 1px solid var(--border); }
.forensic-section:last-child { border-bottom: none; }
.section-title { font-family: var(--font-mono); font-size: 12px; color: var(--text-secondary); text-transform: uppercase; letter-spacing: 0.1em; margin-bottom: 16px; display: flex; align-items: center; gap: 8px; }

.data-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; background: rgba(3,6,15,0.5); padding: 16px; border-radius: 8px; border: 1px solid var(--border); }
.data-label { font-family: var(--font-mono); font-size: 10px; color: var(--text-secondary); text-transform: uppercase; margin-bottom: 4px; }
.data-value { font-family: var(--font-mono); font-size: 12px; color: #fff; font-weight: 700; }

.ai-block { background: rgba(168,85,247,0.05); border: 1px solid rgba(168,85,247,0.2); padding: 16px; border-radius: 8px; margin-bottom: 12px; }
.ai-block-title { font-family: var(--font-mono); font-size: 11px; color: var(--violet); margin-bottom: 8px; font-weight: 700; }
.ai-block-text { font-size: 13px; line-height: 1.6; color: var(--text-primary); }

.triage-list { display: flex; flex-direction: column; gap: 10px; }
.triage-item { display: flex; align-items: center; gap: 10px; font-size: 13px; color: var(--text-primary); }
.remarks-box { background: var(--bg0); border: 1px dashed var(--border-bright); padding: 16px; border-radius: 8px; font-family: var(--font-mono); font-size: 12px; color: var(--green); line-height: 1.5; margin-top: 16px; }

.empty-state { background: linear-gradient(135deg, var(--bg2) 0%, var(--bg1) 100%); border: 1px solid var(--border); padding: 48px; border-radius: 12px; text-align: center; display: flex; flex-direction: column; align-items: center; gap: 16px; margin-top: 20px; }
`;

function injectCSS() {
  if (!document.getElementById('playbooks-css')) {
    const s = document.createElement('style');
    s.id = 'playbooks-css';
    s.textContent = CSS;
    document.head.appendChild(s);
  }
}

const Playbooks = () => {
  useEffect(() => {
    document.title = "Threat Playbooks | AutoSecOops";
    injectCSS();
  }, []);

  const [resolvedAlerts, setResolvedAlerts] = useState([]);
  const [analysts, setAnalysts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedPlaybook, setSelectedPlaybook] = useState(null);

  useEffect(() => {
    const fetchAnalysts = async () => {
      try {
        const res = await userAPI.list();
        setAnalysts(Array.isArray(res.data) ? res.data : []);
      } catch (e) {
        console.error("Failed to fetch analysts", e);
      }
    };
    fetchAnalysts();
  }, []);

  useEffect(() => {
    let cancelled = false;
    const fetchResolvedAlerts = async () => {
      setIsLoading(true);
      try {
        const res = await alertsAPI.getAlerts({ page: 1, pageSize: 100, status: 'resolved' });
        if (!cancelled && res.data && res.data.data) {
          setResolvedAlerts(res.data.data);
        }
      } catch (e) {
        console.error("Failed to fetch resolved alerts", e);
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    };
    fetchResolvedAlerts();
    return () => { cancelled = true; };
  }, []);

  const getAnalystName = (id) => {
    const analyst = analysts.find(a => a._id === id);
    return analyst ? analyst.name.toUpperCase() : 'SYSTEM_AUTO';
  };

  return (
    <div className="dash-root">
      <div className="grid-bg" />
      <div className="dash-content">
        
        {/* Header */}
        <header className="header">
          <div className="brand">
            <div className="brand-icon">
              <BookIcon size={22} style={{ color: 'var(--violet)' }} />
            </div>
            <div>
              <div className="brand-name">THREAT <span>PLAYBOOKS</span></div>
              <div className="brand-sub">AUTOSECOPS SOAR &nbsp;·&nbsp; AUTOMATED RUNBOOKS & ORCHESTRATION</div>
            </div>
          </div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--cyan)' }}>
            ARCHIVE INTEGRITY: SECURE
          </div>
        </header>

        {/* Modal View */}
        {selectedPlaybook && (
          <div className="modal-overlay" onClick={() => setSelectedPlaybook(null)}>
            <div className="modal-content" onClick={e => e.stopPropagation()}>
              <div className="modal-header">
                <div className="modal-title">
                  <ArchiveIcon size={18} /> FORENSIC_INCIDENT_REPORT // {selectedPlaybook.ruleId}
                </div>
                <button onClick={() => setSelectedPlaybook(null)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-secondary)' }}>
                  <CloseIcon size={18} />
                </button>
              </div>
              
              <div className="modal-body">
                {/* SECTION 1: Infrastructure Overview */}
                <div className="forensic-section">
                  <div className="section-title">01_INFRASTRUCTURE_DATA</div>
                  <div className="data-grid">
                    <div>
                      <div className="data-label">Threat Source IP</div>
                      <div className="data-value" style={{ color: 'var(--rose)' }}>{selectedPlaybook.source?.ip || 'N/A'}</div>
                    </div>
                    <div>
                      <div className="data-label">Target Destination IP</div>
                      <div className="data-value" style={{ color: 'var(--cyan)' }}>{selectedPlaybook.destination?.ip || 'N/A'}</div>
                    </div>
                    <div>
                      <div className="data-label">Time of Resolution</div>
                      <div className="data-value">{new Date(selectedPlaybook.resolvedAt || selectedPlaybook.timestamp).toLocaleString()}</div>
                    </div>
                  </div>
                </div>

                {/* SECTION 2: AI Threat Analysis */}
                <div className="forensic-section">
                  <div className="section-title">02_AI_THREAT_ANALYSIS</div>
                  
                  <div className="ai-block">
                    <div className="ai-block-title">HARMFUL CAUSES & THREAT DESCRIPTION</div>
                    <div className="ai-block-text">{selectedPlaybook.description || 'Raw log anomaly detected bypassing standard firewall parameters.'}</div>
                  </div>

                  <div className="ai-block" style={{ background: 'rgba(0,200,255,0.05)', borderColor: 'rgba(0,200,255,0.2)' }}>
                    <div className="ai-block-title" style={{ color: 'var(--cyan)' }}>AI RECOMMENDED MITIGATION</div>
                    <div className="ai-block-text">{selectedPlaybook.aiMitigation || 'Isolate host, terminate active lateral connections, and block source IP at the edge firewall.'}</div>
                  </div>
                </div>

                {/* SECTION 3: Operator Forensics (From Triage Form) */}
                <div className="forensic-section">
                  <div className="section-title">03_OPERATOR_FORENSICS_&_ACTIONS</div>
                  
                  <div className="data-grid" style={{ marginBottom: '16px' }}>
                    <div>
                      <div className="data-label">Closed By Analyst</div>
                      <div className="data-value" style={{ color: 'var(--green)' }}>{getAnalystName(selectedPlaybook.assigneeId)}</div>
                    </div>
                    <div>
                      <div className="data-label">Final Classification</div>
                      <div className="data-value">{selectedPlaybook.triageData?.classification || 'True Positive'}</div>
                    </div>
                    <div>
                      <div className="data-label">Traffic Direction</div>
                      <div className="data-value">{selectedPlaybook.triageData?.trafficDirection || 'External Inbound'}</div>
                    </div>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
                    <div>
                      <div className="data-label" style={{ marginBottom: '8px' }}>INVESTIGATION STEPS VERIFIED</div>
                      <div className="triage-list">
                        <div className="triage-item">
                          {selectedPlaybook.triageData?.investigation?.ipReputation ? <CheckCircleIcon size={14} /> : <CloseIcon size={14} className="text-rose-500" />} Checked IP Reputation
                        </div>
                        <div className="triage-item">
                          {selectedPlaybook.triageData?.investigation?.exposureInvestigated ? <CheckCircleIcon size={14} /> : <CloseIcon size={14} className="text-rose-500" />} Investigated Network Exposure
                        </div>
                        <div className="triage-item">
                          {selectedPlaybook.triageData?.investigation?.evidenceCollected ? <CheckCircleIcon size={14} /> : <CloseIcon size={14} className="text-rose-500" />} Collected Forensic Evidence
                        </div>
                      </div>
                    </div>

                    <div>
                      <div className="data-label" style={{ marginBottom: '8px' }}>MITIGATION ACTIONS APPLIED</div>
                      <div className="triage-list">
                        <div className="triage-item">
                          {selectedPlaybook.triageData?.actionsTaken?.firewallBlock ? <CheckCircleIcon size={14} /> : <CloseIcon size={14} className="text-rose-500" />} Firewall Block Executed
                        </div>
                        <div className="triage-item">
                          {selectedPlaybook.triageData?.actionsTaken?.ipBlacklisted ? <CheckCircleIcon size={14} /> : <CloseIcon size={14} className="text-rose-500" />} IP Blacklisted Globally
                        </div>
                        <div className="triage-item">
                          {selectedPlaybook.triageData?.actionsTaken?.networkNotified ? <CheckCircleIcon size={14} /> : <CloseIcon size={14} className="text-rose-500" />} Network Team Notified
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="remarks-box">
                    <span style={{ color: 'var(--text-secondary)' }}>&gt; ANALYST_REMARKS:</span><br/>
                    {selectedPlaybook.triageData?.remarks || 'Incident mitigated successfully according to automated runbook protocols. No further lateral movement detected.'}
                  </div>
                </div>

              </div>
            </div>
          </div>
        )}

        {/* Grid View */}
        {isLoading ? (
           <div className="playbook-grid">
             <div className="playbook-card" style={{ height: '200px', opacity: 0.5 }} />
             <div className="playbook-card" style={{ height: '200px', opacity: 0.5 }} />
           </div>
        ) : resolvedAlerts.length > 0 ? (
          <div className="playbook-grid">
            {resolvedAlerts.map(alert => (
              <div key={alert.id || alert._id} className="playbook-card" onClick={() => setSelectedPlaybook(alert)}>
                <div className="pb-header">
                  <div>
                    <div className="pb-title">{alert.title}</div>
                    <span className="pb-rule">{alert.ruleId}</span>
                  </div>
                  <CheckCircleIcon size={24} style={{ color: 'var(--green)' }} />
                </div>

                <div className="pb-tags">
                  <span className="pb-tag classification">{alert.triageData?.classification || 'Resolved'}</span>
                  {alert.triageData?.trafficDirection && (
                    <span className="pb-tag direction">{alert.triageData.trafficDirection}</span>
                  )}
                </div>

                <div className="pb-meta">
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                    <span>RESOLVED ON</span>
                    <span style={{ color: '#fff' }}>{new Date(alert.resolvedAt || alert.timestamp).toLocaleDateString()}</span>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', alignItems: 'flex-end' }}>
                    <span>CLOSED BY</span>
                    <div className="pb-assignee">
                      <UserIcon size={12} /> {getAnalystName(alert.assigneeId)}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <BookIcon size={32} style={{ color: 'var(--violet)' }} />
            <h3 style={{ color: '#fff', fontSize: '16px', fontWeight: 'bold' }}>NO FORENSIC ARCHIVES FOUND</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '12px', maxWidth: '380px', margin: '0 auto', fontFamily: 'var(--font-mono)' }}>
              There are currently no resolved incidents or historical playbooks in the database database.
            </p>
          </div>
        )}

      </div>
    </div>
  );
};

export default Playbooks;