const express = require('express');
const { Setting } = require('../models/Setting');
const { requireAuth } = require('../middleware/auth');
const { logAction } = require('../services/auditService');

function settingRoutes() {
  const router = express.Router();
  router.use(requireAuth);

  // GET company settings
  router.get('/', async (req, res, next) => {
    try {
      let settings = await Setting.findOne({ company_id: req.auth.company_id });
      if (!settings) {
        // Create defaults if not found
        settings = await Setting.create({ company_id: req.auth.company_id });
      }
      res.json(settings);
    } catch (err) {
      next(err);
    }
  });

  // PUT update settings
  router.put('/', async (req, res, next) => {
    try {
      const { company_id, _id, ...cleanBody } = req.body;
      const settings = await Setting.findOneAndUpdate(
        { company_id: req.auth.company_id },
        { 
          $set: cleanBody,
          updatedBy: req.auth.user._id
        },
        { new: true, upsert: true }
      );

      // Log the action
      await logAction({
        companyId: req.auth.company_id,
        userId: req.auth.user._id,
        action: 'SETTINGS_UPDATED',
        resource: 'Settings',
        details: req.body,
        req
      });

      res.json(settings);
    } catch (err) {
      next(err);
    }
  });

  return router;
}

module.exports = { settingRoutes };
