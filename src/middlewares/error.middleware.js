export const errorHandler = (err, req, res, next) => {
  const statusCode = err.statusCode || 500;

  // Jika error berasal dari validasi spesifik field (misal: email sudah terdaftar)
  if (err.field) {
    return res.status(statusCode).json({
      status: false,
      errors: [
        {
          field: err.field,
          message: err.message
        }
      ]
    });
  }

  // Generic error message
  return res.status(statusCode).json({
    status: false,
    message: err.message || 'Internal Server Error'
  });
};
