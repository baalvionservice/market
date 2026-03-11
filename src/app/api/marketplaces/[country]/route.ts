import { NextResponse } from 'next/server';
import { REGIONS, COUNTRY_CATEGORIES } from '@/data/mockData';

export async function GET(request: Request, { params }: { params: Promise<{ country: string }> }) {
  const { country } = await params;
  
  // Simulate database search for country-region mapping
  const region = REGIONS.find(r => r.countries.some(c => c.toLowerCase() === country.toLowerCase()));

  if (!region) {
    return NextResponse.json({ success: false, error: 'Geographic node not found' }, { status: 404 });
  }

  return NextResponse.json({
    success: true,
    data: {
      name: country.charAt(0).toUpperCase() + country.slice(1),
      region: region.name,
      regionId: region.id,
      categories: COUNTRY_CATEGORIES,
      activeNodes: Math.floor(Math.random() * 10) + 5
    }
  });
}
