const express = require('express');
const { z } = require('zod');
const { requireAuth } = require('../middleware/auth');
const { DatabaseConnection } = require('../models/DatabaseConnection');
const dbConnectionService = require('../services/dbConnectionService');

const connectionSchema = z.object({
  name: z.string().min(1),
  type: z.enum(['postgresql', 'mysql', 'mongodb', 'mssql', 'oracle']),
  host: z.string().min(1),
  port: z.union([z.number(), z.string()]).transform(val => parseInt(String(val))),
  database: z.string().min(1),
  username: z.string().optional(),
  password: z.string().optional(),
  ssl: z.boolean().default(false),
  importedTables: z.array(z.string()).optional()
});

function dbConnectionRoutes() {
  const router = express.Router();
  router.use(requireAuth);

  // GET /api/db-connections - List all connections for current company
  router.get('/', async (req, res, next) => {
    try {
      const items = await DatabaseConnection.find({ company_id: req.auth.company_id })
        .sort({ createdAt: -1 })
        .lean();
      
      // Exclude password from output
      const sanitizedItems = items.map(item => {
        const { password, ...rest } = item;
        return rest;
      });

      res.json({ success: true, data: sanitizedItems });
    } catch (err) {
      next(err);
    }
  });

  // POST /api/db-connections - Create or Update a connection
  router.post('/', async (req, res, next) => {
    try {
      const parsed = connectionSchema.parse(req.body);
      
      // Check if update by ID is requested (if id is passed in body)
      const connectionId = req.body.id || req.body._id;
      
      let doc;
      if (connectionId) {
        doc = await DatabaseConnection.findOne({ _id: connectionId, company_id: req.auth.company_id });
        if (!doc) {
          return res.status(404).json({ error: true, message: 'Connection not found.' });
        }
        // Update fields
        Object.assign(doc, parsed);
        if (req.body.importedTables) doc.importedTables = req.body.importedTables;
      } else {
        // Create new
        doc = new DatabaseConnection({
          ...parsed,
          company_id: req.auth.company_id,
        });
      }

      await doc.save();
      
      // Exclude password in response
      const sanitized = doc.toObject();
      delete sanitized.password;

      res.status(201).json({ success: true, data: sanitized });
    } catch (err) {
      next(err);
    }
  });

  // POST /api/db-connections/test - Test connection parameters before saving
  router.post('/test', async (req, res, next) => {
    try {
      const testData = {
        type: req.body.type,
        host: req.body.host,
        port: parseInt(req.body.port),
        database: req.body.database,
        username: req.body.username,
        password: req.body.password,
        ssl: !!req.body.ssl
      };

      console.log(`[DB Test] Testing parameters dynamically for: ${testData.type}://${testData.host}:${testData.port}/${testData.database}`);
      await dbConnectionService.testConnection(testData);
      
      let tables = [];
      try {
        tables = await dbConnectionService.getTablesAndCollections(testData);
      } catch (tableErr) {
        console.warn('[DB Test] Table inspection warning:', tableErr.message);
      }

      res.json({ success: true, message: 'Database handshake successful!', tables });
    } catch (err) {
      console.error('[DB Test] Handshake failed:', err.message);
      res.status(400).json({ error: true, message: err.message });
    }
  });

  // GET /api/db-connections/:id/tables - Inspect tables/collections schema dynamically
  router.get('/:id/tables', async (req, res, next) => {
    try {
      const conn = await DatabaseConnection.findOne({ _id: req.params.id, company_id: req.auth.company_id });
      if (!conn) {
        return res.status(404).json({ error: true, message: 'Connection not found.' });
      }

      const tables = await dbConnectionService.getTablesAndCollections(conn);
      res.json({ success: true, data: tables });
    } catch (err) {
      console.error('[DB Schema] Table inspection failed:', err.message);
      res.status(400).json({ error: true, message: err.message });
    }
  });

  // DELETE /api/db-connections/:id - Delete a connection
  router.delete('/:id', async (req, res, next) => {
    try {
      const result = await DatabaseConnection.deleteOne({ _id: req.params.id, company_id: req.auth.company_id });
      if (result.deletedCount === 0) {
        return res.status(404).json({ error: true, message: 'Connection not found.' });
      }
      res.json({ success: true, message: 'Connection removed successfully.' });
    } catch (err) {
      next(err);
    }
  });

  // POST /api/db-connections/:id/sync - Manually trigger sync logs from connection
  router.post('/:id/sync', async (req, res, next) => {
    try {
      const conn = await DatabaseConnection.findOne({ _id: req.params.id, company_id: req.auth.company_id });
      if (!conn) {
        return res.status(404).json({ error: true, message: 'Connection not found.' });
      }

      // Sync logs now in background
      dbConnectionService.syncLogsFromConnection(conn)
        .catch(err => console.error('[DB Sync Manual] Error syncing logs:', err));

      res.json({ success: true, message: 'Synchronization process triggered successfully.' });
    } catch (err) {
      next(err);
    }
  });

  return router;
}

module.exports = { dbConnectionRoutes };
