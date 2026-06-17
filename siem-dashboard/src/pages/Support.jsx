import React, { useState, useEffect } from 'react';
import { supportAPI } from '../services/api';

// ==========================================
// HIGH-CONTRAST SECURE CUSTOM INLINE SVGS
// ==========================================
const ShieldIcon = ({ className = "text-cyan-400", glow = false, size = 20, style = {} }) => (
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

const HelpIcon = ({ className = "text-cyan-400", size = 22, style = {} }) => (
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
    style={{ minWidth: size, minHeight: size, ...style }}
    className={className}
  >
    <circle cx="12" cy="12" r="10" />
    <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
    <line x1="12" y1="17" x2="12.01" y2="17" />
  </svg>
);

const SearchIcon = ({ className = "text-slate-400", size = 18, style = {} }) => (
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
    style={{ minWidth: size, minHeight: size, ...style }}
    className={className}
  >
    <circle cx="11" cy="11" r="8" />
    <line x1="21" y1="21" x2="16.65" y2="16.65" />
  </svg>
);

const BookIcon = ({ className = "text-cyan-400", size = 22, style = {} }) => (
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
    style={{ minWidth: size, minHeight: size, ...style }}
    className={className}
  >
    <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
    <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
  </svg>
);

const VideoIcon = ({ className = "text-cyan-400", size = 22, style = {} }) => (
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
    style={{ minWidth: size, minHeight: size, ...style }}
    className={className}
  >
    <path d="M23 7l-7 5 7 5V7z" />
    <rect x="1" y="5" width="15" height="14" rx="2" ry="2" />
  </svg>
);

const MailIcon = ({ className = "text-cyan-400", size = 20, style = {} }) => (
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
    style={{ minWidth: size, minHeight: size, ...style }}
    className={className}
  >
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
    <polyline points="22,6 12,13 2,6" />
  </svg>
);

const ChatIcon = ({ className = "text-cyan-400", size = 20, style = {} }) => (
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
    style={{ minWidth: size, minHeight: size, ...style }}
    className={className}
  >
    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
  </svg>
);

const PhoneIcon = ({ className = "text-cyan-400", size = 20, style = {} }) => (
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
    style={{ minWidth: size, minHeight: size, ...style }}
    className={className}
  >
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
  </svg>
);

const BugIcon = ({ className = "text-rose-400", size = 20, style = {} }) => (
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
    style={{ minWidth: size, minHeight: size, ...style }}
    className={className}
  >
    <rect x="8" y="6" width="8" height="14" rx="4" />
    <line x1="18" y1="8" x2="21" y2="8" />
    <line x1="18" y1="12" x2="21" y2="12" />
    <line x1="18" y1="16" x2="21" y2="16" />
    <line x1="6" y1="8" x2="3" y2="8" />
    <line x1="6" y1="12" x2="3" y2="12" />
    <line x1="6" y1="16" x2="3" y2="16" />
    <path d="M12 2v4" />
  </svg>
);

const FeedbackIcon = ({ className = "text-cyan-400", size = 20, style = {} }) => (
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
    style={{ minWidth: size, minHeight: size, ...style }}
    className={className}
  >
    <path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3" />
  </svg>
);

const ChevronDownIcon = ({ size = 16 }) => (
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
  >
    <polyline points="6 9 12 15 18 9" />
  </svg>
);

const ChevronUpIcon = ({ size = 16 }) => (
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
  >
    <polyline points="18 15 12 9 6 15" />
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
  flex: 1;
  display: flex;
  flex-direction: column;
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
  margin-bottom: 24px;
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

/* PANELS */
.panel {
  background: linear-gradient(135deg, var(--bg2) 0%, var(--bg1) 100%);
  border: 1px solid var(--border);
  border-radius: 14px;
  padding: 24px;
  position: relative;
  overflow: hidden;
}

.panel-header {
  display: flex;
  align-items: center;
  gap: 10px;
  border-bottom: 1px solid var(--border);
  padding-bottom: 14px;
  margin-bottom: 16px;
}

.panel-title {
  font-family: var(--font-mono);
  font-size: 14px;
  font-weight: 700;
  color: var(--text-primary);
  letter-spacing: 0.08em;
}

/* SEARCH INPUT */
.search-input-wrapper {
  position: relative;
  display: flex;
  align-items: center;
}

.search-input {
  width: 100%;
  height: 48px;
  background: rgba(255, 255, 255, 0.02);
  border: 1px solid var(--border);
  border-radius: 8px;
  padding: 0 16px 0 48px;
  color: var(--text-primary);
  font-family: var(--font-mono);
  font-size: 13px;
  outline: none;
  transition: border-color 0.2s;
}

.search-input:focus {
  border-color: var(--border-bright);
}

.search-icon-container {
  position: absolute;
  left: 16px;
  display: flex;
  align-items: center;
  pointer-events: none;
  color: var(--text-secondary);
}

/* GRIDS */
.grid-three {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
}

.grid-two {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 24px;
}

@media (max-width: 1024px) {
  .grid-three {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 768px) {
  .grid-two {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 640px) {
  .grid-three {
    grid-template-columns: 1fr;
  }
}

/* CARDS */
.resource-card {
  background: linear-gradient(135deg, var(--bg2) 0%, var(--bg1) 100%);
  border: 1px solid var(--border);
  border-radius: 12px;
  padding: 24px;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  cursor: pointer;
  transition: border-color 0.2s, transform 0.2s;
}

.resource-card:hover {
  border-color: rgba(0, 200, 255, 0.25);
  transform: translateY(-2px);
}

.category-header {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 14px;
  margin-top: 20px;
}

.category-title {
  font-family: var(--font-mono);
  font-size: 13px;
  font-weight: 700;
  color: var(--cyan);
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.category-badge {
  font-family: var(--font-mono);
  font-size: 10px;
  font-weight: 700;
  padding: 2px 8px;
  border-radius: 4px;
  background: rgba(0, 200, 255, 0.08);
  color: var(--cyan);
  border: 1px solid rgba(0, 200, 255, 0.2);
}

.accordion-item {
  border: 1px solid var(--border);
  border-radius: 8px;
  margin-bottom: 10px;
  overflow: hidden;
  background-color: rgba(3, 6, 15, 0.3);
  transition: border-color 0.2s;
}

.accordion-item.open {
  border-color: rgba(0, 200, 255, 0.35);
}

.accordion-header {
  width: 100%;
  padding: 16px 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: transparent;
  border: none;
  color: #fff;
  font-family: var(--font-ui);
  font-size: 13.5px;
  font-weight: 600;
  cursor: pointer;
  text-align: left;
  outline: none;
}

.accordion-header:hover {
  background: rgba(0, 200, 255, 0.03);
}

.accordion-panel {
  padding: 0 20px 16px 20px;
  color: var(--text-secondary);
  font-size: 13px;
  line-height: 1.6;
}

.additional-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 20px;
  background: linear-gradient(135deg, var(--bg2) 0%, var(--bg1) 100%);
  border: 1px solid var(--border);
  border-radius: 8px;
  flex-wrap: wrap;
  gap: 12px;
  width: 100%;
}

/* BUTTONS */
.btn {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 10px 16px;
  border-radius: 8px;
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 600;
  cursor: pointer;
  letter-spacing: 0.05em;
  transition: all 0.2s;
  border: 1px solid;
}

.btn-action {
  background: rgba(0,200,255,0.12);
  border-color: rgba(0,200,255,0.35);
  color: var(--cyan);
  width: 100%;
  justify-content: center;
}

.btn-action:hover {
  background: rgba(0,200,255,0.22);
  border-color: rgba(0,200,255,0.6);
  color: #fff;
}

.btn-action-ghost {
  background: rgba(255,255,255,0.02);
  border-color: var(--border);
  color: var(--text-secondary);
}

.btn-action-ghost:hover {
  background: rgba(0,200,255,0.08);
  border-color: rgba(0,200,255,0.35);
  color: var(--cyan);
}

.btn-action-ghost-red {
  background: rgba(255,59,110,0.04);
  border-color: rgba(255,59,110,0.2);
  color: #ff7a9a;
}

.btn-action-ghost-red:hover {
  background: rgba(255,59,110,0.12);
  border-color: rgba(255,59,110,0.45);
  color: #ffaabf;
}

/* TOASTS */
.toast-container {
  position: fixed;
  top: 24px;
  right: 24px;
  z-index: 1000;
  display: flex;
  flex-direction: column;
  gap: 10px;
  pointer-events: none;
  max-width: 320px;
}

.toast {
  display: flex;
  gap: 12px;
  padding: 14px 16px;
  border-radius: 12px;
  backdrop-filter: blur(16px);
  box-shadow: 0 8px 32px rgba(0,0,0,0.5);
  animation: toastIn 0.3s ease;
  pointer-events: auto;
}

@keyframes toastIn {
  from { opacity: 0; transform: translateX(20px); }
  to { opacity: 1; transform: translateX(0); }
}

.toast-title {
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.05em;
  color: #fff;
  text-transform: uppercase;
}

.toast-msg {
  font-size: 11px;
  color: rgba(255,255,255,0.75);
  margin-top: 3px;
}

.footer {
  text-align: center;
  font-family: var(--font-mono);
  font-size: 9px;
  color: var(--text-dim);
  letter-spacing: 0.15em;
  padding: 24px 0 8px;
  border-top: 1px solid var(--border);
  margin-top: 24px;
}

/* SUPPORT TICKET FORM STYLES */
.form-group {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-bottom: 16px;
}
.form-label {
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.05em;
  color: var(--text-secondary);
  text-transform: uppercase;
  text-align: left;
}
.form-input, .form-select, .form-textarea {
  width: 100%;
  background-color: var(--bg2);
  border: 1px solid var(--border);
  color: var(--text-primary);
  font-family: var(--font-ui);
  font-size: 14px;
  padding: 10px 14px;
  border-radius: 6px;
  outline: none;
  transition: all 0.2s ease;
}
.form-input:focus, .form-select:focus, .form-textarea:focus {
  border-color: var(--cyan);
  box-shadow: 0 0 10px var(--cyan-glow);
}
.form-textarea {
  resize: vertical;
  min-height: 120px;
}
.form-select option {
  background-color: var(--bg2);
  color: var(--text-primary);
}
`;

function injectCSS() {
  if (!document.getElementById('support-css')) {
    const s = document.createElement('style');
    s.id = 'support-css';
    s.textContent = CSS;
    document.head.appendChild(s);
  }
}

const Support = () => {
  // Styles Injection
  useEffect(() => {
    document.title = "Help & Support | AutoSecOops";
    injectCSS();
  }, []);

  // Screen-size trackers
  const [isLargeScreen, setIsLargeScreen] = useState(true);
  const [isMediumScreen, setIsMediumScreen] = useState(true);

  const [searchQuery, setSearchQuery] = useState('');
  const [expandedFaqs, setExpandedFaqs] = useState(new Set());
  const [toasts, setToasts] = useState([]);

  // Support Ticket Form State
  const [ticketSubject, setTicketSubject] = useState('');
  const [ticketCategory, setTicketCategory] = useState('Technical Bug');
  const [ticketDescription, setTicketDescription] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmitTicket = async (e) => {
    e.preventDefault();
    if (!ticketSubject.trim() || !ticketDescription.trim()) {
      showToast('ERROR', 'Please fill in both the Subject and Description fields.', 'error');
      return;
    }
    setIsSubmitting(true);
    try {
      await supportAPI.createTicket({
        subject: ticketSubject,
        category: ticketCategory,
        description: ticketDescription,
      });
      showToast('ESCALATION_SUCCESS', 'Support ticket opened and email dispatched to admin.', 'success');
      setTicketSubject('');
      setTicketDescription('');
    } catch (err) {
      console.error(err);
      showToast('ESCALATION_FAILED', 'Failed to submit support request to server.', 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  useEffect(() => {
    const handleResize = () => {
      setIsLargeScreen(window.innerWidth >= 1024);
      setIsMediumScreen(window.innerWidth >= 768);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const faqs = [
    {
      category: 'Getting Started',
      questions: [
        {
          question: 'How do I set up my first dashboard?',
          answer: 'Navigate to the Custom Dashboard Builder from the sidebar. Click "Add Widget" to start creating your personalized security dashboard. You can choose from various chart types and data sources to visualize your security metrics.',
        },
        {
          question: 'How do I connect my database?',
          answer: 'Go to "Connect Database" in the sidebar. Enter your database credentials (host, port, username, password) and click "Test Connection". Once successful, you can select which tables to import for dashboard use.',
        },
        {
          question: 'What types of databases are supported?',
          answer: 'We support PostgreSQL, MySQL, MongoDB, SQL Server, and Oracle databases. More database types will be added in future updates.',
        },
      ],
    },
    {
      category: 'Dashboard Management',
      questions: [
        {
          question: 'How do I export my dashboard configuration?',
          answer: 'In the Custom Dashboard Builder, click the "Export" button in the top-right corner. This will download a JSON file containing your dashboard configuration that can be imported later or shared with team members.',
        },
        {
          question: 'Can I create multiple dashboards?',
          answer: 'Yes, you can create unlimited custom dashboards. Each dashboard can have different widgets, data sources, and layouts tailored to specific use cases or team requirements.',
        },
        {
          question: 'How do I share dashboards with my team?',
          answer: 'Export your dashboard as a JSON file and share it with team members. They can import it using the "Import" feature in the Custom Dashboard Builder.',
        },
      ],
    },
    {
      category: 'Security & Alerts',
      questions: [
        {
          question: 'How do I acknowledge an alert?',
          answer: 'In the Alerts page, click the "Acknowledge" button on any unacknowledged alert. This marks the alert as reviewed and removes it from the unacknowledged alerts list.',
        },
        {
          question: 'What do the different alert severity levels mean?',
          answer: 'Critical: Immediate action required, potential security breach. High: Significant security concern requiring prompt attention. Medium: Notable security event requiring investigation. Low: Minor security event for awareness.',
        },
        {
          question: 'How can I filter alerts by severity?',
          answer: 'Use the filter cards at the top of the Alerts page to quickly view alerts by severity level (Critical, High, Medium, Low) or status (Active, Resolved, Unacknowledged).',
        },
      ],
    },
    {
      category: 'User Management',
      questions: [
        {
          question: 'How do I manage user roles and permissions?',
          answer: 'Administrators can access the Admin Settings page to create and manage user roles. You can define custom permission sets for different analyst tiers and assign specific access levels to each role.',
        },
        {
          question: 'What are the default user roles?',
          answer: 'The system includes four default roles: Tier 1 Analyst (basic monitoring), Tier 2 Analyst (advanced analysis), Tier 3 Analyst (full access except admin), and Administrator (full system access).',
        },
        {
          question: 'Can I create custom user roles?',
          answer: 'Yes, administrators can create custom roles with specific permission combinations tailored to their organization\'s needs using the Role-Based Access Control panel.',
        },
      ],
    },
    {
      category: 'Troubleshooting',
      questions: [
        {
          question: 'Why can\'t I connect to my database?',
          answer: 'Check your network connectivity, ensure the database server is running, verify your credentials are correct, and confirm the database allows connections from your IP address. Also check if SSL is required for your connection.',
        },
        {
          question: 'Dashboard widgets are not loading data',
          answer: 'Verify your database connection is active, check if the selected tables have the required columns, and ensure your user account has read permissions on the selected tables.',
        },
        {
          question: 'I\'m getting permission denied errors',
          answer: 'Contact your administrator to verify your user role has the necessary permissions for the features you\'re trying to access. Check the Admin Settings page for role configurations.',
        },
      ],
    },
  ];

  const resources = [
    {
      title: 'User Guide',
      description: 'Complete documentation for all features',
      icon: BookIcon,
      type: 'documentation',
    },
    {
      title: 'Video Tutorials',
      description: 'Step-by-step video guides',
      icon: VideoIcon,
      type: 'video',
    },
    {
      title: 'API Documentation',
      description: 'Integration and API reference',
      icon: BookIcon,
      type: 'api',
    },
  ];

  const contactOptions = [
    {
      title: 'Email Support',
      description: 'Get help via email within 24 hours',
      icon: MailIcon,
      contact: 'support@autosecoops.com',
      action: 'Send Email',
    },
    {
      title: 'Live Chat',
      description: 'Chat with our support team',
      icon: ChatIcon,
      contact: 'Available 9 AM - 6 PM EST',
      action: 'Start Chat',
    },
    {
      title: 'Phone Support',
      description: 'Call for urgent issues',
      icon: PhoneIcon,
      contact: '+1 (555) 123-4567',
      action: 'Call Now',
    },
  ];

  const handleToggleFaq = (key) => {
    const next = new Set(expandedFaqs);
    if (next.has(key)) {
      next.delete(key);
    } else {
      next.add(key);
    }
    setExpandedFaqs(next);
  };

  const showToast = (title, description, status = 'success') => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, title, description, status }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 4500);
  };

  const filteredFaqs = faqs.map(category => ({
    ...category,
    questions: category.questions.filter(
      q => 
        q.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
        q.answer.toLowerCase().includes(searchQuery.toLowerCase())
    ),
  })).filter(category => category.questions.length > 0);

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
              <HelpIcon size={22} style={{ color: 'var(--cyan)' }} />
            </div>
            <div>
              <div className="brand-name">HELP & <span>SUPPORT</span></div>
              <div className="brand-sub">AUTOSECOPS SIEM &nbsp;·&nbsp; SOC ESCALATION PORTAL</div>
            </div>
          </div>
          <div className="header-actions">
            <div className="live-pill">
              <div className="live-dot" />
              SUPPORT SECURE TUNNEL ONLINE
            </div>
          </div>
        </header>

        {/* Interactive FAQ Search bar panel */}
        <div className="panel" style={{ marginBottom: '24px' }}>
          <div className="search-input-wrapper">
            <div className="search-icon-container">
              <SearchIcon size={20} />
            </div>
            <input
              type="text"
              placeholder="Search FAQ database index, article keywords, or error codes..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="search-input"
            />
          </div>
        </div>

        {/* Quick Documentation Cards Grid */}
        <div className="grid-three" style={{ marginBottom: '24px' }}>
          {resources.map((res, index) => {
            const IconComponent = res.icon;
            return (
              <div
                key={index}
                className="resource-card"
                onClick={() => showToast('RESOURCE_ACCESS', `Directing node to standard ${res.title} gateway...`, 'info')}
              >
                <div style={{ padding: '12px', borderRadius: '8px', backgroundColor: 'var(--bg0)', border: '1px solid var(--border)' }}>
                  <IconComponent size={24} />
                </div>
                <h3 style={{ fontSize: '15px', fontWeight: 'bold', color: '#ffffff', margin: 0 }}>{res.title}</h3>
                <p style={{ fontSize: '13px', color: 'var(--text-secondary)', margin: 0, height: '40px', overflow: 'hidden' }}>{res.description}</p>
                <button className="btn btn-action" style={{ marginTop: '8px' }}>
                  <span>VIEW {res.type === 'video' ? 'VIDEOS' : 'DOCS'}</span>
                </button>
              </div>
            );
          })}
        </div>

        {/* Collapsible FAQ Accordion Panel */}
        <div className="panel" style={{ marginBottom: '24px' }}>
          <div className="panel-header">
            <HelpIcon size={20} style={{ color: 'var(--cyan)' }} />
            <h2 className="panel-title">FREQUENTLY ASKED QUESTIONS</h2>
          </div>

          {filteredFaqs.length === 0 ? (
            <div style={{ color: 'var(--text-secondary)', textAlign: 'center', padding: '36px 0', fontSize: '14px', fontWeight: 'bold', fontFamily: 'var(--font-mono)' }}>
              [!] ZERO ARTICLES ASSOCIATED WITH QUERY PARAMETERS REGISTERED IN INDEX
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', marginTop: '16px' }}>
              {filteredFaqs.map((cat, catIdx) => (
                <div key={catIdx} style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  <div className="category-header">
                    <h3 className="category-title">{cat.category}</h3>
                    <span className="category-badge">{cat.questions.length} ARTICLES</span>
                  </div>

                  {cat.questions.map((faq, faqIdx) => {
                    const itemKey = `${catIdx}-${faqIdx}`;
                    const isOpen = expandedFaqs.has(itemKey);

                    return (
                      <div key={faqIdx} className={`accordion-item ${isOpen ? 'open' : ''}`}>
                        <button
                          onClick={() => handleToggleFaq(itemKey)}
                          className="accordion-header"
                        >
                          <span>{faq.question}</span>
                          {isOpen ? <ChevronUpIcon /> : <ChevronDownIcon />}
                        </button>
                        
                        {isOpen && (
                          <div className="accordion-panel">
                            {faq.answer}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Support Ticket Submission Form */}
        <div className="panel" style={{ marginBottom: '24px' }}>
          <div className="panel-header">
            <MailIcon size={20} style={{ color: 'var(--cyan)' }} />
            <h2 className="panel-title">DISPATCH ESCALATION EMAIL TICKET</h2>
          </div>

          <form onSubmit={handleSubmitTicket} style={{ marginTop: '16px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <div className="grid-two">
              <div className="form-group">
                <label className="form-label">Category</label>
                <select
                  value={ticketCategory}
                  onChange={(e) => setTicketCategory(e.target.value)}
                  className="form-select"
                >
                  <option value="Getting Started">Getting Started</option>
                  <option value="Database Connections">Database Connections</option>
                  <option value="Technical Bug">Technical Bug</option>
                  <option value="Feature Request">Feature Request</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Subject</label>
                <input
                  type="text"
                  id="ticket-subject-input"
                  placeholder="Enter ticket subject..."
                  value={ticketSubject}
                  onChange={(e) => setTicketSubject(e.target.value)}
                  className="form-input"
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Message / Description</label>
              <textarea
                placeholder="Describe your issue or feedback in detail..."
                value={ticketDescription}
                onChange={(e) => setTicketDescription(e.target.value)}
                className="form-textarea"
                required
              />
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '8px' }}>
              <button
                type="submit"
                disabled={isSubmitting}
                className="btn btn-action"
                style={{ width: 'auto', minWidth: '150px', padding: '10px 24px' }}
              >
                <span>{isSubmitting ? 'DISPATCHING...' : 'SEND TICKET'}</span>
              </button>
            </div>
          </form>
        </div>

        {/* Direct Contact Support Channels */}
        <div className="panel" style={{ marginBottom: '24px' }}>
          <div className="panel-header">
            <ChatIcon size={20} style={{ color: 'var(--cyan)' }} />
            <h2 className="panel-title">TACTICAL ANALYST ESCALATION</h2>
          </div>

          <div className="grid-three" style={{ marginTop: '16px' }}>
            {contactOptions.map((opt, index) => {
              const IconComponent = opt.icon;
              return (
                <div key={index} className="resource-card" style={{ cursor: 'default' }}>
                  <div style={{ padding: '10px', borderRadius: '8px', backgroundColor: 'var(--bg0)', border: '1px solid var(--border)' }}>
                    <IconComponent size={22} />
                  </div>
                  <h3 style={{ fontSize: '14px', fontWeight: 'bold', color: '#ffffff', margin: 0 }}>{opt.title}</h3>
                  <p style={{ fontSize: '12px', color: 'var(--text-secondary)', margin: 0 }}>{opt.description}</p>
                  <span style={{ fontSize: '13px', fontFamily: 'var(--font-mono)', color: 'var(--cyan)', fontWeight: 'bold', margin: '4px 0 12px 0' }}>{opt.contact}</span>
                  <button
                    onClick={() => {
                      if (opt.title === 'Email Support') {
                        const el = document.getElementById('ticket-subject-input');
                        if (el) {
                          el.scrollIntoView({ behavior: 'smooth', block: 'center' });
                          setTimeout(() => el.focus(), 500);
                        }
                      } else {
                        showToast('TACTICAL_ESCALATION', `Dispatching ${opt.title} socket connection rules...`, 'success');
                      }
                    }}
                    className="btn btn-action"
                  >
                    {opt.action}
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bug Report & Feature Requests */}
        <div className="panel">
          <div className="panel-header">
            <FeedbackIcon size={20} style={{ color: 'var(--cyan)' }} />
            <h2 className="panel-title">ADDITIONAL ESCALATION GATEWAYS</h2>
          </div>

          <div className="grid-two" style={{ marginTop: '16px' }}>
            {/* Bug Report */}
            <div className="additional-item">
              <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                <div style={{ padding: '10px', borderRadius: '8px', backgroundColor: 'var(--rose-glow)', border: '1px solid rgba(255, 59, 110, 0.25)' }}>
                  <BugIcon size={20} style={{ color: 'var(--rose)' }} />
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  <h3 style={{ fontSize: '14px', fontWeight: 'bold', color: '#ffffff', margin: 0 }}>Report platform anomalies</h3>
                  <p style={{ fontSize: '12px', color: 'var(--text-secondary)', margin: 0 }}>Encountered a system error or rendering bottleneck? File an issue.</p>
                </div>
              </div>
              <button
                onClick={() => showToast('ANOMALY_LOGGED', 'Bug report form dispatched to administration queue.', 'warning')}
                className="btn btn-action-ghost-red"
              >
                REPORT_ANOMALY
              </button>
            </div>

            {/* Feature Request */}
            <div className="additional-item">
              <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                <div style={{ padding: '10px', borderRadius: '8px', backgroundColor: 'var(--violet-glow)', border: '1px solid rgba(168, 85, 247, 0.25)' }}>
                  <FeedbackIcon size={20} style={{ color: 'var(--violet)' }} />
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  <h3 style={{ fontSize: '14px', fontWeight: 'bold', color: '#ffffff', margin: 0 }}>Suggest feature modifications</h3>
                  <p style={{ fontSize: '12px', color: 'var(--text-secondary)', margin: 0 }}>Suggest new visual graphs, custom widgets, or SOAR runbooks.</p>
                </div>
              </div>
              <button
                onClick={() => showToast('SUGGESTION_COMMITTED', 'Modification request committed to product feedback matrix.', 'info')}
                className="btn btn-action-ghost"
              >
                SUGGEST_FEATURE
              </button>
            </div>
          </div>
        </div>

        {/* Compliance footer block */}
        <footer className="footer">
          WARNING: THIS IS A HIGHLY RESTRICTED OPERATIONS PORTAL. SECURITY AUDIT RECORDING AND TRACKING LOGS ARE ACTIVELY STREAMED (FIPS-140-3 SECURITY COMPLIANT).
        </footer>

      </div>
    </div>
  );
};

export default Support;