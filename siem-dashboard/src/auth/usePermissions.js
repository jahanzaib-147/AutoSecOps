import { useAuth } from './AuthContext';

// Maps each route/feature to required permission key
export const PERMISSIONS = {
  LOGS_READ:       'logs:read',
  LOGS_WRITE:      'logs:write',
  ALERTS_READ:     'alerts:read',
  ALERTS_WRITE:    'alerts:write',
  DASHBOARDS_READ: 'dashboards:read',
  DASHBOARDS_WRITE:'dashboards:write',
  KPIS_READ:       'kpis:read',
  KPIS_WRITE:      'kpis:write',
  REPORTS_READ:    'reports:read',
  REPORTS_WRITE:   'reports:write',
  RULES_READ:      'rules:read',
  RULES_WRITE:     'rules:write',
  USERS_READ:      'users:read',
  USERS_WRITE:     'users:write',
  AUDIT_READ:      'audit:read',
  SETTINGS_READ:   'settings:read',
  SETTINGS_WRITE:  'settings:write',
  SUPPORT_READ:    'support:read',
  SUPPORT_WRITE:   'support:write',
  ASKAI_READ:      'askai:read',
  ASKAI_WRITE:     'askai:write',
  QUERY_RUN:       'query:run',
  INGESTION_BAT:   'ingestion:bat:download',
  ASSETS_READ:     'assets:read',
  ASSETS_WRITE:    'assets:write',
  IPBLOCK_READ:    'ipblock:read',
  IPBLOCK_WRITE:   'ipblock:write',
  VIRUSTOTAL_READ: 'virustotal:read',
};

export function usePermissions() {
  const { user } = useAuth();
  const permissionKeys = user?.role?.permissionKeys || [];

  const can = (permission) => permissionKeys.includes(permission);
  const isAdmin = () => user?.role?.roleKey === 'admin';

  return { can, isAdmin, permissionKeys };
}
