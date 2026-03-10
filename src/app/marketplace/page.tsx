"use client"

import { PRODUCTS } from "@/lib/mock-data"
import { Navbar } from "@/components/layout/navbar"
import { NexusCard, NexusBadge } from "@/components/ui/nexus-card"
import { NexusButton } from "@/components/ui/nexus-button"
import { Search, Filter, Star, ShoppingCart } from "lucide-react"

export default function MarketplaceHome() {
  const categories = ['All Items', 'Software', 'Hardware', 'Bandwidth', 'Access'];
  const featuredProducts = PRODUCTS.slice(0, 16);

  return (
    <div className="min-h-screen bg-background font-body">
      <Navbar />
      
      <main className="container mx-auto pt-44 pb-32 px-8 max-w-7xl">
        <header className="mb-20 text-center">
          <NexusBadge variant="default" className="mb-6">Global Catalog</NexusBadge>
          <h1 className="text-5xl font-bold mb-6 text-gray-900">Marketplace</h1>
          <p className="text-gray-500 text-xl max-w-2xl mx-auto font-medium leading-relaxed">
            Discover a curated collection of professional digital assets.
          </p>
        </header>

        {/* Filters */}
        <div className="flex flex-col lg:flex-row gap-10 mb-20 items-start lg:items-center">
          <div className="flex-1 flex flex-wrap gap-4">
            {categories.map(cat => (
              <button key={cat} className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all ${
                cat === 'All Items' ? 'bg-blue-600 text-white shadow-md' : 'bg-white border border-gray-200 text-gray-600 hover:border-blue-200 hover:text-blue-600'
              }`}>
                {cat}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-5 w-full lg:w-auto">
            <div className="flex items-center bg-white border border-gray-200 px-6 py-3 rounded-full gap-4 flex-1 lg:flex-initial shadow-sm">
              <Search className="w-4 h-4 text-gray-400" />
              <input className="bg-transparent border-none outline-none text-sm w-full lg:w-56 font-medium placeholder:text-gray-300" placeholder="Search assets..." />
            </div>
            <NexusButton variant="outline" size="md">
              <Filter className="w-4 h-4 mr-2" /> Sort
            </NexusButton>
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {featuredProducts.map((product) => (
            <NexusCard key={product.id} variant="product" className="p-0 apple-card-hover border-none">
              <div className="relative h-64 bg-gray-50">
                <img 
                  src={product.image_url} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                />
              </div>
              <div className="p-10">
                <div className="text-[11px] font-bold text-blue-600 mb-2 uppercase tracking-widest">{product.category}</div>
                <h4 className="text-xl font-bold mb-4 text-gray-900 leading-tight">{product.name}</h4>
                
                <div className="flex items-center gap-2 mb-10 text-gray-400">
                   <Star className="w-4 h-4 fill-blue-500 text-blue-500" />
                   <span className="text-sm font-semibold">{product.rating} Rating</span>
                </div>
                
                <div className="flex items-center justify-between pt-8 border-t border-gray-50">
                  <div>
                    <div className="text-2xl font-bold text-gray-900">${product.price}</div>
                    <div className="text-[11px] text-gray-400 font-bold uppercase tracking-wider">{product.crypto_price} BTC</div>
                  </div>
                  <NexusButton variant="secondary" size="sm" className="bg-gray-50 hover:bg-blue-600 hover:text-white group">
                    <ShoppingCart className="w-4 h-4" />
                  </NexusButton>
                </div>
              </div>
            </NexusCard>
          ))}
        </div>
      </main>
    </div>
  );
}