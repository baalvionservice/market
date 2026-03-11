import { NextResponse } from 'next/server';

export async function GET() {
  const regions = [
    { id: 'eap', name: 'East Asia & Pacific', icon: '🌏' },
    { id: 'eca', name: 'Europe & Central Asia', icon: '🌍' },
    { id: 'lac', name: 'Latin America & Caribbean', icon: '🌎' },
    { id: 'mena', name: 'Middle East & North Africa', icon: '🕌' },
    { id: 'na', name: 'North America', icon: '🗽' },
    { id: 'sa', name: 'South Asia', icon: '🌿' },
    { id: 'ssa', name: 'Sub-Saharan Africa', icon: '🌍' },
  ];

  return NextResponse.json(regions);
}