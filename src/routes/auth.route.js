import { Router } from 'express';
import { PrismaUserRepository } from '../repositories/prisma-user.repository.js';
import { PrismaTokenRepository } from '../repositories/prisma-token.repository.js';
import { AuthService } from '../services/auth.service.js';
import { AuthController } from '../controllers/auth.controller.js';
import { authenticateToken } from '../middlewares/auth.middleware.js';

const router = Router();

const userRepository = new PrismaUserRepository();
const tokenRepository = new PrismaTokenRepository();
const authService = new AuthService(userRepository, tokenRepository);
const authController = new AuthController(authService);

router.post('/register', authController.register);
router.post('/login', authController.login);
router.post('/refresh-token', authController.refreshToken);
router.post('/logout', authenticateToken, authController.logout);

export default router;
