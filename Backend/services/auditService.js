const { AuditLog } = require('../models/AuditLog');

async function logAction({ companyId, userId, action, resource, resourceId, details, req }) {
  try {
    const logData = {
      company_id: companyId,
      user_id: userId,
      action,
      resource,
      resourceId,
      details,
      ipAddress: req ? req.ip : null,
      userAgent: req ? req.get('user-agent') : null,
      timestamp: new Date()
    };

    await AuditLog.create(logData);
    console.log(`[AuditLog] ${action} by user ${userId} for company ${companyId}`);
  } catch (err) {
    console.error('Failed to save audit log:', err);
  }
}

module.exports = { logAction };
