import prisma from '../config/prisma.js';

export class PrismaTokenRepository {
  async saveRefreshToken(userId, token) {
    return await prisma.refreshToken.create({
      data: {
        user_id: userId,
        token: token
      }
    });
  }

  async existsRefreshToken(userId, token) {
    const found = await prisma.refreshToken.findFirst({
      where: {
        user_id: userId,
        token: token
      }
    });
    return !!found;
  }

  async deleteRefreshToken(userId, token) {
    await prisma.refreshToken.deleteMany({
      where: {
        user_id: userId,
        token: token
      }
    });
    return true;
  }
}
