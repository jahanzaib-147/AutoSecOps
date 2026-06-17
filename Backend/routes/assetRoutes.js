const express = require('express');
const { requireAuth } = require('../middleware/auth');
const { requirePermission } = require('../middleware/rbac');
const Asset = require('../models/Asset');

function assetRoutes() {
  const router = express.Router();

  // List all assets – permission: assets:read
  router.get('/', requireAuth, requirePermission('assets:read'), async (req, res, next) => {
    try {
      const assets = await Asset.find({ company_id: req.auth.company_id }).sort({ name: 1 });
      res.json(assets);
    } catch (err) {
      next(err);
    }
  });

  // Create a new asset – permission: assets:write
  router.post('/', requireAuth, requirePermission('assets:write'), async (req, res, next) => {
    try {
      const { company_id, _id, ...cleanBody } = req.body;
      const asset = await Asset.create({
        ...cleanBody,
        company_id: req.auth.company_id
      });
      res.status(201).json(asset);
    } catch (err) {
      next(err);
    }
  });

  // Update an asset – permission: assets:write
  router.put('/:id', requireAuth, requirePermission('assets:write'), async (req, res, next) => {
    try {
      const { company_id, _id, ...cleanBody } = req.body;
      const asset = await Asset.findOneAndUpdate(
        { _id: req.params.id, company_id: req.auth.company_id },
        { $set: cleanBody },
        { new: true }
      );
      if (!asset) return res.status(404).json({ error: true, message: 'Asset not found' });
      res.json(asset);
    } catch (err) {
      next(err);
    }
  });

  // Soft‑delete (decommission) an asset – permission: assets:write
  router.delete('/:id', requireAuth, requirePermission('assets:write'), async (req, res, next) => {
    try {
      const asset = await Asset.findOneAndUpdate(
        { _id: req.params.id, company_id: req.auth.company_id },
        { $set: { status: 'decommissioned' } },
        { new: true }
      );
      if (!asset) return res.status(404).json({ error: true, message: 'Asset not found' });
      res.json({ message: 'Asset decommissioned', asset });
    } catch (err) {
      next(err);
    }
  });

  return router;
}

module.exports = { assetRoutes };
