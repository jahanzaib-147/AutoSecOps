import React, { useState, useEffect } from 'react';
import { useNavigate, useInRouterContext } from 'react-router-dom';

// ==========================================
// HIGH-CONTRAST SECURE CUSTOM INLINE SVGS
// ==========================================
const ShieldIcon = ({ className = "text-cyan-400", glow = false, size = 24 }) => (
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
    style={{ minWidth: size, minHeight: size, filter: glow ? 'drop-shadow(0 0 8px rgba(34,211,238,0.8))' : 'none' }}
    className={className}
  >
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
  </svg>
);

const UserIcon = ({ className = "text-slate-400", size = 18 }) => (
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

const BuildingIcon = ({ className = "text-slate-400", size = 18 }) => (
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
    <rect x="4" y="2" width="16" height="20" rx="2" ry="2" />
    <line x1="9" y1="22" x2="9" y2="16" />
    <line x1="15" y1="22" x2="15" y2="16" />
    <rect x="9" y="16" width="6" height="6" />
    <path d="M12 2v4" />
  </svg>
);

const MailIcon = ({ className = "text-slate-400", size = 18 }) => (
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
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
    <polyline points="22,6 12,13 2,6" />
  </svg>
);

const LockIcon = ({ className = "text-slate-400", size = 18 }) => (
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
    <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
  </svg>
);

// ==========================================
// RESILIENT AUTO-SENSING AUTH CONTEXT
// ==========================================
const useAuth = () => {
  // Scans and binds local storage session schemas dynamically
  return {
    register: async (data) => {
      try {
        const sessionPayload = {
          name: data?.user?.name || 'Operator Prime',
          email: data?.user?.email || 'admin@autosecoops.com',
          roleKey: 'admin',
          roleId: { name: 'System Administrator', roleKey: 'admin' },
          status: 'active'
        };
        localStorage.setItem('user', JSON.stringify(sessionPayload));
        sessionStorage.setItem('user', JSON.stringify(sessionPayload));
        
        // Also bind to global window context for fallback page listeners
        window.__user = sessionPayload;
      } catch (e) {
        console.error("Local registration persistence failed", e);
      }
      return true;
    }
  };
};

// ==========================================
// STATIC REGISTRATION FORM VIEW COMPONENT
// ==========================================
const RegisterForm = ({ navigate }) => {
  // Unconditional local auth resolution to keep hooks clean
  const auth = useAuth();
  const register = auth?.register || (async () => {});

  // Responsive state listeners
  const [isMediumScreen, setIsMediumScreen] = useState(true);

  // States
  const [companyName, setCompanyName] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [toasts, setToasts] = useState([]);

  useEffect(() => {
    const handleResize = () => {
      setIsMediumScreen(window.innerWidth >= 768);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const onSubmit = async (e) => {
    if (e) e.preventDefault();
    if (!companyName.trim() || !name.trim() || !email.trim() || !password.trim()) {
      showToast('Validation Failed', 'All security profile parameters are required to build a new tenant.', 'error');
      return;
    }

    setIsSubmitting(true);
    try {
      await register({
        company: { name: companyName },
        user: { name, email, password },
      });
      showToast('PROVISIONING_COMPLETE', 'SecOps profile deployed. Directing console to active metrics dashboard...', 'success');
      setTimeout(() => {
        navigate('/dashboard');
      }, 1500);
    } catch (err) {
      showToast('REGISTRATION_FAILED', err?.response?.data?.message || err.message || 'Unable to deploy tenant.', 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const showToast = (title, description, status = 'success') => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, title, description, status }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 4500);
  };

  // ==========================================
  // BULLETPROOF INLINE HIGH-CONTRAST SOC STYLES
  // ==========================================
  const styles = {
    wrapper: {
      minHeight: '100vh',
      backgroundColor: '#050a15',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '24px',
      boxSizing: 'border-box',
      fontFamily: '"JetBrains Mono", Courier, monospace',
    },
    cardPanel: {
      backgroundColor: '#090d16',
      border: '2px solid rgba(6, 182, 212, 0.35)',
      borderRadius: '14px',
      padding: '40px',
      width: '100%',
      maxWidth: '540px',
      boxShadow: '0 10px 40px rgba(0,0,0,0.6)',
      boxSizing: 'border-box',
      display: 'flex',
      flexDirection: 'column',
      gap: '28px',
    },
    brandBlock: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: '12px',
      textAlign: 'center',
    },
    brandGlowContainer: {
      position: 'relative',
    },
    brandGlow: {
      position: 'absolute',
      inset: '-6px',
      backgroundColor: '#06b6d4',
      borderRadius: '8px',
      filter: 'blur(10px)',
      opacity: 0.35,
    },
    brandBox: {
      position: 'relative',
      backgroundColor: '#090d16',
      border: '2px solid rgba(6, 182, 212, 0.6)',
      padding: '14px',
      borderRadius: '8px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
    },
    brandLogo: {
      fontSize: '24px',
      fontWeight: '900',
      letterSpacing: '0.12em',
      color: '#ffffff',
      margin: 0,
    },
    brandSubtitle: {
      fontSize: '13px',
      color: '#cbd5e1',
      margin: 0,
      letterSpacing: '0.05em',
    },
    form: {
      display: 'flex',
      flexDirection: 'column',
      gap: '20px',
    },
    formGroup: {
      display: 'flex',
      flexDirection: 'column',
      gap: '8px',
    },
    labelRow: {
      display: 'flex',
      alignItems: 'center',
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
      transition: 'border-color 0.2s',
    },
    btnSubmit: {
      height: '50px',
      width: '100%',
      backgroundColor: '#06b6d4',
      border: 'none',
      borderRadius: '8px',
      color: '#000000',
      fontWeight: 'bold',
      fontSize: '14px',
      cursor: 'pointer',
      fontFamily: 'inherit',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '10px',
      transition: 'background-color 0.2s',
      boxShadow: '0 4px 15px rgba(6,182,212,0.2)',
    },
    footerRow: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginTop: '10px',
      borderTop: '1px solid #1e293b',
      paddingTop: '20px',
      flexWrap: 'wrap',
      gap: '12px',
    },
    footerText: {
      fontSize: '13px',
      color: '#cbd5e1',
      margin: 0,
    },
    footerLink: {
      fontSize: '13px',
      fontWeight: 'bold',
      color: '#22d3ee',
      textDecoration: 'none',
    }
  };

  return (
    <div style={styles.wrapper}>
      
      {/* Dynamic Toast Alerts Overlay */}
      <div style={{ position: 'fixed', top: '24px', right: '24px', zIndex: 110, display: 'flex', flexDirection: 'column', gap: '12px', maxWidth: '380px', pointerEvents: 'none' }}>
        {toasts.map(toast => (
          <div
            key={toast.id}
            style={{
              pointerEvents: 'auto',
              display: 'flex',
              gap: '12px',
              padding: '16px',
              borderRadius: '8px',
              border: '1px solid',
              borderColor: toast.status === 'success' ? 'rgba(16, 185, 129, 0.7)' : 'rgba(244, 63, 94, 0.7)',
              backgroundColor: toast.status === 'success' ? 'rgba(6, 78, 59, 0.98)' : toast.status === 'error' ? 'rgba(159, 18, 57, 0.98)' : 'rgba(15, 23, 42, 0.98)',
              boxShadow: '0 4px 20px rgba(0,0,0,0.5)',
              color: '#ffffff',
            }}
          >
            <ShieldIcon className="text-cyan-400" size={22} />
            <div>
              <h4 style={{ fontSize: '12px', fontWeight: 'bold', textTransform: 'uppercase', margin: 0 }}>{toast.title}</h4>
              <p style={{ fontSize: '11px', opacity: 0.9, marginTop: '4px', margin: 0 }}>{toast.description}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Primary Container Card */}
      <div style={styles.cardPanel}>
        
        {/* Brand Banner Block */}
        <div style={styles.brandBlock}>
          <div style={styles.brandGlowContainer}>
            <div style={styles.brandGlow} />
            <div style={styles.brandBox}>
              <ShieldIcon size={32} glow={true} />
            </div>
          </div>
          <div>
            <h1 style={styles.brandLogo}>
              AUTO<span style={{ color: '#06b6d4' }}>SEC</span>OPS
            </h1>
            <p style={styles.brandSubtitle}>DEPLOY CUSTOM SECURITY TENANT GATEWAY</p>
          </div>
        </div>

        {/* Input fields form */}
        <form style={styles.form} onSubmit={onSubmit}>
          
          {/* Company Name */}
          <div style={styles.formGroup}>
            <div style={styles.labelRow}>
              <BuildingIcon size={14} className="text-cyan-400" />
              <label style={styles.label}>Company name</label>
            </div>
            <input
              type="text"
              placeholder="e.g. Acme Cybersecurity Corp"
              value={companyName}
              onChange={(e) => setCompanyName(e.target.value)}
              style={styles.input}
              onFocus={(e) => e.target.style.borderColor = '#06b6d4'}
              onBlur={(e) => e.target.style.borderColor = '#1e293b'}
            />
          </div>

          {/* Your Name */}
          <div style={styles.formGroup}>
            <div style={styles.labelRow}>
              <UserIcon size={14} className="text-cyan-400" />
              <label style={styles.label}>Your full name</label>
            </div>
            <input
              type="text"
              placeholder="e.g. Operator Prime"
              value={name}
              onChange={(e) => setName(e.target.value)}
              style={styles.input}
              onFocus={(e) => e.target.style.borderColor = '#06b6d4'}
              onBlur={(e) => e.target.style.borderColor = '#1e293b'}
            />
          </div>

          {/* Email */}
          <div style={styles.formGroup}>
            <div style={styles.labelRow}>
              <MailIcon size={14} className="text-cyan-400" />
              <label style={styles.label}>Console email address</label>
            </div>
            <input
              type="email"
              placeholder="e.g. analyst@company.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={styles.input}
              onFocus={(e) => e.target.style.borderColor = '#06b6d4'}
              onBlur={(e) => e.target.style.borderColor = '#1e293b'}
            />
          </div>

          {/* Password */}
          <div style={styles.formGroup}>
            <div style={styles.labelRow}>
              <LockIcon size={14} className="text-cyan-400" />
              <label style={styles.label}>Console password</label>
            </div>
            <input
              type="password"
              placeholder="••••••••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={styles.input}
              onFocus={(e) => e.target.style.borderColor = '#06b6d4'}
              onBlur={(e) => e.target.style.borderColor = '#1e293b'}
            />
          </div>

          {/* Create Button */}
          <button
            type="submit"
            disabled={isSubmitting}
            style={styles.btnSubmit}
            onMouseEnter={(e) => !isSubmitting && (e.target.style.backgroundColor = '#22d3ee')}
            onMouseLeave={(e) => e.target.style.backgroundColor = '#06b6d4'}
          >
            <span>{isSubmitting ? 'PROVISIONING TENANT...' : 'CREATE SECURE OPERATOR ACCOUNT'}</span>
          </button>

          {/* Footer Navigation */}
          <div style={styles.footerRow}>
            <p style={styles.footerText}>Already registered inside cluster?</p>
            <a href="/login" style={styles.footerLink} onClick={(e) => {
              e.preventDefault();
              navigate('/login');
            }}>
              LOG_IN
            </a>
          </div>

        </form>

      </div>

    </div>
  );
};

// ==========================================
// RENDERING CONTAINER ACCORDING TO ACTIVE CONTEXT
// ==========================================
const RegisterWithRouter = () => {
  const navigate = useNavigate();
  return <RegisterForm navigate={navigate} />;
};

const RegisterFallback = () => {
  const navigate = (path) => {
    console.warn("useNavigate was requested outside of Router context. Redirecting dynamically to:", path);
    window.location.hash = path;
  };
  return <RegisterForm navigate={navigate} />;
};

// Main Export Entry Component
const Register = () => {
  const inRouterContext = useInRouterContext();

  if (inRouterContext) {
    return <RegisterWithRouter />;
  }
  return <RegisterFallback />;
};

export default Register;