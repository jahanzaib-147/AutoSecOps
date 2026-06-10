const express = require('express');
const { requireAuth } = require('../middleware/auth');
const { requirePermission } = require('../middleware/rbac');
const { getIpInfo } = require('../services/virusTotalService');

function virusTotalRoutes() {
  const router = express.Router();

  // GET /api/virustotal/ip/:ip
  router.get('/ip/:ip', requireAuth, requirePermission('virustotal:read'), async (req, res, next) => {
    try {
      const ip = req.params.ip;
      const data = await getIpInfo(ip);
      res.json(data);
    } catch (err) {
      next(err);
    }
  });

  return router;
}

module.exports = { virusTotalRoutes };
