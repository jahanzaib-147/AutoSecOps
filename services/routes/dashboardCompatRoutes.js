const express = require('express');

const { requireAuth } = require('../middleware/auth');
const { requirePermission } = require('../middleware/rbac');
const { Log } = require('../models/Log');
const { Alert } = require('../models/Alert');

function startOfHour(d) {
  const x = new Date(d);
  x.setMinutes(0, 0, 0);
  return x;
}

function dashboardCompatRoutes() {
  const router = express.Router();

  router.get('/summary', requireAuth, requirePermission('dashboards:read'), async (req, res, next) => {
    try {
      const now = new Date();
      const since = new Date(now.getTime() - 24 * 60 * 60 * 1000);
      const [logCount, activeAlerts, uniqueSources] = await Promise.all([
        Log.countDocuments({ company_id: req.auth.company_id, timestamp: { $gte: since } }),
        Alert.countDocuments({ company_id: req.auth.company_id, resolved: false }),
        Log.distinct('source.ip', { company_id: req.auth.company_id, timestamp: { $gte: since } }),
      ]);

      res.json({
        logVolume: String(logCount),
        activeAlerts,
        uniqueSources: uniqueSources.filter(Boolean).length,
        systemHealth: 99.2,
        uptime: `${Math.floor(process.uptime() / 3600)}h`,
      });
    } catch (err) {
      next(err);
    }
  });

  router.get('/log-volume', requireAuth, requirePermission('dashboards:read'), async (req, res, next) => {
    try {
      const range = String(req.query.range || '24h');
      const now = new Date();
      const hours = range === '7d' ? 7 * 24 : range === '30d' ? 30 * 24 : 24;
      const since = new Date(now.getTime() - hours * 60 * 60 * 1000);

      const rows = await Log.aggregate([
        { $match: { company_id: req.auth.company_id, timestamp: { $gte: since } } },
        {
          $group: {
            _id: {
              y: { $year: '$timestamp' },
              m: { $month: '$timestamp' },
              d: { $dayOfMonth: '$timestamp' },
              h: { $hour: '$timestamp' },
            },
            volume: { $sum: 1 },
          },
        },
        { $sort: { '_id.y': 1, '_id.m': 1, '_id.d': 1, '_id.h': 1 } },
      ]);

      const byKey = new Map();
      for (const r of rows) {
        const key = `${r._id.y}-${r._id.m}-${r._id.d}-${r._id.h}`;
        byKey.set(key, r.volume);
      }

      const points = [];
      for (let i = hours - 1; i >= 0; i--) {
        const t = startOfHour(new Date(now.getTime() - i * 60 * 60 * 1000));
        const key = `${t.getFullYear()}-${t.getMonth() + 1}-${t.getDate()}-${t.getHours()}`;
        points.push({ time: `${t.getHours()}:00`, volume: byKey.get(key) || 0 });
      }

      res.json(points);
    } catch (err) {
      next(err);
    }
  });

  router.get('/top-sources', requireAuth, requirePermission('dashboards:read'), async (req, res, next) => {
    try {
      const limit = Math.min(50, Math.max(1, Number(req.query.limit || 10)));
      const now = new Date();
      const since = new Date(now.getTime() - 24 * 60 * 60 * 1000);

      const rows = await Log.aggregate([
        { $match: { company_id: req.auth.company_id, timestamp: { $gte: since }, 'source.ip': { $exists: true, $ne: '' } } },
        { $group: { _id: '$source.ip', attacks: { $sum: 1 }, lastSeen: { $max: '$timestamp' } } },
        { $sort: { attacks: -1 } },
        { $limit: limit },
      ]);

      res.json(
        rows.map((r) => ({
          ip: r._id,
          country: 'Unknown',
          attacks: r.attacks,
          lastSeen: r.lastSeen,
          riskScore: Math.min(99, 50 + r.attacks),
        }))
      );
    } catch (err) {
      next(err);
    }
  });

  router.get('/severity-distribution', requireAuth, requirePermission('dashboards:read'), async (req, res, next) => {
    try {
      const now = new Date();
      const since = new Date(now.getTime() - 24 * 60 * 60 * 1000);
      const rows = await Log.aggregate([
        { $match: { company_id: req.auth.company_id, timestamp: { $gte: since } } },
        { $group: { _id: '$severity', value: { $sum: 1 } } },
      ]);

      const order = ['critical', 'high', 'medium', 'low'];
      const by = new Map(rows.map((r) => [r._id, r.value]));
      const total = rows.reduce((s, r) => s + r.value, 0) || 1;

      res.json(
        order.map((k) => ({
          name: k.charAt(0).toUpperCase() + k.slice(1),
          value: by.get(k) || 0,
          percentage: Number((((by.get(k) || 0) / total) * 100).toFixed(1)),
        }))
      );
    } catch (err) {
      next(err);
    }
  });

  return router;
}

module.exports = { dashboardCompatRoutes };

