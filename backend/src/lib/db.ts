import { PrismaClient } from '@prisma/client';

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

export const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    log: ['query'],
  });

// Just to make sure that we're using the same instance of the Prisma client across hot reloads
if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma;
