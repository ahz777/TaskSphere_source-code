const ApiError = require('../utils/ApiError');

module.exports = (err, req, res, next) => {
  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    return next(
      new ApiError('Invalid JSON payload', 400, {
        details: 'Request body contains malformed JSON. Fix formatting and try again.',
      })
    );
  }

  next(err);
};
