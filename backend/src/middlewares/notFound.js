const ApiError = require("../utils/apiError");

function notFound(req, _res, next) {
  next(new ApiError(`Route not found: ${req.originalUrl}`, 404));
}

module.exports = notFound;

