const mongoose = require('mongoose');
const ApiError = require('./ApiError');

const validateObjectId = (id) => {
  if (!mongoose.isValidObjectId(id)) {
    throw new ApiError('Invalid ID format', 400);
  }
};

module.exports = validateObjectId;
