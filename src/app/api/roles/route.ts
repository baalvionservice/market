import { NextResponse } from 'next/server';

export async function GET() {
  const roles = [
    { id: 'dev', name: 'Developer', description: 'Builder of systems and protocols.' },
    { id: 'pro', name: 'Professional', description: 'Industry veteran with deep expertise.' },
    { id: 'res', name: 'Researcher', description: 'Analytical mind seeking hidden truths.' },
    { id: 'std', name: 'Student', description: 'Eager mind climbing the knowledge ladder.' },
    { id: 'tch', name: 'Teacher', description: 'Mentor guiding the next generation.' },
    { id: 'oth', name: 'Other', description: 'Unique perspective in the underworld.' },
  ];

  return NextResponse.json(roles);
}