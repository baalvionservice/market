import { NextResponse } from 'next/server';
import { ALL_CATEGORIES, COUNTRY_MARKETPLACE_CONFIGS } from '@/data/mockData';

export async function GET(request: Request, { params }: { params: Promise<{ country: string }> }) {
  const resolvedParams = await params;
  const countryKey = resolvedParams.country.toLowerCase();
  
  // Get config for this country from our dynamic unified config registry
  const config = COUNTRY_MARKETPLACE_CONFIGS[countryKey];
  
  if (!config) {
    return NextResponse.json({
      success: false,
      error: "Node not found in registry"
    }, { status: 404 });
  }
  
  // Dynamically map category IDs to full category objects
  const categories = ALL_CATEGORIES.filter(cat => 
    config.categories.includes(cat.id) && cat.status !== 'disabled'
  );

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