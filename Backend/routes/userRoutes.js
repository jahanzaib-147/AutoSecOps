const express = require('express');
const { z } = require('zod');
const bcrypt = require('bcryptjs');

const { User } = require('../models/User');
const { Role } = require('../models/Role');
const { requireAuth } = require('../middleware/auth');
const { requirePermission } = require('../middleware/rbac');
const { logAction } = require('../services/auditService');

const createUserSchema = z.object({
  name: z.string().min(1),
  email: z.string().email(),
  password: z.string().min(6),
  roleKey: z.enum(['admin', 'analyst', 'viewer']), // Map to existing roles
});

function userRoutes() {
  const router = express.Router();

  // All user routes require authentication and admin privileges
  router.use(requireAuth);
  // Optional: Add requirePermission('users:write') if RBAC is strictly enforced. For now, ensure only Admins.

  // Helper middleware to check if user is Admin
  const requireAdmin = (req, res, next) => {
    if (req.auth.role.roleKey !== 'admin') {
      return res.status(403).json({ error: 'Only Administrators can access this endpoint' });
    }
    next();
  };

  // GET all users in the company
  router.get('/', requireAdmin, async (req, res, next) => {
    try {
      const users = await User.find({ company_id: req.auth.company_id })
        .populate('roleId', 'name roleKey')
        .select('-passwordHash') // Never return passwords
        .sort({ createdAt: -1 });
      
      res.json(users);
    } catch (err) {
      next(err);
    }
  });

  // POST create a new analyst/user
  router.post('/create-analyst', requireAdmin, async (req, res, next) => {
    try {
      const parsed = createUserSchema.parse(req.body);

      // Check if user already exists entirely
      const existing = await User.findOne({ email: parsed.email.toLowerCase() });
      if (existing) {
        return res.status(400).json({ error: 'User with this email already exists' });
      }

      // Find the requested role
      const role = await Role.findOne({ company_id: req.auth.company_id, roleKey: parsed.roleKey });
      if (!role) {
        return res.status(400).json({ error: 'Role not found' });
      }

      const passwordHash = await bcrypt.hash(parsed.password, 12);
      
      const newUser = await User.create({
        company_id: req.auth.company_id,
        roleId: role._id,
        name: parsed.name,
        email: parsed.email.toLowerCase(),
        passwordHash,
      });

      // Audit Log
      await logAction({
        companyId: req.auth.company_id,
        userId: req.auth.user._id,
        action: 'USER_CREATED',
        resource: 'Users',
        resourceId: newUser._id,
        details: { email: newUser.email, role: role.roleKey },
        req
      });

      // Remove password before sending info back
      const userObj = newUser.toObject();
      delete userObj.passwordHash;

      res.status(201).json({ success: true, user: userObj });
    } catch (err) {
      next(err);
    }
  });

  return router;
}

module.exports = { userRoutes };
