const express = require('express');

const { requireAuth } = require('../middleware/auth');
const { requirePermission } = require('../middleware/rbac');
const { getCompanyIngestionKeyPlaintext } = require('../services/companyService');
const { generateIngestionBat } = require('../services/batService');

function companyRoutes() {
  const router = express.Router();

  router.get('/me', requireAuth, async (req, res) => {
    res.json({
      company: {
        id: String(req.auth.company_id),
      },
    });
  });

  router.get('/me/ingestion-bat', requireAuth, requirePermission('ingestion:bat:download'), async (req, res, next) => {
    try {
      const result = await getCompanyIngestionKeyPlaintext(req.auth.company_id);
      if (!result) {
        return res.status(404).json({
          error: true,
          code: 'NOT_FOUND',
          message: 'Company not found',
          requestId: req.requestId,
          timestamp: new Date().toISOString(),
        });
      }

      const apiBaseUrl = process.env.PUBLIC_API_BASE_URL || 'http://localhost:3001/api';
      const bat = generateIngestionBat({ apiBaseUrl, apiKey: result.plaintext });

      const filename = `autosecoops-ingestion-${String(req.auth.company_id).slice(-6)}.bat`;
      res.setHeader('Content-Type', 'application/octet-stream');
      res.setHeader('Content-Disposition', `attachment; filename=\"${filename}\"`);
      res.send(bat);
    } catch (err) {
      next(err);
    }
  });

  return router;
}

module.exports = { companyRoutes };

