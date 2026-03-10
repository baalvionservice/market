"use client"

import { useState, useEffect, useMemo } from "react"
import { Navbar } from "@/components/layout/navbar"
import { Footer } from "@/components/layout/footer"
import { NexusCard, NexusBadge } from "@/components/ui/nexus-card"
import { NexusButton } from "@/components/ui/nexus-button"
import { 
  MARKETPLACE_PRODUCTS, 
  FLASH_DEALS, 
  RESTAURANTS, 
  POPULAR_ROUTES, 
  UPCOMING_EVENTS 
} from "@/lib/mock-marketplace-data"
import { 
  Search, 
  ShoppingBag, 
  Zap, 
  Star, 
  ShoppingCart, 
  ArrowRight, 
  ChevronRight,
  Plane,
  Ticket,
  Utensils,
  Package,
  Heart,
  Filter,
  Clock,
  Shield,
  X,
  Plus,
  Minus,
  Trash2
} from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import Link from "next/link"

export default function MarketplaceHome() {
  const [isCartOpen, setIsCartOpen] = useState(false)
  const [timeLeft, setTimeLeft] = useState("04:32:17")
  const [cart, setCart] = useState([
    { id: 'm-prod-0', name: 'NEXUS Premium Hoodie — Black XL', price: 45, qty: 1, category: 'Fashion', image: 'https://picsum.photos/seed/shop-0/100/100' },
    { id: 'm-prod-1', name: 'The Bitcoin Standard (Book)', price: 15, qty: 2, category: 'Books', image: 'https://picsum.photos/seed/shop-2/100/100' },
    { id: 'm-prod-2', name: 'Crypto Summit VIP Ticket', price: 70, qty: 1, category: 'Events', image: 'https://picsum.photos/seed/shop-4/100/100' }
  ]);

  // Flash deal countdown logic
  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();
      const hours = 4 - now.getHours() % 4;
      const mins = 59 - now.getMinutes();
      const secs = 59 - now.getSeconds();
      setTimeLeft(`${hours.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const cartTotal = cart.reduce((acc, item) => acc + (item.price * item.qty), 0);

  const CATEGORIES = [
    { id: 'clothing', title: "Fashion & Clothing", count: "10,000+", items: "Hoodies • Sneakers • Accessories", color: "from-[#6C63FF] to-[#9C44FF]", icon: ShoppingBag },
    { id: 'food', title: "Food Delivery", count: "500+ restaurants", items: "Burgers • Pizza • Asian • Healthy", color: "from-[#FF9500] to-[#FF6584]", icon: Utensils },
    { id: 'travel', title: "Travel & Tickets", count: "Global Coverage", items: "Flights • Hotels • Experiences", color: "from-[#00D4FF] to-[#0066FF]", icon: Plane },
    { id: 'events', title: "Events & Experiences", count: "1,200+ upcoming", items: "Concerts • Workshops • Meetups", color: "from-[#FF6584] to-[#EC4899]", icon: Ticket },
    { id: 'commodities', title: "Commodities & Goods", count: "50,000+ products", items: "Electronics • Books • Daily items", color: "from-[#00E676] to-[#00BCD4]", icon: Package },
    { id: 'vip', title: "VIP Orders", count: "Priority Service", items: "Like YouTube Superchat — but for real", color: "from-[#FFD600] to-[#FF9500]", icon: Star, vip: true },
  ];

  return (
    <div className="min-h-screen bg-[#0A0A0F] text-white selection:bg-emerald-500/20">
      <Navbar isMarketplace />

      {/* Grid Pattern Overlay */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.03]" 
           style={{ backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)', backgroundSize: '40px 40px' }} />

      {/* Hero Section */}
      <section className="relative pt-44 pb-20 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[600px] h-[600px] bg-emerald-600/10 rounded-full blur-[120px]" />
          <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-[600px] h-[600px] bg-cyan-600/10 rounded-full blur-[120px]" />
        </div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-10"
            >
              <NexusBadge variant="success" className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-5 py-2">
                🛒 Global Marketplace • Crypto Payments
              </NexusBadge>

              <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-[1.1]">
                Shop Everything. <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-500">Pay in Crypto.</span> <br />
                Deliver Globally.
              </h1>

              <p className="text-gray-400 text-xl font-medium max-w-xl leading-relaxed">
                Fashion, food, travel, events and more — all on one platform. Instant crypto checkout. Worldwide delivery.
              </p>

              <div className="w-full max-w-xl bg-white/5 backdrop-blur-xl p-2 rounded-2xl border border-white/10 shadow-2xl focus-within:border-emerald-500/50 transition-all">
                <div className="flex items-center gap-4">
                  <div className="flex-1 relative">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                    <input 
                      type="text" 
                      placeholder="Search products, stores, flights..."
                      className="w-full bg-transparent border-none focus:ring-0 pl-12 pr-4 py-3 text-white placeholder:text-gray-500 font-medium"
                    />
                  </div>
                  <NexusButton className="bg-gradient-to-r from-emerald-600 to-cyan-600 px-8 h-12 shadow-lg shadow-emerald-500/20">Search</NexusButton>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-4 text-xs font-bold text-gray-500">
                <span className="text-emerald-500 uppercase tracking-widest">🔥 Trending:</span>
                {['Hoodies', 'Flights', 'VIP Tickets', 'iPhone 16 Pro'].map(tag => (
                  <button key={tag} className="hover:text-white transition-colors">#{tag}</button>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="hidden lg:block relative"
            >
              <div className="absolute -inset-10 bg-emerald-500/5 blur-[100px] rounded-full" />
              <CategoryShowcase />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Promo Strip */}
      <div className="border-y border-white/5 bg-black/40 py-8 relative z-10">
        <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { icon: Zap, title: "Free Delivery", sub: "On all orders above 20 USDT", color: "text-emerald-400" },
            { icon: Shield, title: "Instant Crypto Checkout", sub: "Pay with ETH, BTC, USDT & more", color: "text-purple-400" },
            { icon: Star, title: "Buyer Protection", sub: "100% refund if order fails", color: "text-cyan-400" },
          ].map((promo, i) => (
            <div key={i} className="flex items-center gap-5 group cursor-default">
              <div className={`w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center ${promo.color} group-hover:scale-110 transition-transform`}>
                <promo.icon className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-white">{promo.title}</h4>
                <p className="text-xs text-gray-500 font-medium">{promo.sub}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <main className="container mx-auto px-6 py-32 space-y-40">
        
        {/* Categories Grid */}
        <section>
          <div className="flex items-end justify-between mb-16">
            <div>
              <h2 className="text-4xl font-bold mb-4">Shop by Category</h2>
              <p className="text-gray-400">Discover elite digital and physical assets.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {CATEGORIES.map((cat, idx) => (
              <motion.div
                key={cat.id}
                whileHover={{ y: -10 }}
                className="group relative h-[320px] rounded-3xl overflow-hidden cursor-pointer"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${cat.color} opacity-20 group-hover:opacity-30 transition-opacity`} />
                <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px]" />
                
                <div className="relative h-full p-10 flex flex-col justify-between">
                  <div>
                    <cat.icon className="w-12 h-12 text-white mb-6 group-hover:scale-110 transition-transform" />
                    <h3 className="text-3xl font-bold mb-2">{cat.title}</h3>
                    <p className="text-sm text-gray-300 font-medium mb-4">{cat.items}</p>
                    <NexusBadge className="bg-white/10 text-white border-none">{cat.count}</NexusBadge>
                  </div>
                  
                  <NexusButton 
                    variant="primary" 
                    className={`${cat.vip ? 'bg-amber-500 text-black hover:bg-amber-400' : 'bg-white text-black hover:bg-gray-100'} px-8 font-bold w-fit`}
                  >
                    {cat.vip ? 'Go VIP' : 'Shop Now'} <ChevronRight className="ml-2 w-4 h-4" />
                  </NexusButton>
                </div>

                {cat.vip && <div className="absolute top-0 right-0 p-6">
                  <div className="w-12 h-12 rounded-full border border-amber-500/50 flex items-center justify-center animate-spin-slow">
                    <Star className="w-6 h-6 text-amber-500 fill-amber-500" />
                  </div>
                </div>}
              </motion.div>
            ))}
          </div>
        </section>

        {/* Flash Deals */}
        <section>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
            <div>
              <h2 className="text-4xl font-bold mb-4 flex items-center gap-4">
                <Zap className="w-10 h-10 text-emerald-400 fill-emerald-400" /> Flash Deals
              </h2>
              <p className="text-gray-400">Exclusive limited-time price drops.</p>
            </div>
            <div className="bg-red-500/10 border border-red-500/20 px-6 py-3 rounded-2xl flex items-center gap-4">
              <span className="text-[10px] font-bold text-red-500 uppercase tracking-[0.2em]">Ends In</span>
              <span className="font-mono text-2xl font-bold text-white tracking-tighter">{timeLeft}</span>
            </div>
          </div>

          <div className="flex gap-8 overflow-x-auto no-scrollbar pb-10 -mx-6 px-6">
            {FLASH_DEALS.map((deal) => (
              <DealCard key={deal.id} product={deal} />
            ))}
          </div>
        </section>

        {/* Fashion Spotlight */}
        <section>
          <div className="flex items-center justify-between mb-16">
            <h2 className="text-4xl font-bold">👗 Fashion Picks This Week</h2>
            <button className="text-emerald-400 font-bold hover:underline flex items-center gap-2">View All Fashion <ArrowRight className="w-4 h-4" /></button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
            <div className="lg:col-span-2">
              <NexusCard className="relative h-full p-0 overflow-hidden border-emerald-500/20 bg-gradient-to-br from-[#111118] to-[#0A0A0F] group">
                <div className="aspect-[4/5] relative">
                  <img src="https://picsum.photos/seed/fashion-hero/800/1000" className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-1000" alt="Hero" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0F] to-transparent" />
                  <div className="absolute top-8 left-8">
                    <NexusBadge variant="success" className="bg-emerald-500 text-black px-4 py-1">FEATURED</NexusBadge>
                  </div>
                  <div className="absolute bottom-10 left-10 right-10 space-y-6">
                    <div>
                      <div className="text-[10px] font-bold text-emerald-400 uppercase tracking-widest mb-2">NEXUS Originals</div>
                      <h3 className="text-4xl font-bold mb-2 text-white">Premium Hoodie — Midnight Black</h3>
                      <div className="flex items-center gap-2">
                        <Star className="w-4 h-4 fill-amber-500 text-amber-500" />
                        <span className="text-sm font-bold text-gray-400">4.9 (847 reviews)</span>
                      </div>
                    </div>
                    <div className="flex items-baseline gap-4">
                      <span className="text-3xl font-bold text-white">45 USDT</span>
                      <span className="text-lg text-gray-500 font-bold">≈ 0.016 ETH</span>
                    </div>
                    <div className="flex gap-4">
                      <NexusButton className="flex-1 bg-emerald-500 text-black hover:bg-emerald-400 h-14 font-bold">Add to Cart</NexusButton>
                      <button className="w-14 h-14 rounded-full border border-white/10 flex items-center justify-center hover:bg-white/5 transition-colors">
                        <Heart className="w-6 h-6 text-white" />
                      </button>
                    </div>
                  </div>
                </div>
              </NexusCard>
            </div>
            <div className="lg:col-span-3 grid grid-cols-1 sm:grid-cols-2 gap-8">
              {MARKETPLACE_PRODUCTS.filter(p => p.category === 'Fashion').slice(1, 5).map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>

        {/* VIP Orders Banner */}
        <section className="relative rounded-[3rem] overflow-hidden border border-amber-500/20 group">
          <div className="absolute inset-0 bg-gradient-to-br from-amber-500/20 via-black to-transparent opacity-40" />
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10" />
          
          <div className="relative p-16 lg:p-24 flex flex-col lg:flex-row gap-16 items-center">
            <div className="flex-1 space-y-10">
              <div className="w-20 h-20 rounded-3xl bg-amber-500/10 flex items-center justify-center text-amber-500 shadow-[0_0_50px_rgba(245,158,11,0.2)]">
                <Star className="w-10 h-10 fill-amber-500" />
              </div>
              <div className="space-y-4">
                <h2 className="text-5xl font-bold tracking-tight">VIP Orders — Premium Experience</h2>
                <p className="text-xl text-gray-400 max-w-xl">
                  Like YouTube Superchat — but for real-world priority orders. Skip queues. Get exclusive treatment. Delivered by professionals.
                </p>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
                {[
                  { label: "Silver Priority", price: "0.01 ETH", icon: "🥈" },
                  { label: "Gold Priority", price: "0.03 ETH", icon: "🥇", featured: true },
                  { label: "Platinum Exclusive", price: "0.1 ETH", icon: "💎" },
                ].map((tier, i) => (
                  <div key={i} className={`p-6 rounded-2xl border transition-all ${tier.featured ? 'border-amber-500/50 bg-amber-500/5 shadow-2xl' : 'border-white/5 bg-white/[0.02]'}`}>
                    <div className="text-3xl mb-4">{tier.icon}</div>
                    <div className="font-bold text-white mb-1">{tier.label}</div>
                    <div className="text-amber-500 font-bold">{tier.price}</div>
                  </div>
                ))}
              </div>

              <NexusButton className="bg-amber-500 text-black hover:bg-amber-400 px-12 h-16 text-lg font-bold shadow-2xl shadow-amber-500/20">Upgrade Your Order</NexusButton>
            </div>

            <div className="w-full lg:w-[400px] shrink-0">
              <div className="bg-black/60 backdrop-blur-2xl rounded-3xl border border-white/5 p-8 overflow-hidden h-[400px] flex flex-col">
                <div className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-8 flex items-center justify-between">
                  Recent VIP Orders 🟢
                  <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                </div>
                <div className="flex-1 space-y-6 overflow-hidden relative">
                  <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black to-transparent z-10" />
                  <motion.div 
                    animate={{ y: [0, -400] }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                    className="space-y-6"
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 8].map(i => (
                      <div key={i} className="flex items-center gap-4 animate-in fade-in slide-in-from-right duration-500">
                        <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-xl">
                          {['🥇', '🥈', '💎'][i % 3]}
                        </div>
                        <div>
                          <div className="text-sm font-bold">User_{i}842</div>
                          <div className="text-[10px] text-gray-500">Ordered Gold VIP Hoodie — {i} min ago</div>
                        </div>
                      </div>
                    ))}
                  </motion.div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Global Catalog */}
        <section>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
            <div>
              <h2 className="text-4xl font-bold mb-4">Top Products Right Now</h2>
              <div className="flex gap-2">
                {['All Items', 'Electronics', 'Books', 'Home', 'Sports'].map(cat => (
                  <button key={cat} className="px-5 py-2 rounded-xl text-xs font-bold bg-white/5 border border-white/5 text-gray-500 hover:text-white hover:border-emerald-500/30 transition-all">
                    {cat}
                  </button>
                ))}
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                <input className="bg-white/5 border border-white/10 rounded-xl pl-11 pr-4 h-12 text-sm w-64 outline-none focus:border-emerald-500/50" placeholder="Filter current view..." />
              </div>
              <NexusButton variant="outline" className="border-white/10 text-gray-500 h-12"><Filter className="w-4 h-4" /></NexusButton>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {MARKETPLACE_PRODUCTS.slice(0, 16).map((product, idx) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: (idx % 4) * 0.1 }}
                viewport={{ once: true }}
              >
                <ProductCard product={product} />
              </motion.div>
            ))}
          </div>

          <div className="mt-20 text-center">
            <NexusButton variant="outline" className="px-16 h-16 border-white/10 text-gray-500 font-bold hover:text-white text-lg">
              Load More Products <ChevronRight className="ml-2 w-5 h-5" />
            </NexusButton>
          </div>
        </section>

      </main>

      <Footer />

      {/* Cart Drawer */}
      <AnimatePresence>
        {isCartOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsCartOpen(false)}
              className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[200]"
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 bottom-0 w-full max-w-lg bg-[#111118] border-l border-white/5 z-[210] shadow-3xl p-10 flex flex-col"
            >
              <div className="flex items-center justify-between mb-12">
                <h3 className="text-2xl font-bold flex items-center gap-4">
                  <ShoppingCart className="w-6 h-6 text-emerald-400" /> 
                  Your Cart 
                  <span className="text-sm font-bold text-gray-500 bg-white/5 px-3 py-1 rounded-full">{cart.length}</span>
                </h3>
                <button onClick={() => setIsCartOpen(false)} className="p-2 text-gray-500 hover:text-white transition-colors">
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto no-scrollbar space-y-8 pr-2">
                {cart.map((item) => (
                  <div key={item.id} className="flex gap-6 p-4 rounded-2xl bg-white/[0.02] border border-white/5 hover:bg-white/[0.04] transition-all">
                    <div className="w-20 h-20 rounded-xl overflow-hidden bg-gray-900 shrink-0">
                      <img src={item.image} className="w-full h-full object-cover" alt={item.name} />
                    </div>
                    <div className="flex-1 space-y-2">
                      <div className="flex justify-between items-start">
                        <h4 className="font-bold text-white text-sm line-clamp-2">{item.name}</h4>
                        <button className="text-gray-600 hover:text-red-500 transition-colors">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                      <div className="text-[10px] font-bold text-emerald-500 uppercase tracking-widest">{item.category}</div>
                      <div className="flex items-center justify-between pt-2">
                        <div className="flex items-center gap-3 bg-black/40 rounded-lg p-1 border border-white/5">
                          <button className="w-6 h-6 flex items-center justify-center hover:bg-white/5 rounded-md"><Minus className="w-3 h-3" /></button>
                          <span className="text-xs font-bold w-4 text-center">{item.qty}</span>
                          <button className="w-6 h-6 flex items-center justify-center hover:bg-white/5 rounded-md"><Plus className="w-3 h-3" /></button>
                        </div>
                        <div className="text-right">
                          <div className="font-bold text-white">{item.price * item.qty} USDT</div>
                          <div className="text-[10px] text-gray-500">≈ {((item.price * item.qty) / 2900).toFixed(4)} ETH</div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-10 border-t border-white/5 space-y-8">
                <div className="space-y-4">
                  <div className="flex justify-between text-sm font-bold text-gray-500">
                    <span>Subtotal</span>
                    <span className="text-white">{cartTotal} USDT</span>
                  </div>
                  <div className="flex justify-between text-sm font-bold text-gray-500">
                    <span>Delivery</span>
                    <span className="text-emerald-400 uppercase text-[10px] tracking-widest">Free ✅</span>
                  </div>
                  <div className="pt-4 border-t border-white/5 flex justify-between items-end">
                    <span className="text-lg font-bold">Total Amount</span>
                    <div className="text-right">
                      <div className="text-3xl font-bold text-white">{cartTotal} USDT</div>
                      <div className="text-sm text-gray-500 font-bold">≈ {(cartTotal / 2900).toFixed(4)} ETH</div>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="p-4 bg-emerald-500/5 border border-emerald-500/10 rounded-2xl flex items-center gap-4">
                    <Shield className="w-6 h-6 text-emerald-400" />
                    <div className="text-xs font-medium text-gray-400">
                      Protected by <span className="text-white font-bold">NEXUS Escrow</span>. Payment released only on delivery.
                    </div>
                  </div>
                  <NexusButton className="w-full bg-gradient-to-r from-emerald-600 to-cyan-600 h-16 text-lg font-bold shadow-2xl shadow-emerald-500/20">
                    Checkout with Crypto <ArrowRight className="ml-2 w-5 h-5" />
                  </NexusButton>
                  <button onClick={() => setIsCartOpen(false)} className="w-full text-center text-xs font-bold text-gray-500 hover:text-white transition-colors uppercase tracking-widest">
                    Continue Shopping
                  </button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Floating Cart Access */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsCartOpen(true)}
        className="fixed bottom-10 right-10 z-[150] w-16 h-16 rounded-full bg-emerald-500 text-black flex items-center justify-center shadow-3xl shadow-emerald-500/20"
      >
        <ShoppingCart className="w-8 h-8" />
        <span className="absolute -top-1 -right-1 w-6 h-6 bg-white text-black text-xs font-bold flex items-center justify-center rounded-full border-4 border-[#0A0A0F]">
          {cart.length}
        </span>
      </motion.button>
    </div>
  )
}

function CategoryShowcase() {
  const [active, setActive] = useState(0);
  const cards = [
    { title: 'Fashion', img: 'https://picsum.photos/seed/fashion-cat/600/800', badge: 'New Season' },
    { title: 'Electronics', img: 'https://picsum.photos/seed/tech-cat/600/800', badge: 'Flash Sale' },
    { title: 'Global Travel', img: 'https://picsum.photos/seed/travel-cat/600/800', badge: 'Mar Deals' },
  ];

  useEffect(() => {
    const timer = setInterval(() => setActive(prev => (prev + 1) % 3), 3000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative w-full h-[500px] flex items-center justify-center">
      <AnimatePresence mode="wait">
        <motion.div
          key={active}
          initial={{ opacity: 0, x: 50, rotateY: 45 }}
          animate={{ opacity: 1, x: 0, rotateY: 0 }}
          exit={{ opacity: 0, x: -50, rotateY: -45 }}
          transition={{ duration: 0.8 }}
          className="w-full max-w-[380px] h-[480px] rounded-[2.5rem] overflow-hidden border border-white/10 shadow-3xl relative preserve-3d"
        >
          <img src={cards[active].img} className="w-full h-full object-cover" alt="Cat" />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
          <div className="absolute bottom-10 left-10 right-10 space-y-4">
            <NexusBadge className="bg-emerald-500 text-black border-none px-4 py-1">{cards[active].badge}</NexusBadge>
            <h3 className="text-4xl font-bold text-white">{cards[active].title}</h3>
            <div className="text-xs font-bold text-emerald-400 uppercase tracking-widest flex items-center">
              Explore Collection <ChevronRight className="ml-2 w-4 h-4" />
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

function ProductCard({ product }: { product: any }) {
  return (
    <NexusCard className="p-0 overflow-hidden border-white/5 bg-white/[0.02] group transition-all duration-500 hover:border-emerald-500/30">
      <div className="relative aspect-square bg-gray-900/50 overflow-hidden">
        <img src={product.image_url} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" alt={product.name} />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0F] to-transparent opacity-60" />
        <div className="absolute top-4 right-4">
          <button className="w-10 h-10 rounded-full bg-black/40 backdrop-blur-md border border-white/10 flex items-center justify-center text-gray-400 hover:text-emerald-400 transition-colors">
            <Heart className="w-5 h-5" />
          </button>
        </div>
        <div className="absolute top-4 left-4">
          <NexusBadge className="bg-emerald-500/10 text-emerald-400 border-emerald-500/20 text-[9px] uppercase">{product.category}</NexusBadge>
        </div>
      </div>
      <div className="p-6 space-y-4">
        <div>
          <div className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-1">{product.brand}</div>
          <h4 className="font-bold text-white line-clamp-2 min-h-[3rem] group-hover:text-emerald-400 transition-colors">{product.name}</h4>
        </div>
        
        <div className="flex items-center gap-2">
          <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
          <span className="text-xs font-bold text-gray-400">{product.rating} ({product.reviews})</span>
        </div>

        <div className="pt-4 border-t border-white/5 flex items-center justify-between">
          <div>
            <div className="text-xl font-bold text-white">{product.price} USDT</div>
            <div className="text-[9px] text-gray-500 font-bold uppercase tracking-widest">≈ {product.crypto_price} ETH</div>
          </div>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="w-10 h-10 rounded-xl bg-emerald-500 text-black flex items-center justify-center shadow-lg shadow-emerald-500/20"
          >
            <Plus className="w-5 h-5" />
          </motion.button>
        </div>
      </div>
    </NexusCard>
  );
}

function DealCard({ product }: { product: any }) {
  return (
    <div className="min-w-[280px] max-w-[280px]">
      <NexusCard className="p-0 overflow-hidden border-red-500/20 bg-white/[0.02] group relative">
        <div className="absolute top-4 left-4 z-10 flex gap-2">
          <NexusBadge className="bg-red-500 text-white border-none text-[9px]">DEAL</NexusBadge>
          <NexusBadge className="bg-emerald-500 text-black border-none text-[9px]">{product.discount}</NexusBadge>
        </div>
        <div className="aspect-square bg-gray-900 overflow-hidden">
          <img src={product.image_url} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" alt={product.name} />
        </div>
        <div className="p-6 space-y-4">
          <h4 className="font-bold text-sm line-clamp-2 min-h-[2.5rem]">{product.name}</h4>
          <div className="space-y-1">
            <div className="flex items-baseline gap-2">
              <span className="text-xl font-bold text-emerald-400">{product.price} USDT</span>
              <span className="text-xs text-gray-500 line-through">{product.originalPrice}</span>
            </div>
            <div className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">≈ {product.crypto_price} ETH</div>
          </div>
          <div className="space-y-2">
            <div className="flex justify-between text-[9px] font-bold uppercase tracking-widest">
              <span className="text-red-500">🔥 Only 3 left!</span>
              <span className="text-gray-500">90% Claimed</span>
            </div>
            <div className="h-1 bg-white/5 rounded-full overflow-hidden">
              <motion.div initial={{ width: 0 }} whileInView={{ width: '90%' }} className="h-full bg-red-500" />
            </div>
          </div>
          <NexusButton className="w-full bg-emerald-500 text-black hover:bg-emerald-400 h-10 text-xs font-bold">Add to Cart</NexusButton>
        </div>
      </NexusCard>
    </div>
  );
}
