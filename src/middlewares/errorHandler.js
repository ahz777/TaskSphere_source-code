const ApiError = require('../utils/ApiError');

const errorHandler = (err, req, res, next) => {
  if (!(err instanceof ApiError)) {
    const wrapped = new ApiError(
      'Internal server error',
      err.statusCode || err.status || 500,
      process.env.NODE_ENV !== 'production' ? { original: err.message } : undefined
    );
    err = wrapped;
  }

  const status = err.statusCode || 500;

  const payload = {
    message: err.message,
  };

  if (err.details && process.env.NODE_ENV !== 'production') {
    payload.details = err.details;
  }

  res.status(status).json(payload);
};

module.exports = errorHandler;
