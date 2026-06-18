const express = require('express');

const { requireAuth } = require('../middleware/auth');
const { requirePermission } = require('../middleware/rbac');
const { Alert } = require('../models/Alert');
const { User } = require('../models/User');
const { notifyAssignment } = require('../services/notificationService');
const { blockIPAddress, unblockIPAddress } = require('../services/firewallService');
const { logAction } = require('../services/auditService');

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

  router.post('/:id/block-ip', requireAuth, requirePermission('alerts:write'), async (req, res, next) => {
    try {
      const alert = await Alert.findOne({ _id: req.params.id, company_id: req.auth.company_id });
      if (!alert) return res.status(404).json({ error: 'Alert not found' });

      const ip = alert.source?.ip || (typeof alert.source === 'string' ? alert.source : null);
      if (!ip) {
        return res.status(400).json({ error: 'No valid source IP address associated with this alert' });
      }

      // Execute OS-level blocking command
      const blockResult = await blockIPAddress(ip);

      if (!blockResult.success) {
        return res.status(500).json({ error: blockResult.message });
      }

      // Update triage & resolution parameters
      if (!alert.actionsTaken) {
        alert.actionsTaken = {};
      }
      alert.actionsTaken.firewallBlock = true;
      alert.actionsTaken.ipBlacklisted = true;

      if (!alert.triageData) {
        alert.triageData = {};
      }
      if (!alert.triageData.actionsTaken) {
        alert.triageData.actionsTaken = {};
      }
      alert.triageData.actionsTaken.firewallBlock = true;
      alert.triageData.actionsTaken.ipBlacklisted = true;

      // Auto-populate investigation checklist
      if (!alert.investigation) {
        alert.investigation = {};
      }
      alert.investigation.ipReputation = true;
      if (!alert.triageData.investigation) {
        alert.triageData.investigation = {};
      }
      alert.triageData.investigation.ipReputation = true;

      // Append detailed closing remarks/detail history
      const timestampStr = new Date().toISOString().replace('T', ' ').substring(0, 19);
      const soarNote = `[SOAR Block] Active host firewall rule created to block IP ${ip} at ${timestampStr} UTC. Result: ${blockResult.message}`;
      
      alert.remarks = alert.remarks ? `${alert.remarks}\n${soarNote}` : soarNote;
      alert.detail = alert.remarks;
      alert.triageData.remarks = alert.remarks;

      await alert.save();

      // Log action to Audit Trail
      await logAction({
        companyId: req.auth.company_id,
        userId: req.auth.user._id,
        action: 'IP_BLOCKED',
        resource: 'Alerts',
        resourceId: alert._id.toString(),
        details: { ipAddress: ip, result: blockResult },
        req
      });

      res.json({
        success: true,
        message: blockResult.message,
        alert,
        blockResult
      });
    } catch (err) {
      next(err);
    }
  });

  router.post('/:id/unblock-ip', requireAuth, requirePermission('alerts:write'), async (req, res, next) => {
    try {
      const alert = await Alert.findOne({ _id: req.params.id, company_id: req.auth.company_id });
      if (!alert) return res.status(404).json({ error: 'Alert not found' });

      const ip = alert.source?.ip || (typeof alert.source === 'string' ? alert.source : null);
      if (!ip) {
        return res.status(400).json({ error: 'No valid source IP address associated with this alert' });
      }

      const unblockResult = await unblockIPAddress(ip);

      if (!unblockResult.success) {
        return res.status(500).json({ error: unblockResult.message });
      }

      // Reset alert flags
      if (alert.actionsTaken) alert.actionsTaken.firewallBlock = false;
      if (alert.triageData && alert.triageData.actionsTaken) alert.triageData.actionsTaken.firewallBlock = false;

      const timestampStr = new Date().toISOString().replace('T', ' ').substring(0, 19);
      const soarNote = `[SOAR Unblock] Active host firewall rule deleted for IP ${ip} at ${timestampStr} UTC. Result: ${unblockResult.message}`;
      
      alert.remarks = alert.remarks ? `${alert.remarks}\n${soarNote}` : soarNote;
      alert.detail = alert.remarks;
      if (alert.triageData) alert.triageData.remarks = alert.remarks;

      await alert.save();

      await logAction({
        companyId: req.auth.company_id,
        userId: req.auth.user._id,
        action: 'IP_UNBLOCKED',
        resource: 'Alerts',
        resourceId: alert._id.toString(),
        details: { ipAddress: ip, result: unblockResult },
        req
      });

      res.json({ success: true, message: unblockResult.message, alert, unblockResult });
    } catch (err) {
      next(err);
    }
  });

  router.post('/block-ip', requireAuth, requirePermission('alerts:write'), async (req, res, next) => {
    try {
      const { ipAddress } = req.body;
      if (!ipAddress) return res.status(400).json({ error: 'ipAddress is required' });

      const blockResult = await blockIPAddress(ipAddress);

      if (!blockResult.success) {
        return res.status(500).json({ error: blockResult.message });
      }

      // Update any matching active alerts
      await Alert.updateMany(
        { company_id: req.auth.company_id, 'source.ip': ipAddress, resolved: false },
        {
          $set: {
            'actionsTaken.firewallBlock': true,
            'actionsTaken.ipBlacklisted': true,
            'triageData.actionsTaken.firewallBlock': true,
            'triageData.actionsTaken.ipBlacklisted': true,
            'investigation.ipReputation': true,
            'triageData.investigation.ipReputation': true
          }
        }
      );

      await logAction({
        companyId: req.auth.company_id,
        userId: req.auth.user._id,
        action: 'IP_BLOCKED',
        resource: 'Network',
        resourceId: ipAddress,
        details: { ipAddress, result: blockResult },
        req
      });

      res.json({ success: true, message: blockResult.message, blockResult });
    } catch (err) {
      next(err);
    }
  });

  router.post('/unblock-ip', requireAuth, requirePermission('alerts:write'), async (req, res, next) => {
    try {
      const { ipAddress } = req.body;
      if (!ipAddress) return res.status(400).json({ error: 'ipAddress is required' });

      const unblockResult = await unblockIPAddress(ipAddress);

      if (!unblockResult.success) {
        return res.status(500).json({ error: unblockResult.message });
      }

      // Reset matching alerts
      await Alert.updateMany(
        { company_id: req.auth.company_id, 'source.ip': ipAddress, resolved: false },
        {
          $set: {
            'actionsTaken.firewallBlock': false,
            'triageData.actionsTaken.firewallBlock': false
          }
        }
      );

      await logAction({
        companyId: req.auth.company_id,
        userId: req.auth.user._id,
        action: 'IP_UNBLOCKED',
        resource: 'Network',
        resourceId: ipAddress,
        details: { ipAddress, result: unblockResult },
        req
      });

      res.json({ success: true, message: unblockResult.message, unblockResult });
    } catch (err) {
      next(err);
    }
  });

  return router;
}

module.exports = { alertCompatRoutes };

