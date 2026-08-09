/**
 * Role authorization middleware factory.
 * @param {...string} allowedRoles - Allowed roles ('admin', 'normal_user', 'store_owner')
 */
const requireRole = (...allowedRoles) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: 'Authentication required.'
      });
    }

    if (!allowedRoles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        message: `Forbidden. Requires one of the following roles: ${allowedRoles.join(', ')}.`
      });
    }

    next();
  };
};

module.exports = requireRole;
