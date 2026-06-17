import React, { useState, useEffect } from 'react';
import { assetsAPI } from '../services/api';
import { usePermissions, PERMISSIONS } from '../auth/usePermissions';

// ==========================================
// CUSTOM HIGHLIGHT INLINE SVGS
// ==========================================
const ServerIcon = ({ size = 20, style = {}, className = "" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ minWidth: size, minHeight: size, ...style }} className={className}>
    <rect x="2" y="2" width="20" height="8" rx="2" ry="2" />
    <rect x="2" y="14" width="20" height="8" rx="2" ry="2" />
    <line x1="6" y1="6" x2="6.01" y2="6" />
    <line x1="6" y1="18" x2="6.01" y2="18" />
  </svg>
);

const PlusIcon = ({ size = 16, style = {} }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ minWidth: size, minHeight: size, ...style }}>
    <line x1="12" y1="5" x2="12" y2="19" />
    <line x1="5" y1="12" x2="19" y2="12" />
  </svg>
);

const SearchIcon = ({ size = 16, style = {} }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ minWidth: size, minHeight: size, ...style }}>
    <circle cx="11" cy="11" r="8" />
    <line x1="21" y1="21" x2="16.65" y2="16.65" />
  </svg>
);

const EditIcon = ({ size = 14, style = {} }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ minWidth: size, minHeight: size, ...style }}>
    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
    <path d="M18.5 2.5a2.121 2.121 0 1 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
  </svg>
);

const TrashIcon = ({ size = 14, style = {} }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ minWidth: size, minHeight: size, ...style }}>
    <polyline points="3 6 5 6 21 6" />
    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
  </svg>
);

const CloseIcon = ({ size = 18, style = {} }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ minWidth: size, minHeight: size, ...style }}>
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
  </svg>
);

// ==========================================
// CSS STYLING INJECTION (Dashboard theme)
// ==========================================
const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;700&display=swap');

