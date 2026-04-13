const express = require('express');
const mongoose = require('mongoose');
const { z } = require('zod');
const { requireAuth } = require('../middleware/auth');
const { logAction } = require('../services/auditService');

// The collections a user is allowed to query
const ALLOWED_COLLECTIONS = {
  logs: mongoose.model('Log'),
  alerts: mongoose.model('Alert'),
};

const querySchema = z.object({
  collection: z.enum(['logs', 'alerts']),
  pipeline: z.array(z.record(z.any())).min(1),
});

function queryRoutes() {
  const router = express.Router();
  router.use(requireAuth);

  router.post('/aggregate', async (req, res, next) => {
    try {
      const parsed = querySchema.parse(req.body);
      const companyId = req.auth.company_id;

      // Ensure the pipeline is safe and strictly bounded to the user's company
      const safePipeline = [
        { $match: { company_id: companyId } }, // Force filter by tenant
      ];

      // Block dangerous aggregation stages
      const blockedStages = ['$out', '$merge', '$lookup', '$graphLookup'];

      for (const stage of parsed.pipeline) {
        const stageName = Object.keys(stage)[0];
        
        if (blockedStages.includes(stageName)) {
          return res.status(400).json({ error: `Aggregation stage ${stageName} is not permitted.` });
        }

        // Prevent overriding the company_id in $match
        if (stageName === '$match') {
          const matchCondition = { ...stage.$match };
          delete matchCondition.company_id; // Never let the user override the tenant filter
          if (Object.keys(matchCondition).length > 0) {
            safePipeline.push({ $match: matchCondition });
          }
        } else {
          safePipeline.push(stage);
        }
      }

      // Execute safely
      const Model = ALLOWED_COLLECTIONS[parsed.collection];
      const results = await Model.aggregate(safePipeline).exec();

      // Log highly sensitive query executions
      await logAction({
        companyId,
        userId: req.auth.user._id,
        action: 'CUSTOM_QUERY_EXECUTED',
        resource: 'QueryEngine',
        details: { collection: parsed.collection, pipelineLength: parsed.pipeline.length },
        req
      });

      res.json({ success: true, data: results });
    } catch (err) {
      next(err);
    }
  });

  return router;
}

module.exports = { queryRoutes };
