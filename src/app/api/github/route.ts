import { NextResponse } from 'next/server';
import { getGithubSummary } from '@/lib/github';

export async function GET() {
  const summary = await getGithubSummary();
  return NextResponse.json(summary);
}
