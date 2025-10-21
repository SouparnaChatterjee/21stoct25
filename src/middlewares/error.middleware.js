const { error: sendError } = require('../utils/response.util');

function errorMiddleware(err, req, res, next) {
  if (process.env.NODE_ENV !== 'production') {
    console.error(err);
  }

  const status = err.status || 500;
  const message = err.message || 'Internal Server Error';
  const errors = err.errors || undefined;

  return sendError(res, { message, status, errors });
}

module.exports = errorMiddleware;
