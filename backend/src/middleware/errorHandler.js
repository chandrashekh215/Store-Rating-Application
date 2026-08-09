/**
 * Centralized error handler middleware.
 * Ensures consistent JSON responses: { success: false, message, errors }
 */
const errorHandler = (err, req, res, next) => {
  console.error(`[Error Handler] ${err.name || 'Error'}: ${err.message}`);
  if (err.stack) {
    console.error(err.stack);
  }

  // Prisma Unique Constraint Error (P2002)
  if (err.code === 'P2002') {
    const target = err.meta?.target || 'Field';
    return res.status(409).json({
      success: false,
      message: `${Array.isArray(target) ? target.join(', ') : target} already exists.`,
      errors: [{ msg: `Duplicate entry for ${Array.isArray(target) ? target.join(', ') : target}` }]
    });
  }

  // Prisma Record Not Found (P2025)
  if (err.code === 'P2025') {
    return res.status(404).json({
      success: false,
      message: 'Requested record was not found.',
      errors: [{ msg: err.meta?.cause || 'Record not found' }]
    });
  }

  const statusCode = err.statusCode || res.statusCode !== 200 ? (res.statusCode || 500) : 500;

  return res.status(statusCode).json({
    success: false,
    message: err.message || 'Internal Server Error',
    errors: err.errors || [{ msg: err.message || 'An unexpected error occurred' }]
  });
};

module.exports = errorHandler;
