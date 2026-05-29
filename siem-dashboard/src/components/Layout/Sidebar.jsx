import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate, useInRouterContext } from 'react-router-dom';

// ─── Tabler icon font (loaded once) ────────────────────────────────────────
if (typeof document !== 'undefined' && !document.getElementById('tabler-icons-css')) {
  const link = document.createElement('link');
  link.id = 'tabler-icons-css';
  link.rel = 'stylesheet';
  link.href = 'https://cdn.jsdelivr.net/npm/@tabler/icons-webfont@latest/tabler-icons.min.css';
  document.head.appendChild(link);
}

// ─── Design tokens ──────────────────────────────────────────────────────────
const C = {
  bg:          '#111318',
  bgCard:      '#181c26',
  bgHover:     '#1a1f2e',
  bgActive:    '#1a2035',
  border:      '#252a36',
  blue:        '#2563eb',
  blueText:    '#60a5fa',
  textPri:     '#e8eaf0',
  textSec:     '#9aa0ad',
  textDim:     '#5a5f6e',
  red:         '#ef4444',
  redText:     '#f87171',
  purpleText:  '#c084fc',
  green:       '#22c55e',
  mono:        "'IBM Plex Mono', 'JetBrains Mono', monospace",
  sans:        "Inter, system-ui, sans-serif",
};

// ─── Auth (resilient) ───────────────────────────────────────────────────────
const useAuthLocal = () => {
  const keys = ['user', 'currentUser', 'auth', 'authUser', 'session', 'token'];
  for (const key of keys) {
    try {
      const raw = localStorage.getItem(key) || sessionStorage.getItem(key);
      if (raw) {
        const parsed = JSON.parse(raw);
        const u = parsed?.user || parsed;
        if (u && (u.name || u.email)) return { user: u };
      }
    } catch (_) {}
  }
  if (typeof window !== 'undefined' && window.__user) return { user: window.__user };
  return {
    user: {
      name: 'Operator Prime',
      email: 'admin@autosecoops.com',
      role: { roleKey: 'admin' },
    },
  };
};

// ─── Navigation groups ──────────────────────────────────────────────────────
const NAV_GROUPS = [
  {
    label: 'Overview',
    items: [
      { label: 'Dashboard',        path: '/dashboard',        icon: 'ti-layout-dashboard'     },
      { label: 'Custom dashboard', path: '/custom-dashboard', icon: 'ti-layout-board'         },
      { label: 'Threat map',       path: '/threat-map',       icon: 'ti-map-2'                },
    ],
  },
  {
    label: 'Monitoring',
    items: [
      { label: 'System health',    path: '/system-health',    icon: 'ti-activity'             },
      { label: 'Logs',             path: '/logs',             icon: 'ti-file-text'            },
      { label: 'Alerts',           path: '/alerts',           icon: 'ti-alert-triangle',
        badge: 3, badgeColor: 'red' },
      { label: 'Reports',          path: '/reports',          icon: 'ti-chart-bar'            },
    ],
  },
  {
    label: 'Platform',
    items: [
      { label: 'Connect database', path: '/connect-database', icon: 'ti-database'             },
      { label: 'Ask AI',           path: '/ask-ai',           icon: 'ti-robot',
        badge: 'Beta', badgeColor: 'purple' },
    ],
  },
  {
    label: 'System',
    items: [
      { label: 'Support',          path: '/support',          icon: 'ti-lifebuoy'             },
      { label: 'Settings',         path: '/settings',         icon: 'ti-settings'             },
      { label: 'Admin settings',   path: '/admin-settings',   icon: 'ti-shield-check',
        adminOnly: true },
      { label: 'Rule engine',      path: '/rules',            icon: 'ti-filter'               },
      { label: 'Audit trail',      path: '/audit-trail',      icon: 'ti-history'              },
    ],
  },
];

// ─── Single nav item ────────────────────────────────────────────────────────
const NavItem = ({ item, isActive, isCollapsed, onClick }) => {
  const [hovered, setHovered] = useState(false);

  const badgeStyle = item.badgeColor === 'purple'
    ? { background: 'rgba(139,92,246,.15)', color: C.purpleText, border: '1px solid rgba(139,92,246,.25)' }
    : { background: 'rgba(239,68,68,.15)',  color: C.redText,    border: '1px solid rgba(239,68,68,.25)'  };

  return (
    <button
      onClick={onClick}
      title={isCollapsed ? item.label : undefined}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        width: '100%',
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
        padding: isCollapsed ? '9px 0' : '8px 10px',
        justifyContent: isCollapsed ? 'center' : 'flex-start',
        borderRadius: '4px',
        background: isActive ? C.bgActive : hovered ? C.bgHover : 'transparent',
        border: 'none',
        borderLeft: `2px solid ${isActive ? C.blue : 'transparent'}`,
        color: isActive ? C.textPri : hovered ? C.textSec : C.textDim,
        fontSize: '13px',
        fontFamily: C.sans,
        fontWeight: isActive ? '500' : '400',
        cursor: 'pointer',
        textAlign: 'left',
        boxSizing: 'border-box',
        transition: 'background .15s, color .15s, border-color .15s',
        flexShrink: 0,
        outline: 'none',
      }}
    >
      <i
        className={`ti ${item.icon}`}
        aria-hidden="true"
        style={{
          fontSize: '16px',
          flexShrink: 0,
          color: isActive ? C.blueText : 'inherit',
          fontStyle: 'normal',
        }}
      />
      {!isCollapsed && (
        <>
          <span style={{
            flex: 1,
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
          }}>
            {item.label}
          </span>
          {item.badge !== undefined && (
            <span style={{
              ...badgeStyle,
              fontSize: '10px',
              fontFamily: C.mono,
              fontWeight: '600',
              padding: '1px 6px',
              borderRadius: '3px',
              flexShrink: 0,
            }}>
              {item.badge}
            </span>
          )}
        </>
      )}
    </button>
  );
};

