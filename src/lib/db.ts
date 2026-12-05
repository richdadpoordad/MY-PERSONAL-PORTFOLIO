import { PrismaClient } from '@prisma/client';

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

const rawDatabaseUrl = process.env.DATABASE_URL?.trim() || '';
const hasValidProtocol =
  rawDatabaseUrl.startsWith('postgresql://') || rawDatabaseUrl.startsWith('postgres://');
const isPlaceholderDatabaseUrl =
  !rawDatabaseUrl ||
  !hasValidProtocol ||
  rawDatabaseUrl.includes('YOUR_PASSWORD') ||
  rawDatabaseUrl.includes('ep-example') ||
  rawDatabaseUrl.includes('USER:PASSWORD');

export const isDatabaseConfigured = !isPlaceholderDatabaseUrl;

function getPrismaClient(): PrismaClient {
  if (!globalForPrisma.prisma) {
    globalForPrisma.prisma = new PrismaClient({
      log: process.env.NODE_ENV === 'development' ? ['error', 'warn'] : ['error'],
    });
  }
  return globalForPrisma.prisma;
}

// Lazy proxy ensures PrismaClient is never instantiated when DATABASE_URL is unset or invalid.
export const prisma = new Proxy({} as PrismaClient, {
  get(_target, prop, receiver) {
    const client = getPrismaClient();
    const value = Reflect.get(client, prop, receiver);
    return typeof value === 'function' ? value.bind(client) : value;
  },
});
