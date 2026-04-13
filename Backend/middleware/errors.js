function notFoundHandler(req, res) {
  res.status(404).json({
    error: true,
    code: 'NOT_FOUND',
    message: 'Endpoint not found',
    path: req.path,
    method: req.method,
    requestId: req.requestId,
    timestamp: new Date().toISOString(),
  });
}

// eslint-disable-next-line no-unused-vars
function errorHandler(err, req, res, next) {
  const status = err.statusCode && Number.isInteger(err.statusCode) ? err.statusCode : 500;

  res.status(status).json({
    error: true,
    code: err.code || (status === 500 ? 'INTERNAL_SERVER_ERROR' : 'REQUEST_ERROR'),
    message: err.publicMessage || err.message || 'Unexpected error',
    requestId: req.requestId,
    timestamp: new Date().toISOString(),
  });
}

module.exports = { notFoundHandler, errorHandler };

