import { NextResponse } from 'next/server';
import { ALL_CATEGORIES, COUNTRY_CONFIGS } from '@/data/mockData';

export async function GET(request: Request, { params }: { params: Promise<{ country: string }> }) {
  const { country } = await params;
  const countryKey = country.toLowerCase();
  
  // Get category IDs for this country, fallback to default set if not found
  const activeCategoryIds = COUNTRY_CONFIGS[countryKey] || ['commodities', 'hotels', 'flights', 'electronics'];
  
  const categories = ALL_CATEGORIES.filter(cat => activeCategoryIds.includes(cat.id));

  return NextResponse.json({
    success: true,
    data: {
      name: country.charAt(0).toUpperCase() + country.slice(1),
      categories: categories,
      nodeStatus: 'OPERATIONAL',
      payoutKey: `PROTO-SEC-${Math.random().toString(36).substr(2, 4).toUpperCase()}-${countryKey.substring(0, 2).toUpperCase()}`
    }
  });
}