.dash-root {
  min-height: 100vh;
  background: var(--bg0, #03060f);
  color: var(--text-primary, #e8f4ff);
  font-family: var(--font-ui, 'Space Grotesk', sans-serif);
  display: flex;
  flex-direction: column;
  position: relative;
}
.grid-bg {
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: 0;
  background-image: linear-gradient(rgba(0,200,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(0,200,255,0.03) 1px, transparent 1px);
  background-size: 48px 48px;
  mask-image: radial-gradient(ellipse 80% 80% at 50% 40%, black 30%, transparent 80%);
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

/* HEADER STYLE */
.header { display: flex; align-items: center; justify-content: space-between; padding: 20px 0; border-bottom: 1px solid var(--border, rgba(0,200,255,0.1)); margin-bottom: 30px; position: relative; }
.header::after { content: ''; position: absolute; bottom: -1px; left: 0; right: 0; height: 1px; background: linear-gradient(90deg, transparent, var(--cyan, #00c8ff), transparent); opacity: 0.4; }
.brand { display: flex; align-items: center; gap: 16px; }
.brand-icon { position: relative; width: 46px; height: 46px; display: flex; align-items: center; justify-content: center; background: linear-gradient(135deg, rgba(0, 200, 255, 0.15), rgba(0, 200, 255, 0.05)); border: 1px solid rgba(0, 200, 255, 0.25); border-radius: 12px; color: var(--cyan, #00c8ff); }
.brand-name { font-size: 20px; font-weight: 700; letter-spacing: 0.12em; color: #fff; }
.brand-name span { color: var(--cyan, #00c8ff); }
.brand-sub { font-family: var(--font-mono, monospace); font-size: 10px; color: var(--text-secondary, #7a9ab8); letter-spacing: 0.15em; margin-top: 2px; }

/* METRICS PANEL */
.metrics-row {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 16px;
  margin-bottom: 24px;
}
.metric-tile {
  background: linear-gradient(135deg, #0c1525 0%, #070d1a 100%);
  border: 1px solid rgba(0, 200, 255, 0.1);
  border-radius: 10px;
  padding: 16px 20px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  position: relative;
  overflow: hidden;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.2);
}
.metric-tile::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  bottom: 0;
  width: 3px;
  background: rgba(0, 200, 255, 0.4);
}
.metric-tile.green::before { background: #00e5a0; }
.metric-tile.orange::before { background: #ffaa00; }
.metric-tile.red::before { background: #ff3b6e; }

.metric-num {
  font-size: 26px;
  font-weight: 700;
  font-family: 'JetBrains Mono', monospace;
  color: #fff;
  margin-top: 4px;
}
.metric-lbl {
  font-size: 11px;
  color: var(--text-secondary, #7a9ab8);
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

/* CONTROLS BAR */
.controls-bar {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  align-items: center;
  margin-bottom: 18px;
}
.search-wrapper {
  position: relative;
  flex: 1;
  min-width: 250px;
}
.search-input-field {
  width: 100%;
  background: #0c1525;
  border: 1px solid rgba(0, 200, 255, 0.15);
  border-radius: 6px;
  padding: 8px 12px 8px 36px;
  color: #fff;
  font-size: 13px;
  outline: none;
  transition: border-color 0.2s;
}
.search-input-field:focus {
  border-color: rgba(0, 200, 255, 0.4);
}
.search-icon-pos {
  position: absolute;
  left: 12px;
  top: 50%;
  transform: translateY(-50%);
  color: rgba(0, 200, 255, 0.5);
  pointer-events: none;
}
.filter-dropdown {
  background: #0c1525;
  border: 1px solid rgba(0, 200, 255, 0.15);
  border-radius: 6px;
  padding: 8px 12px;
  color: #fff;
  font-size: 13px;
  outline: none;
  cursor: pointer;
  min-width: 150px;
}
.filter-dropdown:focus {
  border-color: rgba(0, 200, 255, 0.4);
}
.btn-action-primary {
  background: linear-gradient(135deg, #00c8ff 0%, #0088cc 100%);
  border: none;
  border-radius: 6px;
  padding: 8px 16px;
  color: #03060f;
  font-weight: 600;
  font-size: 13px;
  display: flex;
  align-items: center;
  gap: 6px;
  cursor: pointer;
  transition: opacity 0.2s, transform 0.1s;
}
.btn-action-primary:hover {
  opacity: 0.95;
  box-shadow: 0 0 12px rgba(0, 200, 255, 0.3);
}
.btn-action-primary:active {
  transform: scale(0.98);
}
.btn-action-primary:disabled {
  opacity: 0.5;
  cursor: not-allowed;
  box-shadow: none;
}

/* DATA TABLE */
.table-panel {
  background: linear-gradient(180deg, #0c1525 0%, #070d1a 100%);
  border: 1px solid rgba(0, 200, 255, 0.1);
  border-radius: 10px;
  overflow: hidden;
  box-shadow: 0 4px 25px rgba(0, 0, 0, 0.3);
}
.data-table {
  width: 100%;
  border-collapse: collapse;
  text-align: left;
}
.data-table th {
  background: rgba(0, 200, 255, 0.04);
  border-bottom: 1px solid rgba(0, 200, 255, 0.1);
  color: var(--text-secondary, #7a9ab8);
  font-size: 11px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  padding: 12px 16px;
}
.data-table td {
  padding: 12px 16px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.03);
  font-size: 13px;
  color: #e8f4ff;
  vertical-align: middle;
}
.data-table tbody tr:hover {
  background: rgba(0, 200, 255, 0.015);
}

/* STATUS CHIPS */
.status-badge {
  display: inline-flex;
  align-items: center;
  padding: 2px 8px;
  border-radius: 4px;
  font-family: 'JetBrains Mono', monospace;
  font-size: 10px;
  font-weight: 600;
  border: 1px solid;
}
.status-badge.active {
  background: rgba(0, 229, 160, 0.08);
  color: #00e5a0;
  border-color: rgba(0, 229, 160, 0.2);
}
.status-badge.inactive {
  background: rgba(255, 170, 0, 0.08);
  color: #ffaa00;
  border-color: rgba(255, 170, 0, 0.2);
}
.status-badge.decommissioned {
  background: rgba(255, 59, 110, 0.08);
  color: #ff3b6e;
  border-color: rgba(255, 59, 110, 0.2);
}

/* TAGS */
.tag-chip {
  display: inline-block;
  padding: 1px 6px;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 4px;
  font-size: 10px;
  color: var(--text-secondary, #7a9ab8);
  margin-right: 4px;
  margin-bottom: 4px;
}

/* ACTIONS */
.row-actions {
  display: flex;
  gap: 8px;
}
.btn-row-action {
  background: none;
  border: 1px solid rgba(255, 255, 255, 0.1);
  color: var(--text-secondary, #7a9ab8);
  padding: 6px;
  border-radius: 4px;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s;
}
.btn-row-action:hover {
  background: rgba(0, 200, 255, 0.08);
  border-color: rgba(0, 200, 255, 0.25);
  color: var(--cyan, #00c8ff);
}
.btn-row-action.delete:hover {
  background: rgba(255, 59, 110, 0.08);
  border-color: rgba(255, 59, 110, 0.25);
  color: #ff3b6e;
}

/* NO DATA STATE */
.no-data-panel {
  padding: 40px;
  text-align: center;
  color: var(--text-secondary, #7a9ab8);
  font-family: 'JetBrains Mono', monospace;
  font-size: 12px;
}

/* MODAL DESIGN */
.modal-mask {
  position: fixed;
  inset: 0;
  background: rgba(3, 6, 15, 0.75);
  backdrop-filter: blur(4px);
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
}
.modal-wrapper {
  background: linear-gradient(135deg, #0c1525 0%, #070d1a 100%);
  border: 1px solid rgba(0, 200, 255, 0.15);
  border-radius: 12px;
  width: 100%;
  max-width: 500px;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.5);
  animation: modalIn 0.2s ease-out;
}
@keyframes modalIn {
  from { transform: scale(0.95); opacity: 0; }
  to { transform: scale(1); opacity: 1; }
}
.modal-header {
  padding: 16px 20px;
  border-bottom: 1px solid rgba(0, 200, 255, 0.1);
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.modal-title {
  font-size: 15px;
  font-weight: 700;
  letter-spacing: 0.05em;
  display: flex;
  align-items: center;
  gap: 8px;
}
.btn-modal-close {
  background: none;
  border: none;
  color: var(--text-secondary, #7a9ab8);
  cursor: pointer;
  display: flex;
  align-items: center;
}
.btn-modal-close:hover {
  color: #fff;
}
.modal-body {
  padding: 20px;
}
.form-field {
  margin-bottom: 16px;
}
.form-label {
  display: block;
  font-size: 11px;
  color: var(--text-secondary, #7a9ab8);
  text-transform: uppercase;
  letter-spacing: 0.05em;
  margin-bottom: 6px;
}
.form-input {
  width: 100%;
  background: #070d1a;
  border: 1px solid rgba(0, 200, 255, 0.15);
  border-radius: 6px;
  padding: 8px 12px;
  color: #fff;
  font-size: 13px;
  outline: none;
  transition: border-color 0.2s;
}
.form-input:focus {
  border-color: rgba(0, 200, 255, 0.4);
}
.modal-footer {
  padding: 12px 20px;
  border-top: 1px solid rgba(0, 200, 255, 0.1);
  display: flex;
  justify-content: flex-end;
  gap: 10px;
}
.btn-ghost {
  background: none;
  border: 1px solid transparent;
  color: var(--text-secondary, #7a9ab8);
  padding: 8px 16px;
  border-radius: 6px;
  font-size: 13px;
  cursor: pointer;
}
.btn-ghost:hover {
  color: #fff;
  border-color: rgba(255, 255, 255, 0.1);
}

/* TOAST FLOATER */
.toast-alert {
  position: fixed;
  bottom: 24px;
  right: 24px;
  background: rgba(12, 21, 37, 0.95);
  border-left: 4px solid #00c8ff;
  border-radius: 6px;
  padding: 12px 20px;
  box-shadow: 0 4px 15px rgba(0,0,0,0.4);
  z-index: 1100;
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 13px;
  animation: toastIn 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
}
.toast-alert.error { border-left-color: #ff3b6e; }
.toast-alert.success { border-left-color: #00e5a0; }
@keyframes toastIn {
  from { transform: translateY(20px); opacity: 0; }
  to { transform: translateY(0); opacity: 1; }
}
`;

function Assets() {
  const { can } = usePermissions();
  const canWrite = can(PERMISSIONS.ASSETS_WRITE);

  const [assets, setAssets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedAsset, setSelectedAsset] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    ip: '',
    hostname: '',
    tags: '',
    description: '',
    status: 'active',
  });

  // Toast State
  const [toast, setToast] = useState(null);

  const triggerToast = (msg, type = 'success') => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3000);
  };

  const fetchAssets = async () => {
    setLoading(true);
    try {
      const res = await assetsAPI.list();
      setAssets(Array.isArray(res.data) ? res.data : []);
    } catch (e) {
      console.error(e);
      triggerToast('Failed to retrieve assets list', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    document.title = "Assets Registry | AutoSecOops";
    // Inject Styles once
    if (typeof document !== 'undefined' && !document.getElementById('assets-custom-css')) {
      const styleNode = document.createElement('style');
      styleNode.id = 'assets-custom-css';
      styleNode.innerHTML = CSS;
      document.head.appendChild(styleNode);
    }

    fetchAssets();
  }, []);

  const handleOpenRegister = () => {
    setSelectedAsset(null);
    setFormData({
      name: '',
      ip: '',
      hostname: '',
      tags: '',
      description: '',
      status: 'active',
    });
    setIsModalOpen(true);
  };

  const handleOpenEdit = (asset) => {
    setSelectedAsset(asset);
    setFormData({
      name: asset.name,
      ip: asset.ip || '',
      hostname: asset.hostname,
      tags: Array.isArray(asset.tags) ? asset.tags.join(', ') : '',
      description: asset.description || '',
      status: asset.status || 'active',
    });
    setIsModalOpen(true);
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.hostname) {
      triggerToast('Asset Name and Hostname are required', 'error');
      return;
    }

    const payload = {
      name: formData.name,
      ip: formData.ip || undefined,
      hostname: formData.hostname,
      tags: formData.tags ? formData.tags.split(',').map(t => t.trim()).filter(Boolean) : [],
      description: formData.description,
      status: formData.status,
    };

    try {
      if (selectedAsset) {
        await assetsAPI.update(selectedAsset._id, payload);
        triggerToast('Asset updated successfully');
      } else {
        await assetsAPI.create(payload);
        triggerToast('Asset registered successfully');
      }
      setIsModalOpen(false);
      fetchAssets();
    } catch (err) {
      console.error(err);
      const errMsg = err.response?.data?.message || 'Failed to save asset';
      triggerToast(errMsg, 'error');
    }
  };

  const handleDecommission = async (id) => {
    if (!window.confirm('Are you sure you want to decommission this asset?')) return;
    try {
      await assetsAPI.delete(id); // delete endpoint decommissions asset
      triggerToast('Asset decommissioned successfully');
      fetchAssets();
    } catch (e) {
      console.error(e);
      triggerToast('Failed to decommission asset', 'error');
    }
  };

  // Filtering
  const filteredAssets = assets.filter(asset => {
    const matchesSearch = 
      asset.name.toLowerCase().includes(search.toLowerCase()) ||
      asset.hostname.toLowerCase().includes(search.toLowerCase()) ||
      (asset.ip && asset.ip.includes(search)) ||
      (asset.tags && asset.tags.some(t => t.toLowerCase().includes(search.toLowerCase())));
    const matchesStatus = statusFilter === 'all' || asset.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  // Calculate Metrics
  const totalCount = assets.length;
  const activeCount = assets.filter(a => a.status === 'active').length;
  const inactiveCount = assets.filter(a => a.status === 'inactive').length;
  const decommissionedCount = assets.filter(a => a.status === 'decommissioned').length;

  return (
    <div className="dash-root">
      <div className="grid-bg" />
      <div className="dash-content">
        
        {/* Toast Alert */}
        {toast && (
          <div className={`toast-alert ${toast.type}`}>
            <span>{toast.msg}</span>
          </div>
        )}

        {/* Header */}
        <header className="header">
          <div className="brand">
            <div className="brand-icon">
               <ServerIcon size={22} style={{ color: 'var(--cyan)' }} />
            </div>
            <div>
              <div className="brand-name">ASSETS <span>REGISTRY</span></div>
              <div className="brand-sub">AUTOSECOPS SIEM &nbsp;·&nbsp; INFRASTRUCTURE TELEMETRY & ATTACK SURFACE</div>
            </div>
          </div>
          <div style={{ fontFamily: 'var(--font-mono, monospace)', fontSize: '11px', color: 'var(--cyan)' }}>
            SURFACE_HEALTH: ONLINE
          </div>
        </header>

        {/* Metrics Row */}
        <div className="metrics-row">
          <div className="metric-tile">
            <div className="metric-lbl">Total Monitored</div>
            <div className="metric-num">{totalCount}</div>
          </div>
          <div className="metric-tile green">
            <div className="metric-lbl">Active Telemetry</div>
            <div className="metric-num">{activeCount}</div>
          </div>
          <div className="metric-tile orange">
            <div className="metric-lbl">Inactive Nodes</div>
            <div className="metric-num">{inactiveCount}</div>
          </div>
          <div className="metric-tile red">
            <div className="metric-lbl">Decommissioned</div>
            <div className="metric-num">{decommissionedCount}</div>
          </div>
        </div>

        {/* Controls Bar */}
        <div className="controls-bar">
          <div className="search-wrapper">
            <SearchIcon size={15} className="search-icon-pos" />
            <input 
              type="text" 
              placeholder="Search assets by name, hostname, IP or tags..." 
              className="search-input-field"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <select 
            className="filter-dropdown"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="all">All Statuses</option>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
            <option value="decommissioned">Decommissioned</option>
          </select>

          {canWrite && (
            <button className="btn-action-primary" onClick={handleOpenRegister}>
              <PlusIcon size={14} /> REGISTER_NEW_ASSET
            </button>
          )}
        </div>

        {/* Table List */}
        <div className="table-panel">
          {loading ? (
            <div className="no-data-panel">RETRIEVING_SECURITY_NODES...</div>
          ) : filteredAssets.length > 0 ? (
            <table className="data-table">
              <thead>
                <tr>
                  <th>Asset Name</th>
                  <th>Hostname</th>
                  <th>IP Address</th>
                  <th>Telemetry tags</th>
                  <th>State</th>
                  {canWrite && <th style={{ textAlign: 'right' }}>Actions</th>}
                </tr>
              </thead>
              <tbody>
                {filteredAssets.map(asset => (
                  <tr key={asset._id}>
                    <td style={{ fontWeight: 600, color: '#fff' }}>{asset.name}</td>
                    <td style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '12px' }}>{asset.hostname}</td>
                    <td style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '12px', color: 'var(--cyan)' }}>
                      {asset.ip || 'DHCP / Dynamic'}
                    </td>
                    <td>
                      {Array.isArray(asset.tags) && asset.tags.map(t => (
                        <span key={t} className="tag-chip">{t}</span>
                      ))}
                    </td>
                    <td>
                      <span className={`status-badge ${asset.status}`}>
                        {asset.status.toUpperCase()}
                      </span>
                    </td>
                    {canWrite && (
                      <td style={{ textAlign: 'right' }}>
                        <div className="row-actions" style={{ justifyContent: 'flex-end' }}>
                          <button 
                            className="btn-row-action" 
                            title="Edit Node Parameters"
                            onClick={() => handleOpenEdit(asset)}
                          >
                            <EditIcon size={14} />
                          </button>
                          {asset.status !== 'decommissioned' && (
                            <button 
                              className="btn-row-action delete" 
                              title="Decommission Node"
                              onClick={() => handleDecommission(asset._id)}
                            >
                              <TrashIcon size={14} />
                            </button>
                          )}
                        </div>
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <div className="no-data-panel">
              NO_SECURITY_NODES_DISCOVERED_MATCHING_CRITERIA
            </div>
          )}
        </div>

        {/* Modal form */}
        {isModalOpen && (
          <div className="modal-mask" onClick={() => setIsModalOpen(false)}>
            <div className="modal-wrapper" onClick={e => e.stopPropagation()}>
              <div className="modal-header">
                <div className="modal-title">
                  <ServerIcon size={16} /> {selectedAsset ? 'EDIT_NODE_PARAMETERS' : 'REGISTER_SECURITY_NODE'}
                </div>
                <button className="btn-modal-close" onClick={() => setIsModalOpen(false)}>
                  <CloseIcon size={18} />
                </button>
              </div>

              <form onSubmit={handleFormSubmit}>
                <div className="modal-body">
                  <div className="form-field">
                    <label className="form-label">Asset Name *</label>
                    <input 
                      type="text" 
                      className="form-input" 
                      placeholder="e.g. Primary Active Directory Server"
                      value={formData.name}
                      onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                      required
                    />
                  </div>

                  <div className="form-field">
                    <label className="form-label">Hostname *</label>
                    <input 
                      type="text" 
                      className="form-input" 
                      placeholder="e.g. prod-ad-01.local"
                      value={formData.hostname}
                      onChange={(e) => setFormData(prev => ({ ...prev, hostname: e.target.value }))}
                      required
                    />
                  </div>

                  <div className="form-field">
                    <label className="form-label">IP Address</label>
                    <input 
                      type="text" 
                      className="form-input" 
                      placeholder="e.g. 10.0.0.10 (optional)"
                      value={formData.ip}
                      onChange={(e) => setFormData(prev => ({ ...prev, ip: e.target.value }))}
                    />
                  </div>

                  <div className="form-field">
                    <label className="form-label">Telemetry Tags (comma separated)</label>
                    <input 
                      type="text" 
                      className="form-input" 
                      placeholder="e.g. crown-jewel, production, domain-controller"
                      value={formData.tags}
                      onChange={(e) => setFormData(prev => ({ ...prev, tags: e.target.value }))}
                    />
                  </div>

                  <div className="form-field">
                    <label className="form-label">State Status</label>
                    <select 
                      className="form-input"
                      value={formData.status}
                      onChange={(e) => setFormData(prev => ({ ...prev, status: e.target.value }))}
                    >
                      <option value="active">Active</option>
                      <option value="inactive">Inactive</option>
                      <option value="decommissioned">Decommissioned</option>
                    </select>
                  </div>

                  <div className="form-field">
                    <label className="form-label">Asset Description</label>
                    <textarea 
                      className="form-input" 
                      style={{ height: '70px', resize: 'none' }}
                      placeholder="Provide purpose of asset, owners, or compliance requirements..."
                      value={formData.description}
                      onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                    />
                  </div>
                </div>

                <div className="modal-footer">
                  <button type="button" className="btn-ghost" onClick={() => setIsModalOpen(false)}>CANCEL</button>
                  <button type="submit" className="btn-action-primary">COMMIT_NODES</button>
                </div>
              </form>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}

export default Assets;
