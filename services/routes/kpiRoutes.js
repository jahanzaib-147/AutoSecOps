const express = require('express');
const { z } = require('zod');

const { requireAuth } = require('../middleware/auth');
const { requirePermission } = require('../middleware/rbac');
const { Kpi } = require('../models/Kpi');

const createSchema = z.object({
  name: z.string().min(1),
  description: z.string().optional(),
  field: z.string().min(1),
  aggregation: z.enum(['count', 'sum', 'avg', 'min', 'max', 'distinct']),
  filters: z.array(z.any()).optional(),
  groupBy: z.string().optional(),
});

function kpiRoutes() {
  const router = express.Router();

  router.post('/', requireAuth, requirePermission('kpis:write'), async (req, res, next) => {
    try {
      const parsed = createSchema.parse(req.body);
      const kpi = await Kpi.create({
        company_id: req.auth.company_id,
        name: parsed.name,
        description: parsed.description,
        field: parsed.field,
        aggregation: parsed.aggregation,
        filters: parsed.filters || [],
        groupBy: parsed.groupBy,
        createdBy: req.auth.user._id,
      });
      res.status(201).json({ kpi });
    } catch (err) {
      next(err);
    }
  });

  router.get('/', requireAuth, requirePermission('kpis:read'), async (req, res, next) => {
    try {
      const items = await Kpi.find({ company_id: req.auth.company_id }).sort({ createdAt: -1 }).lean();
      res.json({ items });
    } catch (err) {
      next(err);
    }
  });

  return router;
}

module.exports = { kpiRoutes };

