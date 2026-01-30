const ApiResponse = require('../utils/apiResponse');

/**
 * Global Error Handling Middleware
 * Catches all errors and returns standardized error responses
 */

/**
 * Handle Mongoose CastError (Invalid ObjectId)
 */
const handleCastError = (err) => {
  return {
    statusCode: 400,
    message: `Invalid ${err.path}: ${err.value}`,
  };
};

/**
 * Handle Mongoose Validation Error
 */
const handleValidationError = (err) => {
  const errors = Object.values(err.errors).map((error) => ({
    field: error.path,
    message: error.message,
  }));
  
  return {
    statusCode: 400,
    message: 'Validation Error',
    errors,
  };
};

/**
 * Handle Mongoose Duplicate Key Error
 */
const handleDuplicateKeyError = (err) => {
  const field = Object.keys(err.keyValue)[0];
  const value = err.keyValue[field];
  
  return {
    statusCode: 409,
    message: `Duplicate value for ${field}: ${value}. Please use another value.`,
  };
};

/**
 * Main Error Handler Middleware
 */
const errorHandler = (err, req, res, next) => {
  let error = { ...err };
  error.message = err.message;

  // Log error for debugging (in development)
  if (process.env.NODE_ENV === 'development') {
    console.error('🔴 Error:', err);
  }

  // Mongoose CastError (Invalid ObjectId)
  if (err.name === 'CastError') {
    const castError = handleCastError(err);
    return ApiResponse.error(res, castError.statusCode, castError.message);
  }

  // Mongoose Validation Error
  if (err.name === 'ValidationError') {
    const validationError = handleValidationError(err);
    return ApiResponse.error(
      res,
      validationError.statusCode,
      validationError.message,
      validationError.errors
    );
  }

  // Mongoose Duplicate Key Error
  if (err.code === 11000) {
    const duplicateError = handleDuplicateKeyError(err);
    return ApiResponse.error(res, duplicateError.statusCode, duplicateError.message);
  }

  // JWT Errors (if you add authentication later)
  if (err.name === 'JsonWebTokenError') {
    return ApiResponse.error(res, 401, 'Invalid token. Please login again.');
  }

  if (err.name === 'TokenExpiredError') {
    return ApiResponse.error(res, 401, 'Token expired. Please login again.');
  }

  // Default error response
  const statusCode = err.statusCode || 500;
  const message = err.message || 'Internal Server Error';

  return ApiResponse.error(res, statusCode, message);
};

/**
 * 404 Not Found Handler
 * Catches all undefined routes
 */
const notFoundHandler = (req, res, next) => {
  const message = `Route ${req.originalUrl} not found`;
  return ApiResponse.error(res, 404, message);
};

module.exports = {
  errorHandler,
  notFoundHandler,
};
