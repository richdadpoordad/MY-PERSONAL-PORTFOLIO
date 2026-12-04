import { PrismaClient } from '@prisma/client';

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

const rawDatabaseUrl = process.env.DATABASE_URL?.trim() || '';
const isPlaceholderDatabaseUrl =
  !rawDatabaseUrl ||
  rawDatabaseUrl.includes('YOUR_PASSWORD') ||
  rawDatabaseUrl.includes('ep-example');

export const isDatabaseConfigured = !isPlaceholderDatabaseUrl;

export const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    log: process.env.NODE_ENV === 'development' ? ['error', 'warn'] : ['error'],
  });

if (process.env.NODE_ENV !== 'production') {
  globalForPrisma.prisma = prisma;
}
