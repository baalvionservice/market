"use client"

import { PRODUCTS } from "@/lib/mock-data"
import { Navbar } from "@/components/layout/navbar"
import { NexusCard, NexusBadge } from "@/components/ui/nexus-card"
import { NexusButton } from "@/components/ui/nexus-button"
import { Search, Filter, Star } from "lucide-react"

export default function MarketplaceHome() {
  const categories = ['All', 'Software', 'Hardware', 'Bandwidth', 'Access'];
  const featuredProducts = PRODUCTS.slice(0, 16);

  return (
    <div className="min-h-screen bg-background font-body">
      <Navbar />
      
      <main className="container mx-auto pt-32 pb-20 px-8 max-w-7xl">
        <header className="mb-16">
          <NexusBadge variant="default" className="mb-4">Operational Supply</NexusBadge>
          <h1 className="text-4xl font-medium mb-4">Marketplace</h1>
          <p className="text-muted-foreground text-lg max-w-xl font-light leading-relaxed">
            Acquire high-grade cryptographic assets and infrastructure components.
          </p>
        </header>

        {/* Controls */}
        <div className="flex flex-col lg:flex-row gap-8 mb-16 items-start lg:items-center">
          <div className="flex-1 flex flex-wrap gap-3">
            {categories.map(cat => (
              <button key={cat} className="px-5 py-2 rounded-full bg-white/5 border border-white/5 text-[13px] font-medium hover:bg-white/10 transition-colors text-muted-foreground hover:text-white">
                {cat}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-4 w-full lg:w-auto">
            <div className="flex items-center bg-white/5 border border-white/5 px-4 py-2 rounded-full gap-3 flex-1 lg:flex-initial">
              <Search className="w-3.5 h-3.5 text-muted-foreground" />
              <input className="bg-transparent border-none outline-none text-[13px] w-full lg:w-48 font-light placeholder:text-muted-foreground/40" placeholder="Search items..." />
            </div>
            <NexusButton variant="outline" size="sm">
              <Filter className="w-3.5 h-3.5 mr-2" /> Filters
            </NexusButton>
          </div>
        </div>

        {/* Products */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {featuredProducts.map((product) => (
            <NexusCard key={product.id} variant="product" className="p-0 apple-card-hover">
              <div className="relative h-56 bg-white/[0.02]">
                <img 
                  src={product.image_url} 
                  className="w-full h-full object-cover opacity-60 group-hover:opacity-80 transition-opacity" 
                />
              </div>
              <div className="p-8">
                <div className="text-[11px] font-medium text-primary mb-2 uppercase tracking-widest">{product.category}</div>
                <h4 className="text-lg font-medium mb-3">{product.name}</h4>
                
                <div className="flex items-center gap-2 mb-8 text-muted-foreground">
                   <Star className="w-3.5 h-3.5 fill-primary text-primary" />
                   <span className="text-[13px] font-light">{product.rating} Rating</span>
                </div>
                
                <div className="flex items-center justify-between pt-6 border-t border-white/[0.04]">
                  <div>
                    <div className="text-xl font-medium">${product.price}</div>
                    <div className="text-[11px] text-muted-foreground font-light uppercase">{product.crypto_price} BTC</div>
                  </div>
                  <NexusButton variant="outline" size="sm" className="text-xs">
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