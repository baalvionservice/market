"use client"

import { PRODUCTS } from "@/lib/mock-data"
import { Navbar } from "@/components/layout/navbar"
import { CryptoTicker } from "@/components/layout/ticker"
import { NexusCard, NexusBadge } from "@/components/ui/nexus-card"
import { NexusButton } from "@/components/ui/nexus-button"
import { ShoppingCart, Search, LayoutGrid, Heart, Database, Filter } from "lucide-react"

export default function MarketplaceHome() {
  const categories = ['All', 'Software', 'Hardware', 'Bandwidth', 'Access', 'Security'];
  const featuredProducts = PRODUCTS.slice(0, 16);

  return (
    <div className="min-h-screen bg-background font-code selection:bg-primary/20">
      <div className="fixed inset-0 grid-bg-dense opacity-[0.1] pointer-events-none" />
      <CryptoTicker />
      <Navbar />
      
      <main className="container mx-auto pt-44 pb-20 px-6 relative z-10">
        <header className="mb-16 border-b border-white/5 pb-10">
          <NexusBadge variant="vip" className="mb-4">Operational_Supply_Chain</NexusBadge>
          <h1 className="text-6xl font-headline font-bold italic tracking-tighter">
            Global_<span className="gradient-text">Exchanges</span>
          </h1>
          <p className="text-muted-foreground mt-4 max-w-2xl text-[10px] uppercase tracking-[0.3em] leading-relaxed">
            High-grade operational assets and cryptographic commodities. Instant cryptographic settlement via global node clusters.
          </p>
        </header>

        {/* Marketplace Controls */}
        <div className="flex flex-col lg:flex-row gap-8 mb-12">
          <div className="flex-1 flex flex-wrap gap-2">
            {categories.map(cat => (
              <button key={cat} className="px-5 py-2.5 rounded-none bg-black/40 border border-white/10 text-[9px] font-bold uppercase tracking-widest hover:border-primary/50 transition-all text-white/50 hover:text-primary">
                {cat}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center bg-black/40 border border-white/10 px-4 py-2.5 gap-3 focus-within:border-primary/50 transition-all">
              <Search className="w-3.5 h-3.5 text-muted-foreground" />
              <input className="bg-transparent border-none outline-none text-[10px] w-48 lg:w-64 uppercase tracking-widest font-bold" placeholder="Query_Assets..." />
            </div>
            <NexusButton variant="icon" className="bg-black/40 border border-white/10">
              <Filter className="w-4 h-4" />
            </NexusButton>
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredProducts.map((product) => (
            <NexusCard key={product.id} variant="product">
              <div className="relative h-64 w-full bg-white/5 overflow-hidden group">
                <img 
                  src={product.image_url} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 grayscale contrast-125 saturate-50" 
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors" />
                <div className="absolute top-4 right-4 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <NexusButton variant="icon" size="sm" className="bg-black/80 border border-primary/20">
                    <Heart className="w-3.5 h-3.5" />
                  </NexusButton>
                </div>
                <NexusBadge variant="default" className="absolute bottom-4 left-4 bg-black/80 backdrop-blur-md border border-white/10">
                  ID: {product.id.split('-')[1]}
                </NexusBadge>
              </div>
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <h4 className="text-sm font-headline font-bold leading-tight tracking-tight italic uppercase">{product.name}</h4>
                </div>
                
                <div className="flex items-center gap-4 mb-8">
                  <div className="flex items-center gap-1">
                    {[1,2,3,4,5].map(s => <StarIcon key={s} active={s <= Math.floor(Number(product.rating))} />)}
                  </div>
                  <span className="text-[8px] text-muted-foreground font-bold tracking-widest">RANK: {product.rating}</span>
                </div>
                
                <div className="flex items-center justify-between pt-5 border-t border-white/5">
                  <div className="flex flex-col">
                    <span className="text-lg font-bold font-mono text-white tracking-tighter">${product.price}</span>
                    <span className="text-[9px] font-mono text-primary uppercase font-bold tracking-widest">{product.crypto_price} BTC</span>
                  </div>
                  <NexusButton variant="secondary" size="sm" className="rounded-none">
                    Acquire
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
  <svg className={`w-2.5 h-2.5 ${active ? 'fill-primary text-primary' : 'fill-white/10 text-white/10'}`} viewBox="0 0 24 24">
    <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
  </svg>
)