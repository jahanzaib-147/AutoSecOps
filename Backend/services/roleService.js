const { Role } = require('../models/Role');

const DEFAULT_ROLE_DEFS = [
  {
    roleKey: 'admin',
    name: 'Administrator',
    permissionKeys: [
      'logs:read', 'logs:write',
      'alerts:read', 'alerts:write',
      'dashboards:read', 'dashboards:write',
      'kpis:read', 'kpis:write',
      'reports:read', 'reports:write',
      'rules:read', 'rules:write',
      'users:read', 'users:write',
      'audit:read',
      'settings:read', 'settings:write',
      'support:read', 'support:write',
      'askai:read', 'askai:write',
      'query:run',
      'ingestion:bat:download',
      'assets:read', 'assets:write',
    ],
  },
  {
    roleKey: 'l1_analyst',
    name: 'L1 Analyst',
    permissionKeys: [
      'logs:read',
      'alerts:read',
      'dashboards:read',
      'kpis:read',
      'reports:read',
      'support:write',
      'askai:read',
      'assets:read',
    ],
  },
  {
    roleKey: 'l2_analyst',
    name: 'L2 Analyst',
    permissionKeys: [
      'logs:read', 'logs:write',
      'alerts:read', 'alerts:write',
      'dashboards:read', 'dashboards:write',
      'kpis:read',
      'reports:read', 'reports:write',
      'rules:read',
      'support:read', 'support:write',
      'askai:read', 'askai:write',
      'query:run',
      'assets:read', 'assets:write',
    ],
  },
  {
    roleKey: 'l3_analyst',
    name: 'L3 Analyst',
    permissionKeys: [
      'logs:read', 'logs:write',
      'alerts:read', 'alerts:write',
      'dashboards:read', 'dashboards:write',
      'kpis:read', 'kpis:write',
      'reports:read', 'reports:write',
      'rules:read', 'rules:write',
      'users:read',
      'audit:read',
      'settings:read',
      'support:read', 'support:write',
      'askai:read', 'askai:write',
      'query:run',
      'ingestion:bat:download',
      'assets:read', 'assets:write',
    ],
  },
];

async function ensureDefaultRoles(companyId) {
  const existing = await Role.find({ company_id: companyId });
  const byKey = {};
  existing.forEach(r => { byKey[r.roleKey] = r; });

  const results = [];
  for (const def of DEFAULT_ROLE_DEFS) {
    if (!byKey[def.roleKey]) {
      // Create missing role
      results.push(
        await Role.create({
          company_id: companyId,
          roleKey: def.roleKey,
          name: def.name,
          permissionKeys: def.permissionKeys,
        })
      );
    } else {
      // Sync permissions for existing role
      const role = byKey[def.roleKey];
      const currentKeys = new Set(role.permissionKeys || []);
      let changed = false;
      
      for (const p of def.permissionKeys) {
        if (!currentKeys.has(p)) {
          role.permissionKeys.push(p);
          changed = true;
        }
      }
      
      if (changed) {
        await role.save();
        results.push(role);
      }
    }
  }
  return results;
}

async function getRoleByKey(companyId, roleKey) {
  return Role.findOne({ company_id: companyId, roleKey });
}

module.exports = { ensureDefaultRoles, getRoleByKey, DEFAULT_ROLE_DEFS };

