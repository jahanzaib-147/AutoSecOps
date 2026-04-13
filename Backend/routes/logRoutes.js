const express = require('express');
const { z } = require('zod');

const { Log } = require('../models/Log');
const { requireAuth } = require('../middleware/auth');
const { findCompanyByApiKey } = require('../services/companyService');
const { processLogsAgainstRules } = require('../services/ruleEngineService');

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

      const docs = parsed.logs.map((l) => ({
        company_id: company._id,
        timestamp: parseTimestamp(l.timestamp),
        severity: normalizeSeverity(l.severity),
        message: l.message || 'System Event (No description provided)',
        source: l.source || { ip: req.ip },
        destination: l.destination || {},
        event: l.event || {},
        protocol: l.protocol,
        ruleId: l.ruleId,
        ruleMessage: l.ruleMessage,
        tags: l.tags || [],
        correlationId: l.correlationId,
        rawData: l.rawData ?? l,
        ingestedAt: new Date(),
      }));

      console.log(`[Log Ingestion] SUCCESS: Storing ${docs.length} logs for ${company.name}`);
      const result = await Log.insertMany(docs, { ordered: false });
      const insertedCount = result.length || result.insertedCount || docs.length;
      
      // Fire-and-forget: Pass to async Rule Engine for Alert generation
      processLogsAgainstRules(company._id, docs).catch(err => console.error('[Rule Engine Hand-off Error]', err));

      res.status(201).json({ success: true, inserted: insertedCount });
    } catch (err) {
      console.error('[Log Ingestion Error]', err);
      next(err);
    }
  });

  router.get('/', requireAuth, async (req, res, next) => {
    try {
      const page = Math.max(1, Number(req.query.page || 1));
      const limit = Math.min(100, Math.max(1, Number(req.query.limit || 10)));
      const search = String(req.query.search || '').trim();
      const source = String(req.query.source || '').trim();
      const severity = String(req.query.severity || '').trim().toLowerCase();

      const q = { company_id: req.auth.company_id };
      if (severity && severity !== 'all') q.severity = severity;
      if (source) q['source.ip'] = source;
      if (search) q.$or = [{ message: { $regex: search, $options: 'i' } }, { 'event.type': { $regex: search, $options: 'i' } }];

      const total = await Log.countDocuments(q);
      const data = await Log.find(q)
        .sort({ timestamp: -1 })
        .skip((page - 1) * limit)
        .limit(limit)
        .lean();

      res.json({
        data,
        total,
        page,
        pageSize: limit,
        totalPages: Math.ceil(total / limit),
      });
    } catch (err) {
      next(err);
    }
  });

  router.get('/:id', requireAuth, async (req, res, next) => {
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

