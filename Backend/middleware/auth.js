const jwt = require('jsonwebtoken');
const { User } = require('../models/User');
const { Role } = require('../models/Role');

const TOKEN_COOKIE = 'siem_token';

function getJwtSecret() {
  const secret = process.env.JWT_SECRET;
  if (!secret) throw new Error('Missing required env var: JWT_SECRET');
  return secret;
}

async function requireAuth(req, res, next) {
  try {
    const token = req.cookies?.[TOKEN_COOKIE];
    if (!token) {
      return res.status(401).json({
        error: true,
        code: 'UNAUTHORIZED',
        message: 'Authentication required',
        requestId: req.requestId,
        timestamp: new Date().toISOString(),
      });
    }

    const payload = jwt.verify(token, getJwtSecret());
    const user = await User.findById(payload.userId).lean();
    if (!user) {
      return res.status(401).json({
        error: true,
        code: 'UNAUTHORIZED',
        message: 'Invalid session',
        requestId: req.requestId,
        timestamp: new Date().toISOString(),
      });
    }

    const role = await Role.findById(user.roleId).lean();
    if (!role) {
      return res.status(401).json({
        error: true,
        code: 'UNAUTHORIZED',
        message: 'Role not found',
        requestId: req.requestId,
        timestamp: new Date().toISOString(),
      });
    }

    req.auth = {
      user,
      role,
      company_id: user.company_id,
    };
    next();
  } catch (err) {
    err.statusCode = 401;
    err.code = 'UNAUTHORIZED';
    err.publicMessage = 'Invalid or expired token';
    next(err);
  }
}

module.exports = { requireAuth, TOKEN_COOKIE, getJwtSecret };

