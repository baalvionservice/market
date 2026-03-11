import { NextResponse } from 'next/server';
import { ALL_CATEGORIES, COUNTRY_MARKETPLACE_CONFIGS } from '@/data/mockData';

export async function GET(request: Request, { params }: { params: Promise<{ country: string }> }) {
  const { country } = await params;
  const countryKey = country.toLowerCase();
  
  // Get config for this country from our unified config registry
  const config = COUNTRY_MARKETPLACE_CONFIGS[countryKey];
  
  if (!config) {
    return NextResponse.json({
      success: false,
      error: "Node not found"
    }, { status: 404 });
  }
  
  const categories = ALL_CATEGORIES.filter(cat => config.categories.includes(cat.id));

  return NextResponse.json({
    success: true,
    data: {
      name: config.country,
      categories: categories,
      nodeStatus: config.status,
      payoutKey: config.payoutKey
    }
  });
}
