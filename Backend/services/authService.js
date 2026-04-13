const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const { User } = require('../models/User');
const { createCompany } = require('./companyService');
const { ensureDefaultRoles, getRoleByKey } = require('./roleService');
const { seedDefaultRules } = require('./seedRuleService');
const { getJwtSecret, TOKEN_COOKIE } = require('../middleware/auth');

function getJwtExpiresIn() {
  return process.env.JWT_EXPIRES_IN || '7d';
}

function buildUserResponse({ user, role }) {
  return {
    id: String(user._id),
    name: user.name || '',
    email: user.email,
    company_id: String(user.company_id),
    role: {
      id: String(role._id),
      roleKey: role.roleKey,
      name: role.name,
      permissionKeys: role.permissionKeys,
    },
  };
}

async function registerCompanyAndUser({ company, user }) {
  const { company: createdCompany } = await createCompany({ name: company.name });
  await ensureDefaultRoles(createdCompany._id);

  const adminRole = await getRoleByKey(createdCompany._id, 'admin');
  if (!adminRole) throw new Error('Failed to create default roles');

  const passwordHash = await bcrypt.hash(user.password, 12);
  const createdUser = await User.create({
    company_id: createdCompany._id,
    roleId: adminRole._id,
    name: user.name,
    email: user.email,
    passwordHash,
  });

  // Automatically seed default rules so the new user has a working flow immediately
  await seedDefaultRules(createdCompany._id, createdUser._id);

  return { createdCompany, createdUser, role: adminRole };
}

async function loginWithEmailPassword({ email, password }) {
  const user = await User.findOne({ email: String(email).toLowerCase() });
  if (!user) return null;
  const ok = await bcrypt.compare(password, user.passwordHash);
  if (!ok) return null;
  return user;
}

function setAuthCookie(res, { userId }) {
  const token = jwt.sign({ userId }, getJwtSecret(), { expiresIn: getJwtExpiresIn() });

  res.cookie(TOKEN_COOKIE, token, {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
  });

  return token;
}

function clearAuthCookie(res) {
  res.clearCookie(TOKEN_COOKIE, { path: '/' });
}

module.exports = {
  registerCompanyAndUser,
  loginWithEmailPassword,
  setAuthCookie,
  clearAuthCookie,
  buildUserResponse,
};

