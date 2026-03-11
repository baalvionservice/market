"use client"

import React, { use, useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Navbar } from '@/components/layout/navbar';
import { Footer } from '@/components/layout/footer';
import { ListingCard, Badge } from '@/components/ui/ListingCard';
import { AppButton } from '@/components/ui/AppButton';
import { 
  ChevronLeft, 
  Search, 
  Filter, 
  Star, 
  MapPin, 
  Zap, 
  Hotel, 
  Plane, 
  Key, 
  Truck, 
  ShoppingBag,
  RefreshCcw,
  Box
} from 'lucide-react';
import Link from 'next/link';
import { cn } from '@/lib/utils';

export default function CategoryMarketplace({ params }: { params: Promise<{ country: string, category: string }> }) {
  const resolvedParams = use(params);
  const { country, category } = resolvedParams;
  
  const formattedCountry = country.charAt(0).toUpperCase() + country.slice(1);
  const formattedCategory = category.charAt(0).toUpperCase() + category.slice(1);
  
  const [listings, setListings] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const fetchListings = async () => {
      setIsLoading(true);
      try {
        const res = await fetch(`/api/listings?country=${country}&category=${category}&q=${searchQuery}`);
        const result = await res.json();
        if (result.success) {
          setListings(result.data);
        }
      } catch (e) {
        console.error("Failed to sync category listings", e);
      } finally {
        setIsLoading(false);
      }
    };

    const timer = setTimeout(fetchListings, 300);
    return () => clearTimeout(timer);
  }, [category, country, searchQuery]);

  const getCategoryIcon = () => {
    switch(category.toLowerCase()) {
      case 'commodities': return Truck;
      case 'hotels': return Hotel;
      case 'flights': return Plane;
      case 'realestate': return Key;
      case 'electronics': return Zap;
      default: return ShoppingBag;
    }
  };

  const Icon = getCategoryIcon();

  return (
    <div className="min-h-screen bg-brand-base text-text-primary">
      <Navbar />
      
      <main className="container max-w-7xl mx-auto px-6 pt-44 pb-32">
        <header className="mb-16 flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div className="space-y-4">
            <Link href={`/marketplace/${country}`} className="inline-flex items-center gap-2 text-text-muted hover:text-brand-green transition-colors text-xs font-bold uppercase tracking-widest mb-4">
              <ChevronLeft size={16} /> Back to {formattedCountry} Hub
            </Link>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight uppercase italic font-display">
              {formattedCategory} <span className="text-brand-green">Protocol.</span>
            </h1>
          </div>

          <div className="flex items-center gap-4">
            <div className="relative w-full md:w-80 group">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-text-ghost group-focus-within:text-brand-green transition-colors" />
              <input 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search localized listings..." 
                className="w-full bg-brand-surface border border-brand-border h-12 rounded-xl pl-12 pr-4 text-sm font-mono text-white outline-none focus:border-brand-green transition-all"
              />
            </div>
            <AppButton variant="secondary" className="h-12 border-brand-border">
              <Filter className="w-4 h-4" />
            </AppButton>
          </div>
        </header>

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3, 4, 5, 6].map(i => (
              <div key={i} className="h-80 rounded-2xl bg-brand-surface animate-pulse border border-brand-border" />
            ))}
          </div>
        ) : listings.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatePresence mode="popLayout">
              {listings.map((item, i) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <ListingCard className="p-8 border-brand-border bg-brand-surface group hover:border-brand-green transition-all flex flex-col h-full space-y-8">
                    <div className="flex justify-between items-start">
                      <div className="p-3 rounded bg-brand-void border border-brand-border">
                        <Icon className="w-6 h-6 text-brand-green" />
                      </div>
                      <div className="flex items-center gap-1 text-semantic-warning font-bold text-sm">
                        <Star className="w-4 h-4 fill-current" /> {item.rating}
                      </div>
                    </div>

                    <div className="flex-1 space-y-2">
                      <h3 className="text-2xl font-bold text-white group-hover:text-brand-green transition-colors leading-tight italic line-clamp-2">
                        {item.title}
                      </h3>
                      <div className="flex items-center gap-2 text-text-muted text-[10px] font-bold uppercase tracking-widest">
                        <MapPin size={12} className="text-brand-green" /> {item.city}, {item.country}
                      </div>
                    </div>

                    <div className="p-4 bg-brand-void rounded border border-brand-border space-y-3">
                      <div className="flex justify-between items-center text-[10px] font-bold uppercase">
                        <span className="text-text-muted">Verified Seller</span>
                        <span className="text-white">{item.seller}</span>
                      </div>
                      <div className="flex justify-between items-center text-[10px] font-bold uppercase">
                        <span className="text-text-muted">Inventory Node</span>
                        <span className="text-brand-green">{item.stock || 100} units</span>
                      </div>
                    </div>

                    <div className="pt-6 border-t border-brand-border flex items-center justify-between">
                      <div className="space-y-1">
                        <div className="text-[9px] font-bold text-text-muted uppercase tracking-widest">Settlement Value</div>
                        <div className="text-xl font-bold text-white font-mono">{item.price.toLocaleString()} <span className="text-xs opacity-40">USDT</span></div>
                      </div>
                      <Link href="/checkout">
                        <AppButton className="h-10 px-6 text-[10px] uppercase font-mono tracking-widest">
                          Authorize
                        </AppButton>
                      </Link>
                    </div>
                  </ListingCard>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        ) : (
          <div className="py-32 text-center space-y-6">
            <div className="w-20 h-20 bg-brand-surface rounded-[2.5rem] flex items-center justify-center mx-auto border border-brand-border text-text-ghost">
              <Box size={40} />
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-400 uppercase tracking-widest italic">Node Inventory Empty</h3>
              <p className="text-sm text-gray-600 font-mono mt-2">Zero localized listings found for this category node.</p>
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}