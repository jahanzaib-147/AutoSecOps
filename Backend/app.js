const express = require('express');
const helmet = require('helmet');
const cookieParser = require('cookie-parser');
const rateLimit = require('express-rate-limit');
const cors = require('cors');
const { nanoid } = require('nanoid');

const { errorHandler, notFoundHandler } = require('./middleware/errors');
const { authRoutes } = require('./routes/authRoutes');
const { logRoutes } = require('./routes/logRoutes');
const { companyRoutes } = require('./routes/companyRoutes');
const { dashboardCompatRoutes } = require('./routes/dashboardCompatRoutes');
const { alertCompatRoutes } = require('./routes/alertCompatRoutes');
const { healthRoutes } = require('./routes/healthRoutes');
const { dashboardRoutes } = require('./routes/dashboardRoutes');
const { kpiRoutes } = require('./routes/kpiRoutes');
const { supportRoutes } = require('./routes/supportRoutes');
const { askAiRoutes } = require('./routes/askAiRoutes');
const { ruleRoutes } = require('./routes/ruleRoutes');
const { auditRoutes } = require('./routes/auditRoutes');
const { settingRoutes } = require('./routes/settingRoutes');
const { queryRoutes } = require('./routes/queryRoutes');
const { userRoutes } = require('./routes/userRoutes');
const { reportRoutes } = require('./routes/reportRoutes');
const { dbConnectionRoutes } = require('./routes/dbConnectionRoutes');
const { streamRoutes } = require('./routes/streamRoutes');
const { virusTotalRoutes } = require('./routes/virusTotalRoutes');
const { assetRoutes } = require('./routes/assetRoutes');

function createApp() {
  const app = express();

  app.disable('x-powered-by');
  app.set('trust proxy', 1); // Fixes ERR_ERL_UNEXPECTED_X_FORWARDED_FOR

  app.use((req, res, next) => {
    req.requestId = req.headers['x-request-id'] || `req_${nanoid(12)}`;
    res.setHeader('x-request-id', req.requestId);
    next();
  });

  app.use(helmet());
  app.use(cookieParser());
  app.use(express.json({ limit: '2mb' }));

  app.use(
    cors({
      origin: process.env.CORS_ORIGIN ? process.env.CORS_ORIGIN.split(',') : true,
      credentials: true,
    })
  );

  app.use(
    rateLimit({
      windowMs: 60 * 1000,
      limit: 2000,
      standardHeaders: true,
      legacyHeaders: false,
    })
  );

  app.get('/', (req, res) => res.json({ ok: true, service: 'siem-services' }));

  app.use('/api/health', healthRoutes());
  app.use('/api/auth', authRoutes());
  app.use('/api/companies', companyRoutes());
  app.use('/api/logs', logRoutes());
  app.use('/api/dashboards', dashboardRoutes());
  app.use('/api/kpis', kpiRoutes());
  app.use('/api/support', supportRoutes());
  app.use('/api/askai', askAiRoutes());
  app.use('/api/rules', ruleRoutes());
  app.use('/api/audit', auditRoutes());
  app.use('/api/settings', settingRoutes());
  app.use('/api/query', queryRoutes());
  app.use('/api/users', userRoutes());
  app.use('/api/reports', reportRoutes());
  app.use('/api/stream', streamRoutes());
  app.use('/api/virustotal', virusTotalRoutes());
  app.use('/api/assets', assetRoutes());
  app.use('/api/db-connections', dbConnectionRoutes());

  // Compatibility endpoints (existing mock server routes)
  app.use('/api/dashboard', dashboardCompatRoutes());
  app.use('/api/alerts', alertCompatRoutes());

  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
}

module.exports = { createApp };

