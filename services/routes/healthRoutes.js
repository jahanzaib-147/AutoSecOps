const express = require('express');
const mongoose = require('mongoose');

function healthRoutes() {
  const router = express.Router();
  router.get('/', (req, res) => {
    const dbStatus = mongoose.connection.readyState === 1 ? 'connected' : 'disconnected';
    res.json({
      status: 'ok',
      db: dbStatus,
      timestamp: new Date().toISOString(),
      uptime: process.uptime(),
    });
  });
  return router;
}

module.exports = { healthRoutes };

