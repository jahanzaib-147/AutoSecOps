const express = require('express');
const { z } = require('zod');

const { requireAuth } = require('../middleware/auth');
const { requirePermission } = require('../middleware/rbac');
const { SupportTicket } = require('../models/SupportTicket');

const createSchema = z.object({
  subject: z.string().min(1),
  category: z.string().optional(),
  description: z.string().min(1),
});

function supportRoutes() {
  const router = express.Router();

  router.post('/', requireAuth, requirePermission('support:write'), async (req, res, next) => {
    try {
      const parsed = createSchema.parse(req.body);
      const ticket = await SupportTicket.create({
        company_id: req.auth.company_id,
        createdBy: req.auth.user._id,
        subject: parsed.subject,
        category: parsed.category,
        description: parsed.description,
        status: 'open',
        messages: [],
      });
      res.status(201).json({ ticket });
    } catch (err) {
      next(err);
    }
  });

  router.get('/', requireAuth, requirePermission('support:read'), async (req, res, next) => {
    try {
      const items = await SupportTicket.find({ company_id: req.auth.company_id }).sort({ createdAt: -1 }).lean();
      res.json({ items });
    } catch (err) {
      next(err);
    }
  });

  return router;
}

module.exports = { supportRoutes };

