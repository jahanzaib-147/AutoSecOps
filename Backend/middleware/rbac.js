function requirePermission(permissionKey) {
  return (req, res, next) => {
    const role = req.auth?.role;
    if (!role) {
      return res.status(401).json({
        error: true,
        code: 'UNAUTHORIZED',
        message: 'Authentication required',
        requestId: req.requestId,
        timestamp: new Date().toISOString(),
      });
    }

    const keys = Array.isArray(role.permissionKeys) ? role.permissionKeys : [];
    if (!keys.includes(permissionKey)) {
      return res.status(403).json({
        error: true,
        code: 'FORBIDDEN',
        message: 'Insufficient permissions',
        requestId: req.requestId,
        timestamp: new Date().toISOString(),
      });
    }

    next();
  };
}

module.exports = { requirePermission };

