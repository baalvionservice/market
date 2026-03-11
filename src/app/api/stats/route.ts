import { NextResponse } from 'next/server';
import { STATS } from '@/data/mockData';

export async function GET() {
  return NextResponse.json(STATS);
}
