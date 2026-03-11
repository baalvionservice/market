
import { NextResponse } from 'next/server';
import { MARKETPLACE_LISTINGS } from '@/lib/api-mock';

export async function GET() {
  return NextResponse.json(MARKETPLACE_LISTINGS);
}
