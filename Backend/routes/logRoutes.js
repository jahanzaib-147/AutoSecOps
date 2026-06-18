const express = require('express');
const { z } = require('zod');

const { Log } = require('../models/Log');
const { requireAuth } = require('../middleware/auth');
const { requirePermission } = require('../middleware/rbac');
const { findCompanyByApiKey } = require('../services/companyService');
const { processLogsAgainstRules } = require('../services/ruleEngineService');
const { pushEvent } = require('../services/sseService');
const { autoDiscoverAssets } = require('../services/assetDiscoveryService');
const { checkIncomingIps } = require('../services/soarService');
const geoip = require('geoip-lite');

const ingestSchema = z.object({
  api_key: z.string().min(10),
  logs: z.array(
    z
      .object({
        timestamp: z.union([z.string(), z.number(), z.date()]).optional(),
        severity: z.string().optional(),
        message: z.string().min(1),
        source: z.any().optional(),
        destination: z.any().optional(),
        event: z.any().optional(),
        protocol: z.string().optional(),
        ruleId: z.string().optional(),
        ruleMessage: z.string().optional(),
        tags: z.array(z.string()).optional(),
        correlationId: z.string().optional(),
        rawData: z.any().optional(),
      })
      .passthrough()
  ),
});

function normalizeSeverity(sev) {
  const s = String(sev || '').toLowerCase();
  if (['critical', 'high', 'medium', 'low'].includes(s)) return s;
  return 'low';
}

function parseTimestamp(ts) {
  if (!ts) return new Date();
  if (ts instanceof Date) return ts;
  if (typeof ts === 'number') return new Date(ts);
  const d = new Date(ts);
  if (Number.isNaN(d.getTime())) return new Date();
  return d;
}

