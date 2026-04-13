const express = require('express');
const { z } = require('zod');
const { Report } = require('../models/Report');
const { Log } = require('../models/Log');
const { Alert } = require('../models/Alert');
const { requireAuth } = require('../middleware/auth');
const { logAction } = require('../services/auditService');

const reportSchema = z.object({
  title: z.string().min(1),
  description: z.string().optional(),
  timeRange: z.string().default('24h'),
  severity: z.string().optional(),
});

function reportRoutes() {
  const router = express.Router();
  router.use(requireAuth);

  // GET all reports
  router.get('/', async (req, res, next) => {
    try {
      const reports = await Report.find({ company_id: req.auth.company_id }).sort({ createdAt: -1 });
      res.json(reports);
    } catch (err) {
      next(err);
    }
  });

  // POST generate report (fetches real data and saves stats)
  router.post('/generate', async (req, res, next) => {
    try {
      const parsed = reportSchema.parse(req.body);
      const companyId = req.auth.company_id;

      // Calculate time range
      const timeAgo = new Date();
      if (parsed.timeRange === '1h') timeAgo.setHours(timeAgo.getHours() - 1);
      else if (parsed.timeRange === '24h') timeAgo.setDate(timeAgo.getDate() - 1);
      else if (parsed.timeRange === '7d') timeAgo.setDate(timeAgo.getDate() - 7);
      else timeAgo.setDate(timeAgo.getDate() - 30);

      // Fetch real stats
      const [logCount, alertCount, criticalCount] = await Promise.all([
        Log.countDocuments({ company_id: companyId, timestamp: { $gte: timeAgo } }),
        Alert.countDocuments({ company_id: companyId, timestamp: { $gte: timeAgo } }),
        Alert.countDocuments({ company_id: companyId, timestamp: { $gte: timeAgo }, severity: 'critical' })
      ]);

      const report = await Report.create({
        company_id: companyId,
        generatedBy: req.auth.user._id,
        title: parsed.title,
        description: parsed.description,
        timeRange: parsed.timeRange,
        stats: { logCount, alertCount, criticalCount }
      });

      // Log the action
      await logAction({
        companyId: req.auth.company_id,
        userId: req.auth.user._id,
        action: 'REPORT_GENERATED',
        resource: 'Reports',
        resourceId: report._id,
        details: { title: report.title },
        req
      });

      res.status(201).json(report);
    } catch (err) {
      next(err);
    }
  });

  // GET simple report data for frontend to display
  router.get('/:id/data', async (req, res, next) => {
    try {
      const report = await Report.findOne({ _id: req.params.id, company_id: req.auth.company_id });
      if (!report) return res.status(404).json({ error: 'Report not found' });

      // In a real system, we'd store the logs/alerts in a separate collection or link them.
      // For now, we'll re-fetch them based on the report's time range for display.
      const timeAgo = new Date(report.createdAt);
      if (report.timeRange === '1h') timeAgo.setHours(timeAgo.getHours() - 1);
      else if (report.timeRange === '24h') timeAgo.setDate(timeAgo.getDate() - 1);
      else if (report.timeRange === '7d') timeAgo.setDate(timeAgo.getDate() - 7);
      
      const [logs, alerts] = await Promise.all([
        Log.find({ company_id: report.company_id, timestamp: { $gte: timeAgo } }).limit(50).sort({ timestamp: -1 }),
        Alert.find({ company_id: report.company_id, timestamp: { $gte: timeAgo } }).limit(50).sort({ timestamp: -1 })
      ]);

      res.json({ report, logs, alerts });
    } catch (err) {
      next(err);
    }
  });

  return router;
}

module.exports = { reportRoutes };
