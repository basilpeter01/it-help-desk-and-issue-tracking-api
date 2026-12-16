function errorHandler(err, req, res, next) {
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({
      success: false,
      error: {
        message: 'Invalid JSON payload',
        statusCode: 400
      }
    });
  }

  const statusCode = err.statusCode || 500;
  const response = {
    success: false,
    error: {
      message: err.message || 'Internal Server Error',
      statusCode
    }
  };

  if (err.details) {
    response.error.details = err.details;
  }

  if (statusCode >= 500) {
    console.error(err);
  }

  return res.status(statusCode).json(response);
}

module.exports = errorHandler;

