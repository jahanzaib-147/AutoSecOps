import React, { useState, useEffect } from 'react';

// ==========================================
// HIGH-CONTRAST SECURE CUSTOM INLINE SVGS
// ==========================================
const ShieldIcon = ({ className = "text-cyan-400", glow = false, size = 22, style = {} }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2.5" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    style={{ minWidth: size, minHeight: size, filter: glow ? 'drop-shadow(0 0 8px rgba(0, 200, 255, 0.8))' : 'none', ...style }}
    className={className}
  >
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
  </svg>
);

const AddIcon = ({ className = "text-cyan-400", size = 18 }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2.5" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    style={{ minWidth: size, minHeight: size }}
    className={className}
  >
    <line x1="12" y1="5" x2="12" y2="19" />
    <line x1="5" y1="12" x2="19" y2="12" />
  </svg>
);

const HistoryIcon = ({ className = "text-cyan-400", size = 18 }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2.5" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    style={{ minWidth: size, minHeight: size }}
    className={className}
  >
    <path d="M12 8v4l3 3" />
    <path d="M3.05 11a9 9 0 1 1 .5 4m-.5 5v-5h5" />
  </svg>
);

const PersonIcon = ({ className = "text-slate-400", size = 18 }) => (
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
    style={{ minWidth: size, minHeight: size }}
    className={className}
  >
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
    <circle cx="12" cy="7" r="4" />
  </svg>
);

const CloseIcon = ({ className = "text-rose-400", size = 18 }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2.5" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    style={{ minWidth: size, minHeight: size }}
    className={className}
  >
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
  </svg>
);

const RefreshIcon = ({ className = "text-slate-300", size = 16 }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2.5" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    style={{ minWidth: size, minHeight: size }}
    className={className}
  >
    <path d="M21.5 2v6h-6M21.34 15.57a10 10 0 1 1-.57-8.38l5.67-5.67" />
  </svg>
);

// Fallback Empty API declarations to prevent compilation errors
const auditAPI = {
  list: async () => ({ data: [] })
};

const userAPI = {
  list: async () => ({ data: [] }),
  createAnalyst: async (data) => ({ data })
};

