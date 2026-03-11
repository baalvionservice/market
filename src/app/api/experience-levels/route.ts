import { NextResponse } from 'next/server';

export async function GET() {
  const levels = [
    { id: 'beg', name: 'Beginner', val: 1 },
    { id: 'int', name: 'Intermediate', val: 2 },
    { id: 'adv', name: 'Advanced', val: 3 },
    { id: 'exp', name: 'Expert', val: 4 },
  ];

  return NextResponse.json(levels);
}