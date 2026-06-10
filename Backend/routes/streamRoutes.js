const express = require('express');
const { requireAuth } = require('../middleware/auth');
const { addClient, removeClient } = require('../services/sseService');

function streamRoutes() {
  const router = express.Router();

  router.get('/', requireAuth, (req, res) => {
    res.setHeader('Content-Type', 'text/event-stream');
    res.setHeader('Cache-Control', 'no-cache');
    res.setHeader('Connection', 'keep-alive');
    res.setHeader('X-Accel-Buffering', 'no'); // disable nginx buffering
    res.flushHeaders();

    // Send initial heartbeat
    res.write('event: connected\ndata: {"status":"ok"}\n\n');

    const companyId = req.auth.company_id;
    addClient(companyId, res);

    // Heartbeat every 25s to keep connection alive
    const heartbeat = setInterval(() => {
      try {
        res.write(':heartbeat\n\n');
      } catch (_) {
        clearInterval(heartbeat);
      }
    }, 25000);

    req.on('close', () => {
      clearInterval(heartbeat);
      removeClient(companyId, res);
    });
  });

  return router;
}

module.exports = { streamRoutes };