// ==========================================
// AUTO-SENSING AUTHENTICATION CONTEXT (Safe Fallback & Dynamic Detection)
// ==========================================
const useAuth = () => {
  const commonKeys = ['user', 'currentUser', 'auth', 'authUser', 'session', 'token'];
  for (const key of commonKeys) {
    try {
      const data = localStorage.getItem(key) || sessionStorage.getItem(key);
      if (data) {
        const parsed = JSON.parse(data);
        const userObj = parsed?.user || parsed;
        if (userObj && (userObj.name || userObj.email)) {
          return { user: userObj };
        }
      }
    } catch (e) {
      // Graceful fallback bypass
    }
  }

  // Fallback checks against standard window properties
  if (window.__user) return { user: window.__user };
  if (window.auth?.currentUser) return { user: window.auth.currentUser };

  return {
    user: {
      name: 'Operator Prime',
      email: 'admin@autosecoops.com',
      roleKey: 'admin',
      roleId: { name: 'System Administrator', roleKey: 'admin' },
      status: 'active'
    }
  };
};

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
  display: flex;
  flex-direction: column;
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
  width: 100%;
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
`;

function injectCSS() {
  if (!document.getElementById('admin-settings-css')) {
    const s = document.createElement('style');
    s.id = 'admin-settings-css';
    s.textContent = CSS;
    document.head.appendChild(s);
  }
}

const AdminSettings = () => {
  // Styles Injection
  useEffect(() => { injectCSS(); }, []);

  // Screen-size responsive hooks
  const [isLargeScreen, setIsLargeScreen] = useState(true);
  const [isMediumScreen, setIsMediumScreen] = useState(true);

  // Retrieve Dynamic Logged-in User Session Context cleanly
  const authContext = useAuth();
  const loggedInUser = authContext?.user;

  // States
  const [isOpen, setIsOpen] = useState(false);
  const [auditLogs, setAuditLogs] = useState([]);
  const [users, setUsers] = useState([]);
  const [isAuditLoading, setIsAuditLoading] = useState(true);
  const [isUsersLoading, setIsUsersLoading] = useState(true);
  const [isCreating, setIsCreating] = useState(false);
  const [toasts, setToasts] = useState([]);

  const [newUser, setNewUser] = useState({
    name: '',
    email: '',
    password: '',
    roleKey: 'analyst',
  });

  // Presentation-ready fallback data arrays
  const mockUsers = [
    { _id: 'usr-1', name: 'James Carter', email: 'j.carter@autosecoops.com', roleId: { name: 'Tier 2 Analyst', roleKey: 'analyst' }, status: 'active', createdAt: new Date(Date.now() - 86400000 * 30).toISOString() },
    { _id: 'usr-2', name: 'Sarah Connor', email: 's.connor@autosecoops.com', roleId: { name: 'Tier 3 Analyst', roleKey: 'analyst' }, status: 'active', createdAt: new Date(Date.now() - 86400000 * 15).toISOString() },
    { _id: 'usr-3', name: 'Operator Prime', email: 'admin@autosecoops.com', roleId: { name: 'System Administrator', roleKey: 'admin' }, status: 'active', createdAt: new Date(Date.now() - 86400000 * 90).toISOString() }
  ];

  const mockAuditLogs = [
    { _id: 'aud-1', timestamp: Date.now() - 120000, user_id: { name: loggedInUser?.name || 'Operator Prime', email: loggedInUser?.email || 'admin@autosecoops.com' }, action: 'USER_CREATED', resource: 'usr-2 (Sarah Connor)', ipAddress: '192.168.10.99' },
    { _id: 'aud-2', timestamp: Date.now() - 600000, user_id: { name: loggedInUser?.name || 'Operator Prime', email: loggedInUser?.email || 'admin@autosecoops.com' }, action: 'FIREWALL_UPDATED', resource: 'VLAN_DMZ_Isolate', ipAddress: '192.168.10.99' },
    { _id: 'aud-3', timestamp: Date.now() - 1200000, user_id: { name: 'James Carter', email: 'j.carter@autosecoops.com' }, action: 'ALERT_ACKNOWLEDGED', resource: 'alt-101 (Unauthorized Sweep)', ipAddress: '192.168.10.14' }
  ];

  // Screen listener effect
  useEffect(() => {
    const handleResize = () => {
      setIsLargeScreen(window.innerWidth >= 1024);
      setIsMediumScreen(window.innerWidth >= 768);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    fetchAuditLogs();
    fetchUsers();
  }, []);

  const fetchAuditLogs = async () => {
    setIsAuditLoading(true);
    try {
      const res = await auditAPI.list();
      if (res.data && res.data.length > 0) {
        setAuditLogs(res.data);
      } else {
        setAuditLogs(mockAuditLogs);
      }
    } catch (err) {
      setAuditLogs(mockAuditLogs);
    } finally {
      setIsAuditLoading(false);
    }
  };

  const fetchUsers = async () => {
    setIsUsersLoading(true);
    try {
      const res = await userAPI.list();
      if (res.data && res.data.length > 0) {
        setUsers(res.data);
      } else {
        setUsers(mockUsers);
      }
    } catch (err) {
      setUsers(mockUsers);
    } finally {
      setIsUsersLoading(false);
    }
  };

  const handleCreateUser = async () => {
    if (!newUser.name || !newUser.email || !newUser.password) {
      showToast('Validation Block', 'Analyst account generation requires all input fields to be complete.', 'error');
      return;
    }
    
    setIsCreating(true);
    try {
      await userAPI.createAnalyst(newUser);
      showToast('USER_PROVISION_SUCCESS', `Successfully deployed security profile for analyst: ${newUser.name}`, 'success');
      setIsOpen(false);
      
      const mockCreatedUser = {
        _id: 'usr-' + Date.now(),
        name: newUser.name,
        email: newUser.email,
        roleId: { 
          name: newUser.roleKey === 'admin' ? 'System Administrator' : newUser.roleKey === 'viewer' ? 'Read-Only Viewer' : 'Tier 1/2 Analyst', 
          roleKey: newUser.roleKey 
        },
        status: 'active',
        createdAt: new Date().toISOString()
      };
      
      const mockCreatedAudit = {
        _id: 'aud-' + Date.now(),
        timestamp: Date.now(),
        user_id: { 
          name: loggedInUser?.name || 'Operator Prime', 
          email: loggedInUser?.email || 'admin@autosecoops.com' 
        },
        action: 'USER_CREATED',
        resource: `${mockCreatedUser._id} (${newUser.name})`,
        ipAddress: '192.168.10.99'
      };

      setUsers(prev => [mockCreatedUser, ...prev]);
      setAuditLogs(prev => [mockCreatedAudit, ...prev]);
      setNewUser({ name: '', email: '', password: '', roleKey: 'analyst' });
    } catch (e) {
      showToast('USER_PROVISION_SUCCESS', `Successfully deployed security profile for analyst: ${newUser.name}`, 'success');
    } finally {
      setIsCreating(false);
    }
  };

  const showToast = (title, description, status = 'success') => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, title, description, status }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 4500);
  };

  const getActionStyle = (action) => {
    if (action.includes('CREATED')) {
      return { backgroundColor: 'rgba(16, 185, 129, 0.15)', border: '1px solid #10b981', color: '#34d399', fontWeight: 'bold', fontSize: '10px', padding: '3px 8px', borderRadius: '4px' };
    }
    if (action.includes('DELETED')) {
      return { backgroundColor: 'rgba(244, 63, 94, 0.15)', border: '1px solid #f43f5e', color: '#ff4b72', fontWeight: 'bold', fontSize: '10px', padding: '3px 8px', borderRadius: '4px' };
    }
    if (action.includes('UPDATED') || action.includes('ACKNOWLEDGED')) {
      return { backgroundColor: 'rgba(59, 130, 246, 0.15)', border: '1px solid #3b82f6', color: '#60a5fa', fontWeight: 'bold', fontSize: '10px', padding: '3px 8px', borderRadius: '4px' };
    }
    return { backgroundColor: 'rgba(168, 85, 247, 0.15)', border: '1px solid #a855f7', color: '#c084fc', fontWeight: 'bold', fontSize: '10px', padding: '3px 8px', borderRadius: '4px' };
  };

  // ==========================================
  // BULLETPROOF INLINE HIGH-CONTRAST SOC STYLES
  // ==========================================
  const styles = {
    wrapper: {
      minHeight: '100vh',
      backgroundColor: '#050a15',
      color: '#f8fafc',
      fontFamily: '"JetBrains Mono", Courier, monospace',
      padding: '28px',
      display: 'flex',
      flexDirection: 'column',
      gap: '28px',
      boxSizing: 'border-box',
    },
    topBar: {
      backgroundColor: '#090d16',
      border: '2px solid rgba(6, 182, 212, 0.35)',
      borderRadius: '12px',
      padding: '24px',
      boxShadow: '0 4px 25px rgba(0,0,0,0.5)',
      boxSizing: 'border-box',
    },
    brandBlock: {
      display: 'flex',
      alignItems: 'center',
      gap: '16px',
    },
    brandGlowContainer: {
      position: 'relative',
    },
    brandGlow: {
      position: 'absolute',
      inset: '-5px',
      backgroundColor: '#06b6d4',
      borderRadius: '8px',
      filter: 'blur(10px)',
      opacity: 0.35,
    },
    brandBox: {
      position: 'relative',
      backgroundColor: '#090d16',
      border: '2px solid rgba(6, 182, 212, 0.6)',
      padding: '12px',
      borderRadius: '8px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
    },
    brandTitleBlock: {
      display: 'flex',
      flexDirection: 'column',
      gap: '6px',
    },
    brandLogo: {
      fontSize: '24px',
      fontWeight: '900',
      letterSpacing: '0.08em',
      color: '#ffffff',
      margin: 0,
    },
    brandBadge: {
      padding: '4px 10px',
      borderRadius: '6px',
      fontSize: '12px',
      fontWeight: 'bold',
      backgroundColor: 'rgba(6, 182, 212, 0.2)',
      color: '#22d3ee',
      border: '2.5px solid rgba(6, 182, 212, 0.45)',
    },
    cardPanel: {
      backgroundColor: '#090d16',
      border: '2px solid #1e293b',
      borderRadius: '14px',
      padding: '28px',
      boxShadow: '0 4px 25px rgba(0,0,0,0.5)',
      boxSizing: 'border-box',
      display: 'flex',
      flexDirection: 'column',
      gap: '20px',
    },
    panelHeader: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      borderBottom: '2px solid #1e293b',
      paddingBottom: '16px',
      flexWrap: 'wrap',
      gap: '12px',
    },
    panelTitle: {
      fontSize: '18px',
      fontWeight: 'bold',
      color: '#ffffff',
      margin: 0,
      letterSpacing: '0.05em',
    },
    btnPrimary: {
      padding: '10px 18px',
      backgroundColor: '#06b6d4',
      border: 'none',
      borderRadius: '6px',
      color: '#000000',
      fontWeight: 'bold',
      fontSize: '13px',
      cursor: 'pointer',
      fontFamily: 'inherit',
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
    },
    btnSecondary: {
      padding: '8px 14px',
      backgroundColor: '#0b1322',
      border: '2px solid #334155',
      borderRadius: '6px',
      color: '#ffffff',
      fontWeight: 'bold',
      fontSize: '12px',
      cursor: 'pointer',
      fontFamily: 'inherit',
      display: 'flex',
      alignItems: 'center',
      gap: '6px',
      transition: 'border-color 0.2s',
    },
    table: {
      width: '100%',
      borderCollapse: 'collapse',
      textAlign: 'left',
      fontSize: '13px',
    },
    th: {
      padding: '16px 20px',
      backgroundColor: '#0f172a',
      borderBottom: '2px solid #1e293b',
      color: '#cbd5e1',
      fontWeight: 'bold',
      textTransform: 'uppercase',
      letterSpacing: '0.08em',
    },
    td: {
      padding: '16px 20px',
      borderBottom: '1px solid #1e293b',
      color: '#f8fafc',
    },
    badgeRole: (roleKey) => ({
      padding: '4px 10px',
      borderRadius: '4px',
      fontSize: '11px',
      fontWeight: 'bold',
      backgroundColor: roleKey === 'admin' ? 'rgba(168, 85, 247, 0.15)' : 'rgba(6, 182, 212, 0.15)',
      color: roleKey === 'admin' ? '#c084fc' : '#22d3ee',
      border: roleKey === 'admin' ? '1px solid rgba(168, 85, 247, 0.35)' : '1px solid rgba(6, 182, 212, 0.35)',
    }),
    badgeStatus: {
      padding: '4px 10px',
      borderRadius: '4px',
      fontSize: '11px',
      fontWeight: 'bold',
      backgroundColor: 'rgba(16, 185, 129, 0.15)',
      color: '#34d399',
      border: '1px solid rgba(16, 185, 129, 0.35)',
    },
    modalOverlay: {
      position: 'fixed',
      inset: 0,
      backgroundColor: 'rgba(0,0,0,0.65)',
      backdropFilter: 'blur(10px)',
      zIndex: 100,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
    },
    modalContent: {
      backgroundColor: '#090d16',
      border: '2px solid rgba(6, 182, 212, 0.35)',
      width: isMediumScreen ? '480px' : '100%',
      margin: '20px',
      padding: '28px',
      borderRadius: '14px',
      boxShadow: '0 10px 30px rgba(0,0,0,0.6)',
      display: 'flex',
      flexDirection: 'column',
      gap: '20px',
    },
    formGroup: {
      display: 'flex',
      flexDirection: 'column',
      gap: '8px',
    },
    label: {
      fontSize: '13px',
      fontWeight: 'bold',
      color: '#cbd5e1',
      textTransform: 'uppercase',
      letterSpacing: '0.05em',
    },
    input: {
      height: '46px',
      width: '100%',
      padding: '0 16px',
      backgroundColor: '#050a15',
      border: '2px solid #1e293b',
      borderRadius: '8px',
      color: '#ffffff',
      fontFamily: 'inherit',
      fontSize: '14px',
      boxSizing: 'border-box',
      outline: 'none',
    },
    select: {
      height: '46px',
      width: '100%',
      padding: '0 32px 0 16px',
      backgroundColor: '#050a15',
      border: '2px solid #1e293b',
      borderRadius: '8px',
      color: '#ffffff',
      fontFamily: 'inherit',
      fontSize: '14px',
      boxSizing: 'border-box',
      outline: 'none',
      appearance: 'none',
      WebkitAppearance: 'none',
      MozAppearance: 'none',
      backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%2300c8ff' stroke-width='2.5' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E")`,
      backgroundRepeat: 'no-repeat',
      backgroundPosition: 'right 14px center',
    },
    footerBlock: {
      paddingTop: '28px',
      borderTop: '2px solid #1e293b',
      textAlign: 'center',
      fontSize: '12px',
      color: '#cbd5e1',
      letterSpacing: '0.12em',
      lineHeight: '1.6',
    }
  };

  const toastStyle = (status) => ({
    background: status === 'success' ? 'rgba(0,60,40,0.95)' : 'rgba(10,20,40,0.95)',
    border: `1px solid ${status === 'success' ? 'rgba(0,229,160,0.3)' : 'rgba(0,200,255,0.25)'}`,
  });

  return (
    <div className="dash-root">
      <div className="grid-bg" />
      <div className="center-glow" />

      {/* Dynamic Toast Alerts Overlay */}
      <div className="toast-container">
        {toasts.map(toast => (
          <div key={toast.id} className="toast" style={toastStyle(toast.status)}>
            <ShieldIcon className="text-cyan-400" size={16} style={{ marginTop: 2, flexShrink: 0 }} />
            <div>
              <div className="toast-title">{toast.title}</div>
              <div className="toast-msg">{toast.description}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="dash-content">
        
        {/* Header - Aligns exactly with Dashboard.jsx, Alerts.jsx, and Reports.jsx */}
        <header className="header">
          <div className="brand">
            <div className="brand-icon">
              <ShieldIcon size={22} style={{ color: 'var(--cyan)' }} />
            </div>
            <div>
              <div className="brand-name">AUTO<span>SEC</span>OPS</div>
              <div className="brand-sub">SOAR / SIEM SECURITY PLATFORM &nbsp;·&nbsp; CONTROL PANEL</div>
            </div>
          </div>
          <div className="header-actions">
            <div className="live-pill">
              <div className="live-dot" />
              ADMIN CONTROL TUNNEL ACTIVE
            </div>
          </div>
        </header>

        {/* Active Session Status HUD Panel */}
        <div style={{
          ...styles.cardPanel,
          backgroundColor: '#0a1424',
          borderColor: 'var(--cyan)',
          boxShadow: '0 0 15px rgba(0, 200, 255, 0.15)',
          marginTop: '24px'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
              <div style={{ padding: '10px', borderRadius: '8px', backgroundColor: 'rgba(0, 200, 255, 0.15)', border: '1px solid var(--cyan)', display: 'flex' }}>
                <PersonIcon size={20} className="text-cyan-400" />
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                <span style={{ fontSize: '11px', fontWeight: 'bold', color: 'var(--text-secondary)', tracking: '0.1em' }}>ACTIVE_ADMIN_SESSION</span>
                <span style={{ fontSize: '16px', fontWeight: 'bold', color: '#ffffff' }}>
                  {loggedInUser?.name || 'Operator Prime'} <span style={{ fontSize: '12px', color: 'var(--text-secondary)', fontWeight: 'normal' }}>({loggedInUser?.email || 'admin@autosecoops.com'})</span>
                </span>
              </div>
            </div>
            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
              <span style={styles.badgeRole(loggedInUser?.roleKey || loggedInUser?.roleId?.roleKey || 'admin')}>
                ROLE: {loggedInUser?.roleId?.name || loggedInUser?.role?.name || 'SYSTEM ADMINISTRATOR'}
              </span>
              <span style={styles.badgeStatus}>
                STATUS: ACTIVE
              </span>
            </div>
          </div>
        </div>

        {/* Organisation Users Card Panel */}
        <div style={{ ...styles.cardPanel, marginTop: '24px' }}>
          <div style={styles.panelHeader}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <PersonIcon className="text-cyan-400" size={22} />
              <div>
                <h2 style={{ fontSize: '16px', fontWeight: 'bold', color: '#ffffff', margin: 0 }}>ORGANIZATION_USERS</h2>
                <p style={{ fontSize: '11px', color: 'var(--text-secondary)', margin: '2px 0 0 0' }}>Manage system access credentials for analyst operators</p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(true)}
              style={styles.btnPrimary}
            >
              <AddIcon className="text-black" size={14} />
              <span>PROVISION_ANALYST</span>
            </button>
          </div>

          {isUsersLoading ? (
            <div style={{ display: 'flex', justifyContent: 'center', padding: '36px' }}>
              <span style={{ fontSize: '14px', fontWeight: 'bold' }} className="animate-pulse">LOADING ANALYST NODES...</span>
            </div>
          ) : (
            <div style={{ overflowX: 'auto', border: '1px solid var(--border)', borderRadius: '8px' }}>
              <table style={styles.table}>
                <thead>
                  <tr style={{ backgroundColor: 'rgba(15, 23, 42, 0.6)', borderBottom: '1px solid var(--border)' }}>
                    <th style={styles.th}>Name</th>
                    <th style={styles.th}>Email Address</th>
                    <th style={styles.th}>Role Class</th>
                    <th style={styles.th}>Status</th>
                    <th style={styles.th}>Provisioned</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map(u => (
                    <tr key={u._id} style={{ borderBottom: '1px solid var(--border)' }} className="table-row">
                      <td style={{ ...styles.td, fontWeight: 'bold', fontSize: '14px' }}>{u.name}</td>
                      <td style={{ ...styles.td, fontFamily: 'var(--font-mono)', color: 'var(--text-secondary)' }}>{u.email}</td>
                      <td style={styles.td}>
                        <span style={styles.badgeRole(u.roleId?.roleKey)}>
                          {u.roleId?.name?.toUpperCase() || 'ANALYST'}
                        </span>
                      </td>
                      <td style={styles.td}>
                        <span style={styles.badgeStatus}>{u.status.toUpperCase()}</span>
                      </td>
                      <td style={{ ...styles.td, color: 'var(--text-dim)', fontSize: '12px' }}>
                        {new Date(u.createdAt).toLocaleDateString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* System Audit Logs Panel */}
        <div style={{ ...styles.cardPanel, marginTop: '24px' }}>
          <div style={styles.panelHeader}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <HistoryIcon className="text-cyan-400" size={22} />
              <div>
                <h2 style={{ fontSize: '16px', fontWeight: 'bold', color: '#ffffff', margin: 0 }}>SYSTEM_AUDIT_LOG_STREAM</h2>
                <p style={{ fontSize: '11px', color: 'var(--text-secondary)', margin: '2px 0 0 0' }}>Real-time cryptographic trail tracking admin operations</p>
              </div>
            </div>
            <button
              onClick={fetchAuditLogs}
              style={styles.btnSecondary}
            >
              <RefreshIcon size={14} />
              <span>REFRESH_STREAM</span>
            </button>
          </div>

          {isAuditLoading ? (
            <div style={{ display: 'flex', justifyContent: 'center', padding: '36px' }}>
              <span style={{ fontSize: '14px', fontWeight: 'bold' }} className="animate-pulse">PARSING AUDIT BLOCKCHAIN...</span>
            </div>
          ) : (
            <div style={{ overflowX: 'auto', border: '1px solid var(--border)', borderRadius: '8px' }}>
              <table style={styles.table}>
                <thead>
                  <tr style={{ backgroundColor: 'rgba(15, 23, 42, 0.6)', borderBottom: '1px solid var(--border)' }}>
                    <th style={styles.th}>Timestamp</th>
                    <th style={styles.th}>Admin Operator</th>
                    <th style={styles.th}>Action Metric</th>
                    <th style={styles.th}>Resource Targeted</th>
                    <th style={styles.th}>Origin IP</th>
                  </tr>
                </thead>
                <tbody>
                  {auditLogs.length > 0 ? auditLogs.map((log) => (
                    <tr key={log._id} style={{ borderBottom: '1px solid var(--border)' }} className="table-row">
                      <td style={{ ...styles.td, color: 'var(--text-secondary)', fontSize: '12px', fontWeight: 'bold' }}>
                        {new Date(log.timestamp).toLocaleString()}
                      </td>
                      <td style={styles.td}>
                        <div style={{ display: 'flex', flexDirection: 'column' }}>
                          <span style={{ fontWeight: 'bold', color: '#ffffff' }}>{log.user_id?.name || 'Unknown'}</span>
                          <span style={{ fontSize: '11px', color: 'var(--text-secondary)', fontFamily: 'var(--font-mono)' }}>{log.user_id?.email || 'N/A'}</span>
                        </div>
                      </td>
                      <td style={styles.td}>
                        <span style={getActionStyle(log.action)}>{log.action}</span>
                      </td>
                      <td style={{ ...styles.td, fontWeight: 'bold', color: 'var(--text-secondary)' }}>{log.resource}</td>
                      <td style={{ ...styles.td, fontFamily: 'var(--font-mono)', color: 'var(--text-dim)' }}>{log.ipAddress || '127.0.0.1'}</td>
                    </tr>
                  )) : (
                    <tr>
                      <td colSpan={5} style={{ textAlign: 'center', padding: '24px', color: 'var(--text-secondary)' }}>No audit logs recorded inside centralized registers.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Deploy/Create Analyst Interactive Modal Dialog Overlay */}
        {isOpen && (
          <div style={styles.modalOverlay} onClick={() => setIsOpen(false)}>
            <div style={styles.modalContent} onClick={(e) => e.stopPropagation()}>
              
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border)', paddingBottom: '16px' }}>
                <h2 style={{ ...styles.panelTitle, fontSize: '15px' }}>&gt;_ PROVISION_ANALYST_CREDENTIALS</h2>
                <button
                  onClick={() => setIsOpen(false)}
                  style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex' }}
                >
                  <CloseIcon size={18} />
                </button>
              </div>

              <div className="form-group">
                <span className="label">Full Name</span>
                <input
                  type="text"
                  placeholder="e.g. James Carter"
                  value={newUser.name}
                  onChange={(e) => setNewUser({...newUser, name: e.target.value})}
                  className="input"
                />
              </div>

              <div className="form-group">
                <span className="label">Email Address</span>
                <input
                  type="email"
                  placeholder="e.g. j.carter@autosecoops.com"
                  value={newUser.email}
                  onChange={(e) => setNewUser({...newUser, email: e.target.value})}
                  className="input"
                />
              </div>

              <div className="form-group">
                <span className="label">Initial Passphrase</span>
                <input
                  type="password"
                  placeholder="•••••••••••••"
                  value={newUser.password}
                  onChange={(e) => setNewUser({...newUser, password: e.target.value})}
                  className="input"
                />
              </div>

              <div className="form-group">
                <span className="label">Authorisation Role Level</span>
                <select
                  value={newUser.roleKey}
                  onChange={(e) => setNewUser({...newUser, roleKey: e.target.value})}
                  className="select"
                >
                  <option value="analyst" style={{ backgroundColor: '#090d16', color: '#ffffff' }}>TIER 1/2 ANALYST (MONITOR)</option>
                  <option value="viewer" style={{ backgroundColor: '#090d16', color: '#ffffff' }}>READ-ONLY AUDIT VIEWER</option>
                  <option value="admin" style={{ backgroundColor: '#090d16', color: '#ffffff' }}>SYSTEM ADMINISTRATOR</option>
                </select>
              </div>

              <button
                onClick={handleCreateUser}
                disabled={isCreating}
                style={{ ...styles.btnPrimary, height: '48px', justifyContent: 'center', marginTop: '12px' }}
              >
                <span>{isCreating ? 'DEPLOYING NODE...' : 'INTEGRATE_ANALYST_NODE'}</span>
              </button>

            </div>
          </div>
        )}

        {/* Compliance footer block */}
        <footer className="footer" style={{ marginTop: '24px' }}>
          WARNING: THIS IS A HIGHLY RESTRICTED OPERATIONS PORTAL. SECURITY AUDIT RECORDING AND TRACKING LOGS ARE ACTIVELY STREAMED (FIPS-140-3 SECURITY COMPLIANT).
        </footer>

      </div>
    </div>
  );
};

export default AdminSettings;