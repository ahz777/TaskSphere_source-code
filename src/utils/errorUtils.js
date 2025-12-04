const ApiError = require('./ApiError');

exports.cleanMongoValidation = (err) => {
  if (err.name === 'ValidationError') {
    const msg = Object.values(err.errors)[0].message;
    throw new ApiError(msg, 400);
  }
  throw err;
};

exports.handleSqlError = (err) => {
  if (err.name === 'SequelizeDatabaseError') {
    throw new ApiError('SQL error: invalid project data', 500);
  }
  throw err;
};
