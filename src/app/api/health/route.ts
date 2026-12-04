import { NextResponse } from 'next/server';
import { isDatabaseConfigured, prisma } from '@/lib/db';

export async function GET() {
  let dbStatus: 'connected' | 'unconfigured' | 'unreachable' = 'unconfigured';

  if (isDatabaseConfigured) {
    try {
      await prisma.$queryRaw`SELECT 1`;
      dbStatus = 'connected';
    } catch {
      dbStatus = 'unreachable';
    }
  }

  return NextResponse.json({
    status: 'ok',
    database: dbStatus,
    timestamp: new Date().toISOString(),
  });
}
