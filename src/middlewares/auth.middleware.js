import { JwtUtil } from '../utils/jwt.util.js';

export const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1]; // Format: Bearer <token>

  if (!token) {
    return res.status(401).json({
      status: false,
      message: 'Access token missing or invalid'
    });
  }

  try {
    const payload = JwtUtil.verifyAccessToken(token);
    req.user = payload; // Inject payload (id, email) ke request
    next();
  } catch (err) {
    return res.status(401).json({
      status: false,
      message: 'Access token missing or invalid'
    });
  }
};
