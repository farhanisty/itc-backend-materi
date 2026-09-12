import prisma from '../config/prisma.js';

export class PrismaUserRepository {
  async findByEmail(email) {
    return await prisma.user.findUnique({
      where: { email }
    });
  }

  async findById(id) {
    return await prisma.user.findUnique({
      where: { id }
    });
  }

  async create(userData) {
    return await prisma.user.create({
      data: {
        id: userData.id,
        name: userData.name,
        email: userData.email,
        password: userData.password
      }
    });
  }
}
