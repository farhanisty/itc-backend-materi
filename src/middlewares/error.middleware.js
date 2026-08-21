export const errorHandler = (err, req, res, next) => {
  // Ambil statusCode jika ada (misal: 404 dari Service), default ke 500 (Internal Server Error)
  const statusCode = err.statusCode || 500;
  const message = err.message || 'Internal Server Error';

  return res.status(statusCode).json({
    status: false,
    message: message
  });
};
