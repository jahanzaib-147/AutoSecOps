const express = require('express');
const { z } = require('zod');

const { requireAuth } = require('../middleware/auth');
const { Role } = require('../models/Role');
const { User } = require('../models/User');
const {
  registerCompanyAndUser,
  loginWithEmailPassword,
  setAuthCookie,
  clearAuthCookie,
  buildUserResponse,
} = require('../services/authService');

const registerSchema = z.object({
  company: z.object({
    name: z.string().min(2),
  }),
  user: z.object({
    name: z.string().min(1),
    email: z.string().email(),
    password: z.string().min(6),
  }),
});

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
});

function authRoutes() {
  const router = express.Router();

  router.post('/register', async (req, res, next) => {
    try {
      const parsed = registerSchema.parse(req.body);
      const { createdCompany, createdUser, role } = await registerCompanyAndUser(parsed);

      setAuthCookie(res, { userId: createdUser._id });

      res.status(201).json({
        company: { id: String(createdCompany._id), name: createdCompany.name },
        user: buildUserResponse({ user: createdUser, role }),
      });
    } catch (err) {
      next(err);
    }
  });

  router.post('/login', async (req, res, next) => {
    try {
      const parsed = loginSchema.parse(req.body);
      const user = await loginWithEmailPassword(parsed);
      if (!user) {
        return res.status(401).json({
          error: true,
          code: 'INVALID_CREDENTIALS',
          message: 'Invalid email or password',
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

      await User.updateOne({ _id: user._id }, { $set: { lastLoginAt: new Date() } });

      setAuthCookie(res, { userId: user._id });
      res.json({ user: buildUserResponse({ user, role }) });
    } catch (err) {
      next(err);
    }
  });

  router.post('/logout', (req, res) => {
    clearAuthCookie(res);
    res.json({ success: true });
  });

  router.get('/me', requireAuth, (req, res) => {
    const { user, role, company_id } = req.auth;
    res.json({
      user: {
        id: String(user._id),
        name: user.name || '',
        email: user.email,
        company_id: String(company_id),
        role: {
          id: String(role._id),
          roleKey: role.roleKey,
          name: role.name,
          permissionKeys: role.permissionKeys,
        },
      },
    });
  });

  return router;
}

module.exports = { authRoutes };

