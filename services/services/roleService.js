const { Role } = require('../models/Role');

const DEFAULT_ROLE_DEFS = [
  {
    roleKey: 'admin',
    name: 'Administrator',
    permissionKeys: [
      'logs:read',
      'logs:write',
      'dashboards:read',
      'dashboards:write',
      'kpis:read',
      'kpis:write',
      'support:read',
      'support:write',
      'askai:read',
      'askai:write',
      'alerts:read',
      'alerts:write',
      'ingestion:bat:download',
    ],
  },
  {
    roleKey: 'analyst',
    name: 'Analyst',
    permissionKeys: [
      'logs:read',
      'logs:write',
      'dashboards:read',
      'dashboards:write',
      'kpis:read',
      'kpis:write',
      'support:write',
      'askai:write',
      'alerts:read',
      'ingestion:bat:download',
    ],
  },
  {
    roleKey: 'viewer',
    name: 'Viewer',
    permissionKeys: ['logs:read', 'dashboards:read', 'kpis:read', 'support:write', 'askai:read', 'alerts:read'],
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

