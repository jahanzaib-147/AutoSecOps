const express = require('express');
const { z } = require('zod');

const { Rule } = require('../models/Rule');
const { requireAuth } = require('../middleware/auth');
const { logAction } = require('../services/auditService');
const { requirePermission } = require('../middleware/rbac');

const ruleSchema = z.object({
  name: z.string().min(1),
  description: z.string().optional(),
  severity: z.string().optional(),
  isEnabled: z.boolean().optional(),
  conditions: z.array(z.object({
    field: z.string().min(1),
    operator: z.enum(['equals', 'contains', 'regex', 'greater_than', 'less_than']),
    value: z.any()
  })).min(1),
  threshold: z.number().min(1).optional(),
  timeWindow: z.number().min(1).optional()
});

function ruleRoutes() {
  const router = express.Router();

  router.use(requireAuth);

  // GET all rules
  router.get('/', requirePermission('rules:read'), async (req, res, next) => {
    try {
      const rules = await Rule.find({ company_id: req.auth.company_id }).sort({ createdAt: -1 }).lean();
      res.json(rules);
    } catch (err) {
      next(err);
    }
  });

  // POST create rule
  router.post('/', requirePermission('rules:write'), async (req, res, next) => {
    try {
      const parsed = ruleSchema.parse(req.body);
      const doc = await Rule.create({
        company_id: req.auth.company_id,
        name: parsed.name,
        description: parsed.description || '',
        severity: parsed.severity || 'medium',
        isEnabled: parsed.isEnabled !== false,
        conditions: parsed.conditions,
        threshold: parsed.threshold || 1,
        timeWindow: parsed.timeWindow || 60,
        createdBy: req.auth.user._id
      });

      // Log the action
      await logAction({
        companyId: req.auth.company_id,
        userId: req.auth.user._id,
        action: 'RULE_CREATED',
        resource: 'Rules',
        resourceId: doc._id,
        details: { name: doc.name },
        req
      });

      res.status(201).json(doc);
    } catch (err) {
      next(err);
    }
  });

  // PUT update rule
  router.put('/:id', requirePermission('rules:write'), async (req, res, next) => {
    try {
      const parsed = ruleSchema.parse(req.body);
      const rule = await Rule.findOneAndUpdate(
        { _id: req.params.id, company_id: req.auth.company_id },
        {
          $set: {
            name: parsed.name,
            description: parsed.description || '',
            severity: parsed.severity || 'medium',
            isEnabled: parsed.isEnabled !== false,
            conditions: parsed.conditions,
            threshold: parsed.threshold || 1,
            timeWindow: parsed.timeWindow || 60
          }
        },
        { new: true }
      );
      if (!rule) return res.status(404).json({ error: 'Not found' });

      // Log the action
      await logAction({
        companyId: req.auth.company_id,
        userId: req.auth.user._id,
        action: 'RULE_UPDATED',
        resource: 'Rules',
        resourceId: rule._id,
        details: { name: rule.name },
        req
      });

      res.json(rule);
    } catch (err) {
      next(err);
    }
  });

  // DELETE rule
  router.delete('/:id', requirePermission('rules:write'), async (req, res, next) => {
    try {
      const rule = await Rule.findOneAndDelete({ _id: req.params.id, company_id: req.auth.company_id });
      if (!rule) return res.status(404).json({ error: 'Not found' });

      // Log the action
      await logAction({
        companyId: req.auth.company_id,
        userId: req.auth.user._id,
        action: 'RULE_DELETED',
        resource: 'Rules',
        resourceId: rule._id,
        details: { name: rule.name },
        req
      });

      res.json({ success: true, message: 'Deleted successfully' });
    } catch (err) {
      next(err);
    }
  });

  return router;
}

module.exports = { ruleRoutes };
