
"use client"

import { PRODUCTS } from "@/lib/mock-data"
import { Navbar } from "@/components/layout/navbar"
import { CryptoTicker } from "@/components/layout/ticker"
import { NexusCard, NexusBadge } from "@/components/ui/nexus-card"
import { NexusButton } from "@/components/ui/nexus-button"
import { ShoppingCart, Search, LayoutGrid, Heart } from "lucide-react"

export default function MarketplaceHome() {
  const categories = ['All', 'Clothing', 'Food', 'Travel', 'Events', 'Commodities'];
  const featuredProducts = PRODUCTS.slice(0, 16);

  return (
    <div className="min-h-screen">
      <CryptoTicker />
      <Navbar />
      
      <main className="container mx-auto pt-40 pb-20 px-6">
        <header className="mb-12">
          <NexusBadge variant="vip" className="mb-4">PREMIUM TRADING</NexusBadge>
          <h1 className="text-5xl font-headline font-bold">Global Marketplace</h1>
          <p className="text-muted-foreground mt-2">Elite commodities and services, settled instantly in crypto.</p>
        </header>

        {/* Marketplace Controls */}
        <div className="flex flex-col lg:flex-row gap-8 mb-12">
          <div className="flex-1 flex gap-2">
            {categories.map(cat => (
              <button key={cat} className="px-5 py-2 rounded-lg bg-card border border-white/5 text-sm font-medium hover:bg-white/5 transition-all">
                {cat}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center bg-card border border-white/5 rounded-lg px-4 py-2 gap-2">
              <Search className="w-4 h-4 text-muted-foreground" />
              <input className="bg-transparent border-none outline-none text-sm w-48 lg:w-64" placeholder="Search products..." />
            </div>
            <NexusButton variant="icon" className="bg-card border border-white/5">
              <LayoutGrid className="w-5 h-5" />
            </NexusButton>
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {featuredProducts.map((product) => (
            <NexusCard key={product.id} variant="product">
              <div className="relative h-64 w-full bg-white/5 overflow-hidden group">
                <img 
                  src={product.image_url} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
                />
                <div className="absolute top-4 right-4 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <NexusButton variant="icon" size="sm" className="bg-black/50 backdrop-blur-md">
                    <Heart className="w-4 h-4" />
                  </NexusButton>
                  <NexusButton variant="icon" size="sm" className="bg-black/50 backdrop-blur-md">
                    <ShoppingCart className="w-4 h-4" />
                  </NexusButton>
                </div>
                <NexusBadge className="absolute bottom-4 left-4 bg-black/60 backdrop-blur-md border border-white/10">
                  {product.category}
                </NexusBadge>
              </div>
              <div className="p-6">
                <div className="flex justify-between items-start mb-2">
                  <h4 className="text-lg font-headline font-bold leading-tight line-clamp-2">{product.name}</h4>
                </div>
                <div className="flex items-center gap-1 mb-6">
                  {[1,2,3,4,5].map(s => <StarIcon key={s} active={s <= Math.floor(Number(product.rating))} />)}
                  <span className="text-[10px] text-muted-foreground ml-2">({product.rating})</span>
                </div>
                
                <div className="flex items-center justify-between pt-4 border-t border-white/5">
                  <div className="flex flex-col">
                    <span className="text-xl font-bold font-mono text-white">${product.price}</span>
                    <span className="text-[10px] font-mono text-secondary uppercase font-bold">{product.crypto_price} BTC</span>
                  </div>
                  <NexusButton variant="primary" size="sm" className="rounded-lg">
                    Buy Now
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

const StarIcon = ({ active }: { active: boolean }) => (
  <svg className={`w-3 h-3 ${active ? 'fill-primary text-primary' : 'fill-white/10 text-white/10'}`} viewBox="0 0 24 24">
    <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
  </svg>
)
