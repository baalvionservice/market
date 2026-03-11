
import { NextResponse } from 'next/server';
import { REGIONS } from '@/lib/api-mock';

export async function GET() {
  return NextResponse.json(REGIONS);
}
