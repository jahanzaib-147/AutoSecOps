const express = require('express');
const { z } = require('zod');

const { requireAuth } = require('../middleware/auth');
const { requirePermission } = require('../middleware/rbac');
const { SupportTicket } = require('../models/SupportTicket');
const { sendEmail } = require('../services/notificationService');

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

      // Send real email notification
      const adminEmail = process.env.SMTP_USER || 'support@autosecops.com';
      const userEmail = req.auth.user.email;
      const userName = req.auth.user.name || 'User';

      sendEmail({
        to: adminEmail,
        subject: `[SUPPORT TICKET] ${parsed.category || 'General'}: ${parsed.subject}`,
        text: `A new support ticket has been created in Auto-SecOops SIEM.

Created By: ${userName} (${userEmail})
Category: ${parsed.category || 'General'}
Subject: ${parsed.subject}

Description:
${parsed.description}

You can view and manage this ticket inside the SIEM Admin panel.`,
        html: `<p>A new support ticket has been created in <strong>Auto-SecOops SIEM</strong>.</p>
<hr />
<p><strong>Created By:</strong> ${userName} (${userEmail})</p>
<p><strong>Category:</strong> ${parsed.category || 'General'}</p>
<p><strong>Subject:</strong> ${parsed.subject}</p>
<h3>Description:</h3>
<p>${parsed.description.replace(/\n/g, '<br />')}</p>
<hr />
<p><em>Auto-SecOops SIEM Notification System</em></p>`
      }).catch(err => console.error('[Support Email Error]', err));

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

