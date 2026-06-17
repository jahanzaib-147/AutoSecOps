const express = require('express');

const { requireAuth } = require('../middleware/auth');
const { requirePermission } = require('../middleware/rbac');
const { Alert } = require('../models/Alert');
const { User } = require('../models/User');
const { notifyAssignment } = require('../services/notificationService');

function alertCompatRoutes() {
  const router = express.Router();

  router.get('/', requireAuth, requirePermission('alerts:read'), async (req, res, next) => {
    try {
      const page = Math.max(1, Number(req.query.page || 1));
      const limit = Math.min(100, Math.max(1, Number(req.query.limit || 10)));
      const severity = String(req.query.severity || '').trim().toLowerCase();
      const status = String(req.query.status || '').trim().toLowerCase();

      const q = { company_id: req.auth.company_id };
      if (severity) q.severity = severity;
      if (status === 'acknowledged') q.acknowledged = true;
      if (status === 'unacknowledged') q.acknowledged = false;
      if (status === 'resolved') q.resolved = true;
      if (status === 'active') q.resolved = false;

      const total = await Alert.countDocuments(q);
      const data = await Alert.find(q)
        .sort({ timestamp: -1 })
        .skip((page - 1) * limit)
        .limit(limit)
        .lean();

      const allStats = await Alert.aggregate([
        { $match: { company_id: req.auth.company_id } },
        {
          $group: {
            _id: null,
            total: { $sum: 1 },
            critical: { $sum: { $cond: [{ $and: [{ $eq: ['$severity', 'critical'] }, { $eq: ['$resolved', false] }] }, 1, 0] } },
            high: { $sum: { $cond: [{ $and: [{ $eq: ['$severity', 'high'] }, { $eq: ['$resolved', false] }] }, 1, 0] } },
            medium: { $sum: { $cond: [{ $and: [{ $eq: ['$severity', 'medium'] }, { $eq: ['$resolved', false] }] }, 1, 0] } },
            low: { $sum: { $cond: [{ $and: [{ $eq: ['$severity', 'low'] }, { $eq: ['$resolved', false] }] }, 1, 0] } },
            active: { $sum: { $cond: [{ $eq: ['$resolved', false] }, 1, 0] } },
            resolved: { $sum: { $cond: [{ $eq: ['$resolved', true] }, 1, 0] } },
            acknowledged: { $sum: { $cond: [{ $eq: ['$acknowledged', true] }, 1, 0] } },
            unacknowledged: { $sum: { $cond: [{ $eq: ['$acknowledged', false] }, 1, 0] } },
          },
        },
      ]);

      res.json({
        data,
        total,
        page,
        pageSize: limit,
        totalPages: Math.ceil(total / limit),
        statistics: allStats[0] || {
          total: 0,
          critical: 0,
          high: 0,
          medium: 0,
          low: 0,
          active: 0,
          resolved: 0,
          acknowledged: 0,
          unacknowledged: 0,
        },
      });
    } catch (err) {
      next(err);
    }
  });

  router.post('/:id/acknowledge', requireAuth, requirePermission('alerts:write'), async (req, res, next) => {
    try {
      const alert = await Alert.findOne({ _id: req.params.id, company_id: req.auth.company_id });
      if (!alert) return res.status(404).json({ error: 'Alert not found' });
      alert.acknowledged = true;
      alert.acknowledgedBy = req.auth.user._id;
      alert.acknowledgedAt = new Date();
      await alert.save();
      res.json({ success: true, alert });
    } catch (err) {
      next(err);
    }
  });

  router.post('/:id/resolve', requireAuth, requirePermission('alerts:write'), async (req, res, next) => {
    try {
      const alert = await Alert.findOne({ _id: req.params.id, company_id: req.auth.company_id });
      if (!alert) return res.status(404).json({ error: 'Alert not found' });
      alert.resolved = true;
      alert.resolvedBy = req.auth.user._id;
      alert.resolvedAt = new Date();
      alert.status = 'resolved';
      
      const { classification, trafficDirection, actionsTaken, investigation, remarks } = req.body;
      
      alert.triageData = {
        classification: classification !== undefined ? classification : undefined,
        trafficDirection: trafficDirection !== undefined ? trafficDirection : undefined,
        actionsTaken: actionsTaken !== undefined ? actionsTaken : undefined,
        investigation: investigation !== undefined ? investigation : undefined,
        remarks: remarks !== undefined ? remarks : undefined
      };

      if (classification !== undefined) alert.classification = classification;
      if (trafficDirection !== undefined) alert.trafficDirection = trafficDirection;
      if (actionsTaken !== undefined) alert.actionsTaken = actionsTaken;
      if (investigation !== undefined) alert.investigation = investigation;
      if (remarks !== undefined) {
        alert.remarks = remarks;
        alert.detail = remarks;
      } else {
        // Fallback for older client code/tests sending detail or detial
        const detail = typeof req.body.detail === 'string' ? req.body.detail.trim() : (typeof req.body.detial === 'string' ? req.body.detial.trim() : undefined);
        if (detail !== undefined) {
          alert.detail = detail;
          alert.remarks = detail;
          alert.triageData.remarks = detail;
        }
      }

      await alert.save();
      res.json({ success: true, alert });
    } catch (err) {
      next(err);
    }
  });

  router.post('/:id/assign', requireAuth, requirePermission('alerts:write'), async (req, res, next) => {
    try {
      const { assigneeId } = req.body;
      if (!assigneeId) return res.status(400).json({ error: 'assigneeId is required' });

      const alert = await Alert.findOne({ _id: req.params.id, company_id: req.auth.company_id });
      if (!alert) return res.status(404).json({ error: 'Alert not found' });

      const analyst = await User.findOne({ _id: assigneeId, company_id: req.auth.company_id });
      if (!analyst) return res.status(404).json({ error: 'Analyst not found' });

      alert.assigneeId = assigneeId;
      await alert.save();

      // Send email notification
      await notifyAssignment(analyst, alert);

      res.json({ success: true, alert, assignedTo: analyst.name });
    } catch (err) {
      next(err);
    }
  });

  return router;
}

module.exports = { alertCompatRoutes };

