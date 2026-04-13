const express = require('express');
const { AuditLog } = require('../models/AuditLog');
const { requireAuth } = require('../middleware/auth');

function auditRoutes() {
  const router = express.Router();
  router.use(requireAuth);

  // GET all audit logs for a company
  router.get('/', async (req, res, next) => {
    try {
      const logs = await AuditLog.find({ company_id: req.auth.company_id })
        .populate('user_id', 'name email')
        .sort({ timestamp: -1 })
        .limit(100);
      res.json(logs);
    } catch (err) {
      next(err);
    }
  });

  return router;
}

module.exports = { auditRoutes };
