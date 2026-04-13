const express = require('express');
const { z } = require('zod');

const { requireAuth } = require('../middleware/auth');
const { requirePermission } = require('../middleware/rbac');
const { AskAiMl } = require('../models/AskAiMl');
const { runMlModel } = require('../services/mlService');

const mlPostSchema = z.object({
  input: z.any(),
  usedLogIds: z.array(z.string()).optional(),
});

function askAiRoutes() {
  const router = express.Router();

  router.post('/ml', requireAuth, requirePermission('askai:write'), async (req, res, next) => {
    try {
      const parsed = mlPostSchema.parse(req.body);
      const output = await runMlModel({ input: parsed.input });

      const doc = await AskAiMl.create({
        company_id: req.auth.company_id,
        userId: req.auth.user._id,
        input: parsed.input,
        usedLogIds: (parsed.usedLogIds || []).filter(Boolean),
        model: process.env.ML_MODEL_NAME || 'placeholder',
        output,
        status: 'completed',
      });

      res.status(201).json({ id: String(doc._id), output: doc.output });
    } catch (err) {
      next(err);
    }
  });

  router.get('/ml/:id', requireAuth, requirePermission('askai:read'), async (req, res, next) => {
    try {
      const doc = await AskAiMl.findOne({ _id: req.params.id, company_id: req.auth.company_id }).lean();
      if (!doc) return res.status(404).json({ error: true, code: 'NOT_FOUND', message: 'ML response not found' });
      res.json({ id: String(doc._id), output: doc.output, status: doc.status, createdAt: doc.createdAt });
    } catch (err) {
      next(err);
    }
  });

  return router;
}

module.exports = { askAiRoutes };

