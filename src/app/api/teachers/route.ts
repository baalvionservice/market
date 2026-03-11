import { NextResponse } from 'next/server';
import { TEACHERS } from '@/data/mockData';

export async function GET() {
  await new Promise(resolve => setTimeout(resolve, 400));
  return NextResponse.json(TEACHERS);
}
