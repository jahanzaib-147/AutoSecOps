import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { logsAPI, createSSEStream } from '../services/api';

// ── Icons ─────────────────────────────────────────────────────────────────────
const ShieldIcon = ({ size = 22, style = {} }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ minWidth: size, ...style }}>
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
  </svg>
);
const SearchIcon = ({ size = 15, style = {} }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={style}>
    <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
  </svg>
);
const FilterIcon = ({ size = 14, style = {} }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={style}>
    <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />
  </svg>
);
const TerminalIcon = ({ size = 14, style = {} }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={style}>
    <polyline points="4 17 10 11 4 5" /><line x1="12" y1="19" x2="20" y2="19" />
  </svg>
);
const ChevronLeftIcon = ({ size = 14, style = {} }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={style}>
    <polyline points="15 18 9 12 15 6" />
  </svg>
);
const ChevronRightIcon = ({ size = 14, style = {} }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={style}>
    <polyline points="9 18 15 12 9 6" />
  </svg>
);
const ActivityIcon = ({ size = 14, style = {} }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={style}>
    <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
  </svg>
);

// ── CSS ───────────────────────────────────────────────────────────────────────
const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;700&display=swap');
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
:root{
  --bg0:#03060f;--bg1:#070d1a;--bg2:#0c1525;
  --border:rgba(0,200,255,0.1);--border-hi:rgba(0,200,255,0.26);
  --cyan:#00c8ff;--cyan-glow:rgba(0,200,255,0.1);
  --rose:#ff3b6e;--rose-glow:rgba(255,59,110,0.1);
  --amber:#ffb020;--amber-glow:rgba(255,176,32,0.1);
  --green:#00e5a0;--green-glow:rgba(0,229,160,0.1);
  --violet:#a855f7;--violet-glow:rgba(168,85,247,0.1);
  --text:#e8f4ff;--text-2:#7a9ab8;--text-3:#3a5570;
  --font-ui:'Space Grotesk',sans-serif;
  --font-mono:'JetBrains Mono',monospace;
}
.lg-root{min-height:100vh;background:var(--bg0);color:var(--text);font-family:var(--font-ui);overflow-x:hidden;position:relative}
.lg-root::before{content:'';position:fixed;inset:0;background-image:url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.03'/%3E%3C/svg%3E");pointer-events:none;z-index:0;opacity:.35}
.grid-bg{position:fixed;inset:0;pointer-events:none;z-index:0;background-image:linear-gradient(rgba(0,200,255,0.03) 1px,transparent 1px),linear-gradient(90deg,rgba(0,200,255,0.03) 1px,transparent 1px);background-size:48px 48px;mask-image:radial-gradient(ellipse 80% 80% at 50% 30%,black 20%,transparent 75%)}
.center-glow{position:fixed;top:-25%;left:50%;transform:translateX(-50%);width:900px;height:600px;background:radial-gradient(ellipse at 50% 30%,rgba(0,80,160,0.14) 0%,transparent 70%);pointer-events:none;z-index:0}
.lg-wrap{position:relative;z-index:1;padding:0 24px 40px;max-width:1600px;margin:0 auto}

/* Header */
.lg-header{display:flex;align-items:center;justify-content:space-between;padding:20px 0;border-bottom:1px solid var(--border);gap:16px;flex-wrap:wrap;position:relative}
.lg-header::after{content:'';position:absolute;bottom:-1px;left:0;right:0;height:1px;background:linear-gradient(90deg,transparent,var(--cyan),transparent);opacity:.35}
.brand{display:flex;align-items:center;gap:14px}
.brand-icon{position:relative;width:46px;height:46px;display:flex;align-items:center;justify-content:center;background:linear-gradient(135deg,rgba(0,200,255,0.14),rgba(0,200,255,0.04));border:1px solid var(--border-hi);border-radius:12px;color:var(--cyan)}
.brand-icon::before{content:'';position:absolute;inset:-5px;border-radius:16px;background:radial-gradient(circle,rgba(0,200,255,0.13),transparent 70%);filter:blur(6px)}
.brand-name{font-size:19px;font-weight:700;letter-spacing:.1em;color:#fff}
.brand-name span{color:var(--cyan)}
.brand-sub{font-family:var(--font-mono);font-size:9.5px;color:var(--text-2);letter-spacing:.14em;margin-top:3px}
.live-pill{display:inline-flex;align-items:center;gap:7px;padding:8px 14px;border-radius:8px;background:var(--rose-glow);border:1px solid rgba(255,59,110,.22);font-family:var(--font-mono);font-size:10px;font-weight:700;color:#ff7a9a;letter-spacing:.07em}
.live-dot{width:7px;height:7px;border-radius:50%;flex-shrink:0;animation:livePulse 2s ease-in-out infinite}
.live-dot.cyan{background:var(--cyan);box-shadow:0 0 0 3px rgba(0,200,255,.2)}
.live-dot.rose{background:var(--rose);box-shadow:0 0 0 3px rgba(255,59,110,.2)}
@keyframes livePulse{0%,100%{opacity:1}50%{opacity:.45}}

/* Panel */
.panel{background:linear-gradient(135deg,var(--bg2),var(--bg1));border:1px solid var(--border);border-radius:14px;padding:22px;position:relative;overflow:hidden;margin-top:20px}
.panel::before{content:'';position:absolute;inset:0;background:radial-gradient(ellipse at top right,rgba(0,200,255,0.04),transparent 60%);pointer-events:none}
.panel-title{display:flex;align-items:center;gap:8px;font-family:var(--font-mono);font-size:12px;font-weight:700;color:var(--text);letter-spacing:.08em}
.panel-sub{font-family:var(--font-mono);font-size:10px;color:var(--text-2);margin-top:3px}
.panel-divider{height:1px;background:var(--border);margin:16px 0}

/* Chip */
.chip{font-family:var(--font-mono);font-size:9px;font-weight:700;padding:4px 10px;border-radius:6px;letter-spacing:.05em}
.chip-cyan{background:rgba(0,200,255,.08);color:var(--cyan);border:1px solid rgba(0,200,255,.2)}
.chip-rose{background:rgba(255,59,110,.08);color:#ff7a9a;border:1px solid rgba(255,59,110,.2)}
.chip-amber{background:rgba(255,176,32,.08);color:var(--amber);border:1px solid rgba(255,176,32,.2)}
.chip-green{background:rgba(0,229,160,.08);color:var(--green);border:1px solid rgba(0,229,160,.2)}
.chip-violet{background:rgba(168,85,247,.08);color:#c084fc;border:1px solid rgba(168,85,247,.2)}

/* Filter grid */
.filter-grid{display:grid;gap:16px;margin-top:16px}
@media(min-width:1024px){.filter-grid{grid-template-columns:repeat(4,1fr)}}
@media(min-width:640px) and (max-width:1023px){.filter-grid{grid-template-columns:repeat(2,1fr)}}
.form-label{font-family:var(--font-mono);font-size:9.5px;font-weight:700;color:var(--text-2);letter-spacing:.12em;text-transform:uppercase;display:block;margin-bottom:7px}
.form-input-wrap{position:relative}
.form-input-icon{position:absolute;left:12px;top:50%;transform:translateY(-50%);color:var(--text-3);pointer-events:none}
.form-input{height:42px;width:100%;padding:0 12px 0 36px;background:rgba(3,6,15,.8);border:1px solid var(--border);border-radius:9px;color:#fff;font-family:var(--font-mono);font-size:12px;outline:none;transition:border-color .18s}
.form-input:focus{border-color:var(--border-hi)}
.form-input:hover{border-color:rgba(0,200,255,.2)}
.form-select{height:42px;width:100%;padding:0 12px;background:rgba(3,6,15,.8);border:1px solid var(--border);border-radius:9px;color:#fff;font-family:var(--font-mono);font-size:12px;cursor:pointer;outline:none;transition:border-color .18s}
.form-select:focus{border-color:var(--border-hi)}
.form-select:hover{border-color:rgba(0,200,255,.2)}
.filter-status{font-family:var(--font-mono);font-size:10px;color:var(--text-2);margin-top:14px;padding-top:14px;border-top:1px solid var(--border)}
.filter-status strong.cyan{color:var(--cyan)}
.filter-status strong.white{color:#fff}

/* Table */
.table-panel{background:linear-gradient(160deg,var(--bg2),var(--bg1));border:1px solid var(--border);border-radius:14px;overflow:hidden;margin-top:20px;position:relative}
.table-panel::before{content:'';position:absolute;top:0;left:0;right:0;height:1px;background:linear-gradient(90deg,transparent,rgba(0,200,255,.25),transparent)}
.tbl-scroll{overflow-x:auto}
.tbl{width:100%;border-collapse:collapse;text-align:left;font-size:12px}
.tbl th{padding:14px 18px;background:rgba(3,6,15,.8);border-bottom:1px solid var(--border);font-family:var(--font-mono);font-size:9.5px;font-weight:700;color:var(--text-2);text-transform:uppercase;letter-spacing:.1em;white-space:nowrap}
.tbl td{padding:13px 18px;border-bottom:1px solid rgba(0,200,255,.05);color:var(--text);font-family:var(--font-mono);font-size:11.5px;vertical-align:middle}
.tbl tr:last-child td{border-bottom:none}
.tbl tbody tr{transition:background .15s}
.tbl tbody tr:hover td{background:rgba(0,200,255,.035)}
.tbl tbody tr:hover{box-shadow:inset 2px 0 0 var(--cyan)}

/* Row left accent on hover */
.tbl tbody tr td:first-child{position:relative}

/* Severity badges */
.sev{font-family:var(--font-mono);font-size:9.5px;font-weight:700;padding:3px 9px;border-radius:5px;letter-spacing:.06em;white-space:nowrap}
.sev-critical{background:rgba(255,59,110,.12);color:#ff7a9a;border:1px solid rgba(255,59,110,.3)}
.sev-high{background:rgba(255,176,32,.1);color:var(--amber);border:1px solid rgba(255,176,32,.28)}
.sev-medium{background:rgba(59,130,246,.1);color:#93c5fd;border:1px solid rgba(59,130,246,.28)}
.sev-low{background:rgba(0,229,160,.08);color:var(--green);border:1px solid rgba(0,229,160,.22)}

/* Table states */
.tbl-loading{text-align:center;padding:52px 20px;font-family:var(--font-mono);font-size:11px;color:var(--text-2);letter-spacing:.12em}
.tbl-empty{text-align:center;padding:52px 20px;font-family:var(--font-mono);font-size:10px;color:var(--text-3);letter-spacing:.1em;text-transform:uppercase}
.loading-bar{width:160px;height:3px;background:rgba(0,200,255,.1);border-radius:3px;margin:12px auto 0;overflow:hidden;position:relative}
.loading-bar::after{content:'';position:absolute;left:-60%;width:60%;height:100%;background:linear-gradient(90deg,transparent,var(--cyan),transparent);animation:loadSlide 1.4s ease-in-out infinite}
@keyframes loadSlide{0%{left:-60%}100%{left:110%}}

/* Pagination */
.pagination{display:flex;justify-content:center;align-items:center;gap:8px;margin-top:20px;flex-wrap:wrap}
.pg-btn{display:inline-flex;align-items:center;gap:6px;padding:8px 14px;background:rgba(3,6,15,.8);border:1px solid var(--border);border-radius:8px;font-family:var(--font-mono);font-size:10px;font-weight:700;color:var(--text-2);cursor:pointer;transition:all .18s;letter-spacing:.05em}
.pg-btn:hover:not(:disabled){border-color:var(--border-hi);color:var(--cyan)}
.pg-btn:disabled{opacity:.3;cursor:not-allowed}
.pg-btn.active{background:rgba(0,200,255,.1);border-color:rgba(0,200,255,.35);color:var(--cyan)}
.pg-btn.pg-num{padding:8px 12px;min-width:36px;justify-content:center}

/* Console */
.console-panel{background:linear-gradient(135deg,var(--bg2),var(--bg1));border:1px solid rgba(0,200,255,.14);border-radius:14px;padding:22px;margin-top:20px;position:relative;overflow:hidden}
.console-panel::before{content:'';position:absolute;top:0;left:0;right:0;height:1px;background:linear-gradient(90deg,transparent,rgba(0,200,255,.3),transparent)}
.console-header{display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;flex-wrap:wrap;gap:10px}
.console-stream{background:#02050a;border:1px solid var(--border);border-radius:10px;padding:14px 16px;height:195px;overflow-y:auto;font-family:var(--font-mono);font-size:11px;line-height:1.85}
.console-stream::-webkit-scrollbar{width:4px}
.console-stream::-webkit-scrollbar-thumb{background:var(--border);border-radius:4px}
.log-row{display:flex;gap:8px;margin-bottom:2px}
.log-prefix{color:var(--text-3);flex-shrink:0}
.log-cyan{color:var(--cyan)}
.log-rose{color:var(--rose);font-weight:700}
.log-green{color:var(--green)}
.log-default{color:#c8dff0}
.udp-port{color:var(--violet)}

/* Footer */
.lg-footer{text-align:center;font-family:var(--font-mono);font-size:9px;color:var(--text-3);letter-spacing:.14em;padding:24px 0 8px;border-top:1px solid var(--border);margin-top:8px}

/* Event name */
.event-name{color:var(--rose);font-weight:700;white-space:nowrap}
.ip-main{color:var(--cyan);font-weight:700}
.ip-host{color:var(--text-3);font-size:10px}
.dest-ip{color:var(--text)}
.port-val{color:var(--violet);font-weight:700}
.ts-val{color:var(--text-2)}
.msg-val{color:var(--text-2);max-width:280px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
/* Event ID badge */
.evt-id{font-family:var(--font-mono);font-size:9px;font-weight:700;padding:2px 8px;border-radius:4px;background:rgba(168,85,247,.1);color:#c084fc;border:1px solid rgba(168,85,247,.25);letter-spacing:.04em;white-space:nowrap}
.evt-id-none{font-family:var(--font-mono);font-size:9px;color:var(--text-3);letter-spacing:.04em}
/* Protocol badge */
.proto{font-family:var(--font-mono);font-size:9px;font-weight:700;padding:2px 8px;border-radius:4px;letter-spacing:.05em;white-space:nowrap}
.proto-eventlog{background:rgba(0,200,255,.08);color:var(--cyan);border:1px solid rgba(0,200,255,.2)}
.proto-tcp{background:rgba(0,229,160,.08);color:var(--green);border:1px solid rgba(0,229,160,.2)}
.proto-usb{background:rgba(255,176,32,.1);color:var(--amber);border:1px solid rgba(255,176,32,.25)}
.proto-process{background:rgba(59,130,246,.1);color:#93c5fd;border:1px solid rgba(59,130,246,.25)}
.proto-firewall{background:rgba(255,59,110,.1);color:#ff7a9a;border:1px solid rgba(255,59,110,.25)}
.proto-winauth{background:rgba(168,85,247,.1);color:#c084fc;border:1px solid rgba(168,85,247,.25)}
.proto-default{background:rgba(122,154,184,.08);color:var(--text-2);border:1px solid rgba(122,154,184,.15)}
`;

function injectCSS() {
  if (!document.getElementById('lg-css')) {
    const s = document.createElement('style');
    s.id = 'lg-css';
    s.textContent = CSS;
    document.head.appendChild(s);
  }
}

// ── Real API (imported from services/api) ────────────────────────────────────

const SEV_CLASS = { critical: 'sev-critical', high: 'sev-high', medium: 'sev-medium', low: 'sev-low' };

const ITEMS_PER_PAGE = 20;

// ── Component ─────────────────────────────────────────────────────────────────
const Logs = () => {
  useEffect(() => {
    document.title = "Log Analyzer Matrix | AutoSecOops";
    injectCSS();
  }, []);

  const [searchParams] = useSearchParams();
  const initialSearch = searchParams.get('search') || '';

  const [logs, setLogs] = useState([]);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState(initialSearch);
  const [debouncedSearch, setDebouncedSearch] = useState(initialSearch);
  const [filters, setFilters] = useState({ source: 'all', severity: 'all', timeRange: '24h' });
  const [uniqueSources, setUniqueSources] = useState([]);
  const [packetStream, setPacketStream] = useState([
    { id: 1, text: 'UDP 192.168.1.45:514 → autosecops.local: syslog INGEST_OK', type: 'cyan' },
    { id: 2, text: 'TCP 185.220.101.5:443 → firewall_01: BLOCK_RULE_14 GeoIP_Match', type: 'rose' },
    { id: 3, text: 'TLS_HANDSHAKE: Analyst Node SecOps-Console session initiated', type: 'green' },
  ]);

  // Sync searchQuery when URL search parameter changes
  useEffect(() => {
    const q = searchParams.get('search') || '';
    setSearchQuery(q);
  }, [searchParams]);

  // Debounce search query
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearch(searchQuery);
    }, 400);
    return () => clearTimeout(handler);
  }, [searchQuery]);

  // Reset page on filter change
  useEffect(() => {
    setCurrentPage(1);
  }, [debouncedSearch, filters.source, filters.severity, filters.timeRange]);

  // Data fetch – real backend with mock fallback
  useEffect(() => {
    let cancelled = false;
    const doFetch = async () => {
      setIsLoading(true);
      try {
        const res = await logsAPI.getLogs({
          page: currentPage,
          limit: ITEMS_PER_PAGE,
          search: debouncedSearch,
          source: filters.source !== 'all' ? filters.source : '',
          severity: filters.severity !== 'all' ? filters.severity : '',
          range: filters.timeRange,
        });
        if (cancelled) return;
        const rows = res?.data?.data || res?.data?.logs || [];
        const tot  = res?.data?.total ?? res?.data?.count ?? rows.length;
        const pages = res?.data?.totalPages ?? Math.ceil(tot / ITEMS_PER_PAGE);
        setLogs(rows);
        setTotal(tot);
        setTotalPages(pages);
        // Build dynamic source IP list from returned data
        if (rows.length > 0) {
          setUniqueSources(prev => {
            const existing = new Map(prev.map(s => [s.ip, s]));
            rows.forEach(r => {
              const ip = r.source?.ip;
              const host = r.source?.hostname || '';
              if (ip && ip !== 'N/A' && !existing.has(ip)) {
                existing.set(ip, { ip, label: host ? `${ip} (${host})` : ip });
              }
            });
            return Array.from(existing.values());
          });
        }
      } catch (e) {
        if (!cancelled) { setLogs([]); setTotal(0); setTotalPages(0); }
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    };
    doFetch();
    const t = setInterval(doFetch, 15000);
    return () => { cancelled = true; clearInterval(t); };
  }, [currentPage, debouncedSearch, filters.source, filters.severity, filters.timeRange]);

  // SSE real-time packet stream from actual ingested logs
  useEffect(() => {
    const es = createSSEStream(
      (log) => {
        const ip = log.source?.ip || 'unknown';
        const country = log.source?.country || '';
        const now = new Date(log.timestamp || Date.now());
        const ts = [now.getHours(), now.getMinutes(), now.getSeconds()].map(x => String(x).padStart(2,'0')).join(':');
        const isAlert = log.severity === 'critical' || log.severity === 'high';
        const geo = country && country !== 'Unknown' ? ` [${country}]` : '';
        setPacketStream(p => [
          { id: Date.now(), text: `[${ts}] ${ip}${geo} → INGEST: ${log.message?.slice(0, 60) || 'LOG_EVENT'}`, type: isAlert ? 'rose' : 'cyan' },
          ...p.slice(0, 18),
        ]);
        // Also prepend to top of logs table if on page 1
        if (currentPage === 1) {
          setLogs(p => [log, ...p.slice(0, 11)]);
          setTotal(t => t + 1);
        }
      },
      () => {} // alerts handled on Alerts page
    );
    return () => es.close();
  }, [currentPage]);

  // Server already returns paged data — no client-side slicing needed
  const pagedLogs = logs;

  const logTextClass = (type) => type === 'rose' ? 'log-rose' : type === 'green' ? 'log-green' : 'log-cyan';

  return (
    <div className="lg-root">
      <div className="grid-bg" />
      <div className="center-glow" />

      <div className="lg-wrap">
        {/* Header */}
        <header className="lg-header">
          <div className="brand">
            <div className="brand-icon"><ShieldIcon size={22} /></div>
            <div>
              <div className="brand-name">LOG <span>ANALYZER</span></div>
              <div className="brand-sub">AUTOSECOPS SIEM &nbsp;·&nbsp; ENTERPRISE INGRESS INGESTION MATRIX</div>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
            <span className="chip chip-rose">SEC_OPERATIONAL</span>
            <div className="live-pill">
              <div className="live-dot rose" />
              REAL-TIME AUDIT STREAM
            </div>
          </div>
        </header>

        {/* Filter panel */}
        <div className="panel">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 10 }}>
            <div className="panel-title">
              <FilterIcon size={13} style={{ color: 'var(--cyan)' }} />
              METRICS_FILTER_SEARCH_ENGINE
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              <span className="chip chip-cyan">{total} RECORDS</span>
              <span className="chip chip-amber">LIVE_INDEX</span>
            </div>
          </div>

          <div className="panel-divider" />

          <div className="filter-grid">
            {/* Search */}
            <div>
              <label className="form-label">Log Search Query</label>
              <div className="form-input-wrap">
                <span className="form-input-icon"><SearchIcon size={13} /></span>
                <input
                  className="form-input"
                  type="text"
                  placeholder="Source IP, event, message..."
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                />
              </div>
            </div>

            {/* Source */}
            <div>
              <label className="form-label">Source Machine IP</label>
              <select className="form-select" value={filters.source} onChange={e => setFilters(p => ({ ...p, source: e.target.value }))}>
                <option value="all" style={{ background: '#090d16' }}>ALL CONCURRENT IPS</option>
                {uniqueSources.map(s => (
                  <option key={s.ip} value={s.ip} style={{ background: '#090d16' }}>{s.label.toUpperCase()}</option>
                ))}
              </select>
            </div>

            {/* Severity */}
            <div>
              <label className="form-label">MITRE Event Severity</label>
              <select className="form-select" value={filters.severity} onChange={e => setFilters(p => ({ ...p, severity: e.target.value }))}>
                <option value="all" style={{ background: '#090d16' }}>ALL ALERT LEVELS</option>
                <option value="critical" style={{ background: '#090d16' }}>CRITICAL_ALERT</option>
                <option value="high" style={{ background: '#090d16' }}>HIGH_SEVERITY</option>
                <option value="medium" style={{ background: '#090d16' }}>MEDIUM_ATTACK</option>
                <option value="low" style={{ background: '#090d16' }}>LOW_MONITOR</option>
              </select>
            </div>

            {/* Time range */}
            <div>
              <label className="form-label">Historical Time Range</label>
              <select className="form-select" value={filters.timeRange} onChange={e => setFilters(p => ({ ...p, timeRange: e.target.value }))}>
                <option value="1h" style={{ background: '#090d16' }}>LAST 1 HOUR</option>
                <option value="24h" style={{ background: '#090d16' }}>LAST 24 HOURS</option>
                <option value="7d" style={{ background: '#090d16' }}>LAST 7 DAYS</option>
                <option value="30d" style={{ background: '#090d16' }}>LAST 30 DAYS</option>
              </select>
            </div>
          </div>

          <div className="filter-status">
            DATABASE INDEX STATUS: Showing <strong className="cyan">{pagedLogs.length}</strong> of <strong className="white">{total}</strong> indexed security records
          </div>
        </div>

        {/* Table */}
        <div className="table-panel">
          <div className="tbl-scroll">
            <table className="tbl">
              <thead>
                <tr>
                  <th>Timestamp (Local)</th>
                  <th>Origin IP</th>
                  <th>Destination</th>
                  <th>Port</th>
                  <th>Protocol</th>
                  <th>Severity</th>
                  <th>Event ID</th>
                  <th>Event Type</th>
                  <th>Event Category</th>
                  <th>Event Description</th>
                  <th>Payload</th>
                </tr>
              </thead>
              <tbody>
                {isLoading ? (
                  <tr>
                    <td colSpan="11" className="tbl-loading">
                      PARSING ACTIVE DATASTREAM SIGNATURES...
                      <div className="loading-bar" />
                    </td>
                  </tr>
                ) : pagedLogs.length > 0 ? (
                  pagedLogs.map(log => {
                    const srcIp   = log.source?.ip       || 'N/A';
                    const srcHost = log.source?.hostname || '';
                    const dstIp   = log.destination?.ip  || log.destination?.hostname || 'N/A';
                    const port    = log.source?.port     || log.destination?.port || '-';
                    const evtType = log.event?.type      || log.event?.category || 'N/A';
                    const eventCategory = log.event?.category || log.event?.subCategory || 'N/A';
                    const eventDesc = log.event?.description || log.message || 'N/A';
                    const eventId = log.event?.id ?? null;
                    const proto   = (log.protocol || '').toUpperCase();
                    const protoClass = {
                      EVENTLOG: 'proto-eventlog', TCP: 'proto-tcp', USB: 'proto-usb',
                      PROCESS: 'proto-process', FIREWALL: 'proto-firewall',
                      WINAUTH: 'proto-winauth', SCHEDULER: 'proto-process',
                    }[proto] || 'proto-default';
                    return (
                    <tr key={log._id || log.id}>
                      <td><span className="ts-val">{new Date(log.timestamp).toLocaleString()}</span></td>
                      <td>
                        <span className="ip-main">{srcIp}</span>
                        {srcHost && <><br /><span className="ip-host">{srcHost}</span></>}
                      </td>
                      <td><span className="dest-ip">{dstIp}</span></td>
                      <td><span className="port-val">{port}</span></td>
                      <td>{proto ? <span className={`proto ${protoClass}`}>{proto}</span> : <span className="evt-id-none">—</span>}</td>
                      <td><span className={`sev ${SEV_CLASS[log.severity] || 'sev-low'}`}>{(log.severity || 'low').toUpperCase()}</span></td>
                      <td>{eventId != null ? <span className="evt-id">{eventId}</span> : <span className="evt-id-none">—</span>}</td>
                      <td><span className="event-name">{evtType}</span></td>
                      <td><span className="event-name">{eventCategory}</span></td>
                      <td><span className="msg-val" title={eventDesc}>{eventDesc}</span></td>
                      <td><span className="msg-val" title={log.message}>{log.message}</span></td>
                    </tr>
                    );
                  })
                ) : (
                  <tr>
                    <td colSpan="11" className="tbl-empty">No security signatures matched filter criteria</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Pagination — slider style */}
        {totalPages > 1 && (
          <div className="pagination">
            <button className="pg-btn" disabled={currentPage === 1} onClick={() => setCurrentPage(1)}>
              ««
            </button>
            <button className="pg-btn" disabled={currentPage === 1} onClick={() => setCurrentPage(p => Math.max(1, p - 1))}>
              <ChevronLeftIcon size={12} />PREV
            </button>

            {/* Sliding window — show 5 pages around current */}
            {(() => {
              const pages = [];
              const start = Math.max(1, currentPage - 2);
              const end   = Math.min(totalPages, start + 4);
              for (let i = start; i <= end; i++) {
                pages.push(
                  <button key={i} className={`pg-btn pg-num ${currentPage === i ? 'active' : ''}`} onClick={() => setCurrentPage(i)}>
                    {i}
                  </button>
                );
              }
              return pages;
            })()}

            <button className="pg-btn" disabled={currentPage === totalPages} onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}>
              NEXT<ChevronRightIcon size={12} />
            </button>
            <button className="pg-btn" disabled={currentPage === totalPages} onClick={() => setCurrentPage(totalPages)}>
              »»
            </button>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--text-2)', padding: '0 8px' }}>
              PAGE {currentPage} / {totalPages}
            </span>
          </div>
        )}

        {/* Packet stream console */}
        <div className="console-panel">
          <div className="console-header">
            <div className="panel-title">
              <TerminalIcon size={13} style={{ color: 'var(--cyan)' }} />
              RAW_SYSLOG_INGESTION_STREAM
              <div className="live-dot cyan" style={{ marginLeft: 6 }} />
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <span className="chip chip-violet">UDP:514</span>
              <span className="chip chip-cyan">LISTENING</span>
            </div>
          </div>

          <div className="console-stream">
            {packetStream.map(pkt => (
              <div key={pkt.id} className="log-row">
                <span className="log-prefix">&gt;_</span>
                <span className={logTextClass(pkt.type)}>{pkt.text}</span>
              </div>
            ))}
          </div>
        </div>

        <footer className="lg-footer">
          ⚠ HIGHLY RESTRICTED PORTAL &nbsp;·&nbsp; SECURITY AUDIT LOGS ACTIVELY STREAMED &nbsp;·&nbsp; FIPS-140-3 COMPLIANT &nbsp;·&nbsp; v1.0.0
        </footer>
      </div>
    </div>
  );
};

export default Logs;