// ─── Sidebar content (shared between desktop + mobile drawer) ───────────────
const SidebarContent = ({ currentPath, navigate, onNavClick, isCollapsed }) => {
  const { user } = useAuthLocal();
  const roleKey = user?.roleKey || user?.role?.roleKey || 'member';
  const isAdmin = roleKey === 'admin';

  const initials = (user?.name || user?.email || 'U')
    .split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase();
  const displayName = user?.name || user?.email || 'User';
  const displayRole = user?.role?.name || user?.role?.roleKey || 'Member';

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', overflow: 'hidden' }}>

      {/* ── Brand header ── */}
      <div style={{
        padding: isCollapsed ? '14px 0' : '13px 14px',
        borderBottom: `1px solid ${C.border}`,
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
        justifyContent: isCollapsed ? 'center' : 'flex-start',
        flexShrink: 0,
      }}>
        <div style={{
          width: '30px', height: '30px', borderRadius: '5px',
          background: C.blue,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: '#fff', flexShrink: 0,
        }}>
          <i className="ti ti-shield-lock" aria-hidden="true" style={{ fontSize: '15px', fontStyle: 'normal' }} />
        </div>
        {!isCollapsed && (
          <div>
            <div style={{
              fontSize: '13px', fontWeight: '600',
              color: C.textPri, lineHeight: 1.2,
            }}>
              AutoSecOops
            </div>
            <div style={{
              fontSize: '10px', color: C.textDim,
              fontFamily: C.mono, lineHeight: 1.3, marginTop: '1px',
            }}>
              Security Platform
            </div>
          </div>
        )}
      </div>

      {/* ── Nav list ── */}
      <div style={{
        flex: 1, overflowY: 'auto', overflowX: 'hidden',
        padding: isCollapsed ? '10px 6px' : '10px 8px',
        display: 'flex', flexDirection: 'column',
      }}
        // Custom scrollbar via inline — minimal
      >
        {NAV_GROUPS.map((group) => {
          const items = group.items.filter(i => !i.adminOnly || isAdmin);
          if (!items.length) return null;
          return (
            <div key={group.label} style={{ marginBottom: '6px' }}>
              {!isCollapsed && (
                <div style={{
                  padding: '8px 10px 3px',
                  fontSize: '10px', fontWeight: '600',
                  color: C.textDim,
                  letterSpacing: '.1em',
                  textTransform: 'uppercase',
                  fontFamily: C.mono,
                  userSelect: 'none',
                }}>
                  {group.label}
                </div>
              )}
              {isCollapsed && <div style={{ height: '6px' }} />}
              {items.map(item => (
                <NavItem
                  key={item.path}
                  item={item}
                  isActive={currentPath === item.path}
                  isCollapsed={isCollapsed}
                  onClick={() => {
                    navigate(item.path);
                    onNavClick?.();
                  }}
                />
              ))}
            </div>
          );
        })}
      </div>

      {/* ── User footer ── */}
      <div style={{
        padding: isCollapsed ? '10px 0' : '10px 12px',
        borderTop: `1px solid ${C.border}`,
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
        justifyContent: isCollapsed ? 'center' : 'flex-start',
        flexShrink: 0,
      }}>
        {/* Avatar */}
        <div style={{
          width: '26px', height: '26px', borderRadius: '50%', flexShrink: 0,
          background: 'rgba(37,99,235,.2)',
          border: `1px solid rgba(37,99,235,.35)`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: '10px', fontWeight: '600',
          color: C.blueText, fontFamily: C.mono,
        }}>
          {initials}
        </div>

        {!isCollapsed && (
          <>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{
                fontSize: '12px', fontWeight: '500', color: C.textPri,
                whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
              }}>
                {displayName}
              </div>
              <div style={{ fontSize: '10px', color: C.textDim, fontFamily: C.mono }}>
                {displayRole}
              </div>
            </div>
            {/* Online dot */}
            <div style={{
              width: '6px', height: '6px', borderRadius: '50%',
              background: C.green, flexShrink: 0,
            }} title="Online" />
          </>
        )}
      </div>

    </div>
  );
};

