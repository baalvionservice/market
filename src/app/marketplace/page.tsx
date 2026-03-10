"use client"

import { PRODUCTS } from "@/lib/mock-data"
import { Navbar } from "@/components/layout/navbar"
import { NexusCard, NexusBadge } from "@/components/ui/nexus-card"
import { NexusButton } from "@/components/ui/nexus-button"
import { Search, Filter, ShoppingCart, Star } from "lucide-react"

export default function MarketplaceHome() {
  const categories = ['All', 'Software', 'Hardware', 'Bandwidth', 'Access', 'Security'];
  const featuredProducts = PRODUCTS.slice(0, 16);

  return (
    <div className="min-h-screen bg-background font-body">
      <Navbar />
      
      <main className="container mx-auto pt-40 pb-20 px-10">
        <header className="mb-20">
          <NexusBadge variant="default" className="mb-4">Operational Supply</NexusBadge>
          <h1 className="text-6xl font-headline font-bold mb-6">Marketplace.</h1>
          <p className="text-muted-foreground text-xl max-w-2xl font-light leading-relaxed">
            Acquire high-grade cryptographic assets and premium infrastructure components.
          </p>
        </header>

        {/* Controls */}
        <div className="flex flex-col lg:flex-row gap-10 mb-16">
          <div className="flex-1 flex flex-wrap gap-4">
            {categories.map(cat => (
              <button key={cat} className="px-6 py-2.5 rounded-full bg-white/5 border border-white/5 text-[13px] font-medium hover:bg-white/10 transition-all text-muted-foreground hover:text-white">
                {cat}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-6">
            <div className="flex items-center bg-white/5 border border-white/5 px-5 py-2.5 rounded-full gap-4 focus-within:border-white/20 transition-all">
              <Search className="w-4 h-4 text-muted-foreground" />
              <input className="bg-transparent border-none outline-none text-[13px] w-64 font-medium" placeholder="Search assets..." />
            </div>
            <NexusButton variant="outline" size="sm">
              <Filter className="w-4 h-4 mr-2" /> Filters
            </NexusButton>
          </div>
        </div>

        {/* Products */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {featuredProducts.map((product) => (
            <NexusCard key={product.id} variant="product" className="p-0">
              <div className="relative h-64 bg-white/[0.02]">
                <img 
                  src={product.image_url} 
                  className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-500" 
                />
              </div>
              <div className="p-8">
                <div className="text-[11px] font-medium text-primary mb-2 uppercase tracking-wider">{product.category}</div>
                <h4 className="text-xl font-semibold mb-3">{product.name}</h4>
                
                <div className="flex items-center gap-2 mb-10 text-muted-foreground">
                   <Star className="w-4 h-4 fill-primary text-primary" />
                   <span className="text-sm font-medium">{product.rating} Rating</span>
                </div>
                
                <div className="flex items-center justify-between pt-6 border-t border-white/5">
                  <div>
                    <div className="text-2xl font-bold">${product.price}</div>
                    <div className="text-[11px] text-muted-foreground font-medium">{product.crypto_price} BTC</div>
                  </div>
                  <NexusButton variant="secondary" size="sm">
                    Details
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