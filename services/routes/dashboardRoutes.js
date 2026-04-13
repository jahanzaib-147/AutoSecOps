const express = require('express');
const { z } = require('zod');

const { requireAuth } = require('../middleware/auth');
const { requirePermission } = require('../middleware/rbac');
const { Dashboard } = require('../models/Dashboard');

const createSchema = z.object({
  name: z.string().min(1),
  description: z.string().optional(),
  widgets: z.array(z.any()).optional(),
  layout: z.any().optional(),
});

function dashboardRoutes() {
  const router = express.Router();

  router.post('/', requireAuth, requirePermission('dashboards:write'), async (req, res, next) => {
    try {
      const parsed = createSchema.parse(req.body);
      const doc = await Dashboard.create({
        company_id: req.auth.company_id,
        name: parsed.name,
        description: parsed.description,
        widgets: parsed.widgets || [],
        layout: parsed.layout || {},
        createdBy: req.auth.user._id,
        updatedBy: req.auth.user._id,
        savedAt: new Date(),
      });
      res.status(201).json({ dashboard: doc });
    } catch (err) {
      next(err);
    }
  });

  router.get('/', requireAuth, requirePermission('dashboards:read'), async (req, res, next) => {
    try {
      const items = await Dashboard.find({ company_id: req.auth.company_id }).sort({ updatedAt: -1 }).lean();
      res.json({ items });
    } catch (err) {
      next(err);
    }
  });

  return router;
}

module.exports = { dashboardRoutes };

