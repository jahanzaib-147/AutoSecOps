const express = require('express');
const { requireAuth } = require('../middleware/auth');
const { requirePermission } = require('../middleware/rbac');
const { getIpReport } = require('../services/virusTotalService');

function virusTotalRoutes() {
  const router = express.Router();

  router.get('/ip/:ip', requireAuth, async (req, res, next) => {
    try {
      const data = await getIpReport(req.params.ip);
      res.json(data);
    } catch (err) {
      next(err);
    }
  });

  return router;
}

module.exports = { virusTotalRoutes };