// ─── Main SidebarForm ────────────────────────────────────────────────────────
const SidebarForm = ({ currentPath, navigate }) => {
  const [isMobile, setIsMobile]       = useState(window.innerWidth < 768);
  const [mobileOpen, setMobileOpen]   = useState(false);
  const [isCollapsed, setIsCollapsed] = useState(false);

  useEffect(() => {
    const h = () => {
      const mobile = window.innerWidth < 768;
      setIsMobile(mobile);
      if (!mobile) setMobileOpen(false);
    };
    window.addEventListener('resize', h);
    return () => window.removeEventListener('resize', h);
  }, []);

  // ── Mobile topbar + drawer ───────────────────────────────────────────────
  if (isMobile) {
    return (
      <>
        {/* Sticky mobile top bar */}
        <div style={{
          width: '100%', background: C.bg,
          borderBottom: `1px solid ${C.border}`,
          display: 'flex', alignItems: 'center',
          padding: '10px 14px', boxSizing: 'border-box',
          gap: '10px',
        }}>
          <div style={{
            width: '26px', height: '26px', borderRadius: '5px',
            background: C.blue, display: 'flex', alignItems: 'center',
            justifyContent: 'center', color: '#fff', flexShrink: 0,
          }}>
            <i className="ti ti-shield-lock" aria-hidden="true" style={{ fontSize: '13px', fontStyle: 'normal' }} />
          </div>
          <span style={{ fontSize: '13px', fontWeight: '600', color: C.textPri, flex: 1 }}>
            AutoSecOops
          </span>
          <button
            onClick={() => setMobileOpen(o => !o)}
            aria-label="Toggle navigation"
            style={{
              background: 'none', border: 'none',
              color: C.textSec, cursor: 'pointer',
              padding: '4px', display: 'flex', alignItems: 'center',
            }}
          >
            <i
              className={`ti ${mobileOpen ? 'ti-x' : 'ti-menu-2'}`}
              aria-hidden="true"
              style={{ fontSize: '20px', fontStyle: 'normal' }}
            />
          </button>
        </div>

        {/* Drawer overlay */}
        {mobileOpen && (
          <div
            style={{
              position: 'fixed', inset: 0,
              background: 'rgba(0,0,0,.55)',
              backdropFilter: 'blur(3px)',
              zIndex: 100,
            }}
            onClick={() => setMobileOpen(false)}
          >
            <div
              style={{
                position: 'absolute', top: 0, left: 0, bottom: 0,
                width: '250px', background: C.bg,
                borderRight: `1px solid ${C.border}`,
                boxShadow: '6px 0 20px rgba(0,0,0,.4)',
              }}
              onClick={e => e.stopPropagation()}
            >
              <SidebarContent
                currentPath={currentPath}
                navigate={navigate}
                onNavClick={() => setMobileOpen(false)}
                isCollapsed={false}
              />
            </div>
          </div>
        )}
      </>
    );
  }

  // ── Desktop sidebar ──────────────────────────────────────────────────────
  return (
    <div style={{
      width: isCollapsed ? '52px' : '236px',
      minWidth: isCollapsed ? '52px' : '236px',
      height: '100vh',
      background: C.bg,
      borderRight: `1px solid ${C.border}`,
      display: 'flex',
      flexDirection: 'column',
      position: 'sticky',
      top: 0,
      transition: 'width .22s ease, min-width .22s ease',
      overflow: 'hidden',
      boxSizing: 'border-box',
      flexShrink: 0,
    }}>
      <SidebarContent
        currentPath={currentPath}
        navigate={navigate}
        isCollapsed={isCollapsed}
      />

      {/* Collapse toggle button */}
      <button
        onClick={() => setIsCollapsed(c => !c)}
        title={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        style={{
          position: 'absolute',
          bottom: '52px',
          right: isCollapsed ? '50%' : '8px',
          transform: isCollapsed ? 'translateX(50%)' : 'none',
          width: '20px', height: '20px', borderRadius: '50%',
          background: C.bgCard,
          border: `1px solid ${C.border}`,
          color: C.textDim, cursor: 'pointer',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          transition: 'all .2s',
          zIndex: 5, outline: 'none',
          padding: 0,
        }}
      >
        <i
          className={`ti ${isCollapsed ? 'ti-chevron-right' : 'ti-chevron-left'}`}
          aria-hidden="true"
          style={{ fontSize: '11px', fontStyle: 'normal' }}
        />
      </button>
    </div>
  );
};

// ─── Router-aware wrappers ───────────────────────────────────────────────────
const SidebarWithRouter = () => {
  const navigate = useNavigate();
  const location = useLocation();
  return <SidebarForm currentPath={location.pathname} navigate={navigate} />;
};

const SidebarFallback = () => {
  const nav = path => { window.location.hash = path; };
  return (
    <SidebarForm
      currentPath={window.location.hash.replace('#', '') || '/dashboard'}
      navigate={nav}
    />
  );
};

const Sidebar = () => {
  const inRouter = useInRouterContext();
  return inRouter ? <SidebarWithRouter /> : <SidebarFallback />;
};

export default Sidebar;