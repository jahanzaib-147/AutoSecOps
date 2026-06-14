const express = require('express');
const { requireAuth } = require('../middleware/auth');
const { requirePermission } = require('../middleware/rbac');
const Asset = require('../models/Asset');

function assetRoutes() {
  const router = express.Router();

  // List all assets – permission: asset:read
  router.get('/', requireAuth, requirePermission('asset:read'), async (req, res, next) => {
    try {
      const assets = await Asset.find().sort({ name: 1 });
      res.json(assets);
    } catch (err) {
      next(err);
    }
  });

  // Create a new asset – permission: asset:create
  router.post('/', requireAuth, requirePermission('asset:create'), async (req, res, next) => {
    try {
      const asset = await Asset.create(req.body);
      res.status(201).json(asset);
    } catch (err) {
      next(err);
    }
  });

  // Update an asset – permission: asset:update
  router.put('/:id', requireAuth, requirePermission('asset:update'), async (req, res, next) => {
    try {
      const asset = await Asset.findByIdAndUpdate(req.params.id, req.body, { new: true });
      if (!asset) return res.status(404).json({ error: true, message: 'Asset not found' });
      res.json(asset);
    } catch (err) {
      next(err);
    }
  });

  // Soft‑delete (decommission) an asset – permission: asset:delete
  router.delete('/:id', requireAuth, requirePermission('asset:delete'), async (req, res, next) => {
    try {
      const asset = await Asset.findByIdAndUpdate(req.params.id, { status: 'decommissioned' }, { new: true });
      if (!asset) return res.status(404).json({ error: true, message: 'Asset not found' });
      res.json({ message: 'Asset decommissioned', asset });
    } catch (err) {
      next(err);
    }
  });

  return router;
}

module.exports = { assetRoutes };
