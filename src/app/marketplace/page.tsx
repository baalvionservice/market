"use client"

import { PRODUCTS } from "@/lib/mock-data"
import { Navbar } from "@/components/layout/navbar"
import { Footer } from "@/components/layout/footer"
import { NexusCard, NexusBadge } from "@/components/ui/nexus-card"
import { NexusButton } from "@/components/ui/nexus-button"
import { Search, Filter, Star, ShoppingCart, ArrowRight } from "lucide-react"
import { motion } from "framer-motion"

export default function MarketplaceHome() {
  const categories = ['All Items', 'Software', 'Hardware', 'Bandwidth', 'Access', 'Security'];
  const featuredProducts = PRODUCTS.slice(0, 16);

  return (
    <div className="min-h-screen bg-[#0A0A0F] text-white selection:bg-blue-500/20 font-body">
      <Navbar />
      
      <main className="container mx-auto pt-44 pb-32 px-8 max-w-7xl">
        <header className="mb-20 text-center">
          <NexusBadge variant="info" className="mb-6 bg-white/5 border border-white/10 px-5 py-2">Global Technical Catalog</NexusBadge>
          <h1 className="text-6xl font-bold mb-6 tracking-tight">The <span className="nexus-gradient-text">Marketplace</span></h1>
          <p className="text-gray-400 text-xl max-w-2xl mx-auto font-medium leading-relaxed">
            Discover elite digital assets, hardware, and specialized bandwidth protocols.
          </p>
        </header>

        {/* Filters */}
        <div className="flex flex-col lg:flex-row gap-8 mb-20 items-start lg:items-center justify-between">
          <div className="flex flex-wrap gap-3">
            {categories.map(cat => (
              <button key={cat} className={`px-6 py-3 rounded-xl text-[12px] font-bold uppercase tracking-widest transition-all ${
                cat === 'All Items' 
                ? 'bg-blue-600 text-white shadow-xl shadow-blue-600/20' 
                : 'bg-white/5 border border-white/10 text-gray-500 hover:border-white/30 hover:text-white'
              }`}>
                {cat}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-4 w-full lg:w-auto">
            <div className="flex items-center bg-white/5 border border-white/10 px-6 h-14 rounded-2xl gap-4 flex-1 lg:flex-initial focus-within:border-blue-500/50 transition-all">
              <Search className="w-5 h-5 text-gray-500" />
              <input 
                className="bg-transparent border-none outline-none text-sm w-full lg:w-64 font-bold text-white placeholder:text-gray-600" 
                placeholder="Search encrypted assets..." 
              />
            </div>
            <NexusButton variant="outline" className="h-14 px-8 border-white/10 text-gray-400 font-bold hover:text-white">
              <Filter className="w-4 h-4 mr-2" /> Sort
            </NexusButton>
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {featuredProducts.map((product, idx) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
            >
              <NexusCard variant="base" className="p-0 overflow-hidden border-white/5 bg-white/[0.02] group transition-all duration-500 hover:border-blue-500/30">
                <div className="relative h-64 bg-gray-900/50 overflow-hidden">
                  <img 
                    src={product.image_url} 
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 opacity-80 group-hover:opacity-100" 
                    alt={product.name}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0F] to-transparent opacity-60" />
                  <div className="absolute top-4 right-4">
                    <NexusBadge className="bg-black/60 backdrop-blur-md border border-white/10">
                      {product.category}
                    </NexusBadge>
                  </div>
                </div>
                <div className="p-10">
                  <div className="text-[10px] font-bold text-blue-500 mb-2 uppercase tracking-widest">{product.category}</div>
                  <h4 className="text-xl font-bold mb-4 text-white leading-tight group-hover:text-blue-400 transition-colors">
                    {product.name}
                  </h4>
                  
                  <div className="flex items-center gap-2 mb-10">
                     <Star className="w-4 h-4 fill-yellow-500 text-yellow-500" />
                     <span className="text-sm font-bold text-gray-400">{product.rating} System Rating</span>
                  </div>
                  
                  <div className="flex items-center justify-between pt-8 border-t border-white/5">
                    <div>
                      <div className="text-2xl font-bold text-white">${product.price}</div>
                      <div className="text-[11px] text-gray-500 font-bold uppercase tracking-wider">{product.crypto_price} BTC</div>
                    </div>
                    <NexusButton size="sm" className="w-12 h-12 rounded-xl nexus-gradient-bg p-0 flex items-center justify-center">
                      <ShoppingCart className="w-5 h-5" />
                    </NexusButton>
                  </div>
                </div>
              </NexusCard>
            </motion.div>
          ))}
        </div>

        <div className="mt-20 text-center">
          <NexusButton variant="outline" className="px-16 h-16 border-white/10 text-gray-500 font-bold hover:text-white text-lg">
            View All Assets <ArrowRight className="ml-2 w-5 h-5" />
          </NexusButton>
        </div>
      </main>

      <Footer />
    </div>
  );
}
