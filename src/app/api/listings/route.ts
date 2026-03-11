import { NextResponse } from 'next/server';
import { MARKETPLACE_PRODUCTS } from '@/data/mockData';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const country = searchParams.get('country');
  const category = searchParams.get('category');
  const query = searchParams.get('q');
  
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 500));

  let filtered = [...MARKETPLACE_PRODUCTS];

  if (country) filtered = filtered.filter(p => p.country.toLowerCase() === country.toLowerCase());
  if (category) filtered = filtered.filter(p => p.category.toLowerCase() === category.toLowerCase());
  
  if (query) {
    const q = query.toLowerCase();
    filtered = filtered.filter(p => 
      p.title.toLowerCase().includes(q) || 
      p.description.toLowerCase().includes(q) ||
      p.seller.toLowerCase().includes(q)
    );
  }

  return NextResponse.json({
    success: true,
    data: filtered,
    meta: {
      total: filtered.length,
      page: 1,
      limit: 20
    }
  });
}