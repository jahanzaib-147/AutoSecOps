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
    ],
  },
  {
    roleKey: 'viewer',
    name: 'Viewer',
    permissionKeys: ['logs:read', 'dashboards:read', 'kpis:read', 'support:write', 'askai:read', 'alerts:read'],
  },
];

async function ensureDefaultRoles(companyId) {
  const existing = await Role.find({ company_id: companyId }).lean();
  const byKey = new Set(existing.map((r) => r.roleKey));

  const created = [];
  for (const def of DEFAULT_ROLE_DEFS) {
    if (byKey.has(def.roleKey)) continue;
    created.push(
      await Role.create({
        company_id: companyId,
        roleKey: def.roleKey,
        name: def.name,
        permissionKeys: def.permissionKeys,
      })
    );
  }
  return created;
}

async function getRoleByKey(companyId, roleKey) {
  return Role.findOne({ company_id: companyId, roleKey });
}

module.exports = { ensureDefaultRoles, getRoleByKey, DEFAULT_ROLE_DEFS };

