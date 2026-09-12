import { PasswordUtil } from '../utils/password.util.js';
import { JwtUtil } from '../utils/jwt.util.js';
import { randomUUID } from 'node:crypto';

export class AuthService {
  constructor(userRepository, tokenRepository) {
    this.userRepository = userRepository;
    this.tokenRepository = tokenRepository;
  }

  async register(dto) {
    const existingUser = await this.userRepository.findByEmail(dto.email);
    if (existingUser) {
      const error = new Error('email already registered');
      error.statusCode = 400;
      error.field = 'email';
      throw error;
    }

    const hashedPassword = await PasswordUtil.hash(dto.password);

    const user = await this.userRepository.create({
      id: randomUUID(),
      name: dto.name,
      email: dto.email,
      password: hashedPassword
    });

    return {
      id: user.id,
      name: user.name,
      email: user.email,
      created_at: user.created_at
    };
  }

  async login(dto) {
    const user = await this.userRepository.findByEmail(dto.email);
    if (!user) {
      const error = new Error('Invalid email or password');
      error.statusCode = 401;
      throw error;
    }

    const isPasswordValid = await PasswordUtil.compare(dto.password, user.password);
    if (!isPasswordValid) {
      const error = new Error('Invalid email or password');
      error.statusCode = 401;
      throw error;
    }

    const payload = { id: user.id, email: user.email };
    const accessToken = JwtUtil.generateAccessToken(payload);
    const refreshToken = JwtUtil.generateRefreshToken(payload);

    await this.tokenRepository.saveRefreshToken(user.id, refreshToken);

    return {
      user: {
        id: user.id,
        name: user.name,
        email: user.email
      },
      accessToken,
      refreshToken
    };
  }

  async refreshToken(token) {
    if (!token) {
      const error = new Error('Refresh token is required');
      error.statusCode = 400;
      throw error;
    }

    let payload;
    try {
      payload = JwtUtil.verifyRefreshToken(token);
    } catch (err) {
      const error = new Error('Invalid or expired refresh token');
      error.statusCode = 403;
      throw error;
    }

    const isTokenValid = await this.tokenRepository.existsRefreshToken(payload.id, token);
    if (!isTokenValid) {
      const error = new Error('Refresh token has been revoked');
      error.statusCode = 403;
      throw error;
    }

    const newAccessToken = JwtUtil.generateAccessToken({
      id: payload.id,
      email: payload.email
    });

    return { accessToken: newAccessToken };
  }

  async logout(userId, token) {
    await this.tokenRepository.deleteRefreshToken(userId, token);
    return true;
  }
}