function logRoutes() {
  const router = express.Router();

  router.post('/', async (req, res, next) => {
    try {
      const parsed = ingestSchema.parse(req.body);
      const company = await findCompanyByApiKey(parsed.api_key);
      if (!company) {
        console.warn(`[Log Ingestion] FAILED: Invalid API Key used: ${parsed.api_key}`);
        return res.status(401).json({
          error: true,
          code: 'INVALID_API_KEY',
          message: 'Invalid api_key',
          requestId: req.requestId,
          timestamp: new Date().toISOString(),
        });
      }

      const docs = parsed.logs.map((l) => {
        const sourceIp = (l.source?.ip) || req.ip || '';
        const geo = geoip.lookup(sourceIp);
        const isPrivate = /^(10\.|192\.168\.|172\.(1[6-9]|2[0-9]|3[01])\.|127\.)/.test(sourceIp);
        const enrichedSource = {
          ...(l.source || { ip: sourceIp }),
          country: geo?.country || (isPrivate ? 'LAN' : 'Unknown'),
          city: geo?.city || (isPrivate ? (l.source?.hostname || sourceIp) : 'Unknown'),
        };
        // normalize event object and ensure numeric id when present
        const eventObj = (l.event && typeof l.event === 'object') ? { ...l.event } : {};
        if (eventObj.id != null) {
          const parsedId = Number(eventObj.id);
          if (!Number.isNaN(parsedId)) eventObj.id = parsedId;
        }

        return {
        company_id: company._id,
        timestamp: parseTimestamp(l.timestamp),
        severity: normalizeSeverity(l.severity),
        message: l.message || 'System Event (No description provided)',
        source: enrichedSource,
        destination: l.destination || {},
        event: eventObj,
        protocol: l.protocol,
        ruleId: l.ruleId,
        ruleMessage: l.ruleMessage,
        tags: l.tags || [],
        correlationId: l.correlationId,
        rawData: l.rawData ?? l,
        ingestedAt: new Date(),
        };
      });

      console.log(`[Log Ingestion] SUCCESS: Storing ${docs.length} logs for ${company.name}`);
      const result = await Log.insertMany(docs, { ordered: false });
      const insertedCount = Array.isArray(result) ? result.length : (result && result.insertedCount) || docs.length;

      // Prefer the documents returned by insertMany (they include _id). Fall back to original docs.
      const insertedDocs = Array.isArray(result) && result.length ? result : docs;

      // Push new logs to SSE clients using inserted documents (have _id)
      insertedDocs.forEach(doc => pushEvent(company._id, 'log', {
        _id: doc._id,
        timestamp: doc.timestamp,
        severity: doc.severity,
        message: doc.message,
        source: doc.source,
        destination: doc.destination,
        event: doc.event,
      }));

      // Fire-and-forget: Pass to async Rule Engine for Alert generation using inserted docs
      processLogsAgainstRules(company._id, insertedDocs).catch(err => console.error('[Rule Engine Hand-off Error]', err));

      // Fire-and-forget: Scan logs for new assets
      autoDiscoverAssets(company._id, insertedDocs).catch(err => console.error('[Asset Auto-Discovery Error]', err));

      // Fire-and-forget: Scan logs for malicious IPs via threat intel checks
      checkIncomingIps(company._id, insertedDocs).catch(err => console.error('[SOAR IP Scan Error]', err));

      res.status(201).json({ success: true, inserted: insertedCount });
    } catch (err) {
      console.error('[Log Ingestion Error]', err);
      next(err);
    }
  });

  router.get('/', requireAuth, requirePermission('logs:read'), async (req, res, next) => {
    try {
      const page     = Math.max(1, Number(req.query.page || 1));
      const limit    = Math.min(100, Math.max(1, Number(req.query.limit || 10)));
      const search   = String(req.query.search || '').trim();
      const source   = String(req.query.source || '').trim();
      const severity = String(req.query.severity || '').trim().toLowerCase();
      const range    = String(req.query.range || '24h').trim();

      // Time range filter
      const hours = range === '7d' ? 168 : range === '30d' ? 720 : range === '1h' ? 1 : 24;
      const since = new Date(Date.now() - hours * 3600 * 1000);

      const q = { company_id: req.auth.company_id, timestamp: { $gte: since } };
      if (severity && severity !== 'all') q.severity = severity;
      if (source)   q['source.ip'] = { $regex: source, $options: 'i' };
      if (search)   q.$or = [
        { message:          { $regex: search, $options: 'i' } },
        { 'event.type':     { $regex: search, $options: 'i' } },
        { 'event.category': { $regex: search, $options: 'i' } },
        { protocol:         { $regex: search, $options: 'i' } },
        { tags:             { $regex: search, $options: 'i' } },
        { 'source.hostname':{ $regex: search, $options: 'i' } },
        { 'source.ip':      { $regex: search, $options: 'i' } },
      ];

      const total = await Log.countDocuments(q);
      const data  = await Log.find(q)
        .sort({ timestamp: -1 })
        .skip((page - 1) * limit)
        .limit(limit)
        .lean();

      res.json({ data, total, page, pageSize: limit, totalPages: Math.ceil(total / limit) });
    } catch (err) {
      next(err);
    }
  });

  // GET /api/logs/timeline?range=24h
  router.get('/timeline', requireAuth, requirePermission('logs:read'), async (req, res, next) => {
    try {
      const hours = req.query.range === '7d' ? 168 : req.query.range === '30d' ? 720 : 24;
      const since = new Date(Date.now() - hours * 3600 * 1000);

      const rows = await Log.aggregate([
        { $match: { company_id: req.auth.company_id, timestamp: { $gte: since } } },
        { $group: {
          _id: { y: { $year: '$timestamp' }, m: { $month: '$timestamp' }, d: { $dayOfMonth: '$timestamp' }, h: { $hour: '$timestamp' } },
          volume: { $sum: 1 },
        }},
        { $sort: { '_id.y': 1, '_id.m': 1, '_id.d': 1, '_id.h': 1 } },
      ]);

      const byKey = new Map(rows.map(r => [`${r._id.y}-${r._id.m}-${r._id.d}-${r._id.h}`, r.volume]));
      const now = new Date();
      const points = [];
      for (let i = hours - 1; i >= 0; i--) {
        const t = new Date(now.getTime() - i * 3600 * 1000);
        t.setMinutes(0, 0, 0);
        const key = `${t.getFullYear()}-${t.getMonth() + 1}-${t.getDate()}-${t.getHours()}`;
        points.push({ time: `${String(t.getHours()).padStart(2,'0')}:00`, volume: byKey.get(key) || 0 });
      }
      res.json({ data: points });
    } catch (err) { next(err); }
  });

  // GET /api/logs/severity?range=24h
  router.get('/severity', requireAuth, requirePermission('logs:read'), async (req, res, next) => {
    try {
      const hours = req.query.range === '7d' ? 168 : req.query.range === '30d' ? 720 : 24;
      const since = new Date(Date.now() - hours * 3600 * 1000);

      const rows = await Log.aggregate([
        { $match: { company_id: req.auth.company_id, timestamp: { $gte: since } } },
        { $group: { _id: '$severity', count: { $sum: 1 } } },
      ]);

      const by = Object.fromEntries(rows.map(r => [r._id, r.count]));
      const total = rows.reduce((s, r) => s + r.count, 0);
      res.json({
        data: {
          critical: by.critical || 0,
          high: by.high || 0,
          medium: by.medium || 0,
          low: by.low || 0,
          total,
        }
      });
    } catch (err) { next(err); }
  });

  router.get('/:id', requireAuth, requirePermission('logs:read'), async (req, res, next) => {
    try {
      const log = await Log.findOne({ _id: req.params.id, company_id: req.auth.company_id }).lean();
      if (!log) {
        return res.status(404).json({ error: true, code: 'NOT_FOUND', message: 'Log not found' });
      }
      res.json(log);
    } catch (err) {
      next(err);
    }
  });

  return router;
}

module.exports = { logRoutes };

