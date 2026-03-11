"use client"

import React, { use, useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Navbar } from '@/components/layout/navbar';
import { Footer } from '@/components/layout/footer';
import { ListingCard, Badge } from '@/components/ui/ListingCard';
import { AppButton } from '@/components/ui/AppButton';
import { ChevronLeft, Search, Filter, ShoppingBag, Star, MoreVertical, MapPin, Zap, Plane, Hotel, Ticket, Briefcase, Key, Truck } from 'lucide-react';
import Link from 'next/link';
import { cn } from '@/lib/utils';

// Dynamic mock generator for localized listings across all categories
const generateMockListings = (category: string, country: string) => {
  const formattedCountry = country.toUpperCase();
  const list = [];
  
  if (category === 'commodities') {
    list.push(
      { id: 'c1', name: 'High-Grade Iron Ore', seller: 'Global Minerals', price: '45,000 USDT', qty: '500 Tons', rating: 4.9, loc: `${formattedCountry} Node #1`, icon: Truck },
      { id: 'c2', name: 'Premium Basmati Rice', seller: 'AgriTrade Ltd', price: '1,200 USDT', qty: '10 Tons', rating: 4.8, loc: `${formattedCountry} Node #4`, icon: Truck },
      { id: 'c3', name: 'Industrial Coal (Bulk)', seller: 'PowerNodes', price: '12,500 USDT', qty: '100 Tons', rating: 4.7, loc: `${formattedCountry} Node #2`, icon: Truck }
    );
  } else if (category === 'hotels') {
    list.push(
      { id: 'h1', name: 'Executive Suite - Hyatt Node', seller: 'Hyatt Central', price: '250 USDT', qty: 'Per Night', rating: 5.0, loc: 'Mumbai CBD', icon: Hotel },
      { id: 'h2', name: 'Digital Nomad Hub', seller: 'Colive Nodes', price: '45 USDT', qty: 'Per Night', rating: 4.6, loc: 'Pune IT Cluster', icon: Hotel }
    );
  } else if (category === 'electronics') {
    list.push(
      { id: 'e1', name: 'Quantum Dev Workstation', seller: 'TechHub', price: '2,400 USDT', qty: '1 Unit', rating: 4.9, loc: 'Delhi Hub', icon: Zap },
      { id: 'e2', name: 'Secure SAT Comm Module', seller: 'OrbitNodes', price: '850 USDT', qty: '1 Unit', rating: 4.8, loc: 'Bangalore Lab', icon: Zap }
    );
  } else if (category === 'flights') {
    list.push(
      { id: 'f1', name: 'Direct: BOM -> DXB', seller: 'Air Emirates', price: '420 USDT', qty: 'Economy', rating: 4.9, loc: 'Departure: 14:30', icon: Plane },
      { id: 'f2', name: 'Direct: BOM -> LHR', seller: 'British Air', price: '850 USDT', qty: 'Premium', rating: 4.7, loc: 'Departure: 02:15', icon: Plane }
    );
  } else if (category === 'realestate') {
    list.push(
      { id: 'r1', name: 'Premium Data Center Floor', seller: 'InfraNodes', price: '12,000 USDT', qty: 'Monthly Lease', rating: 5.0, loc: 'Financial District', icon: Key },
      { id: 'r2', name: 'Smart Co-working Node', seller: 'SpaceChain', price: '150 USDT', qty: 'Per Seat', rating: 4.8, loc: 'Tech Park', icon: Key }
    );
  } else {
    // Generic fallback for other categories
    list.push(
      { id: 'g1', name: `Verified ${category} Asset`, seller: 'Node Operator', price: '100 USDT', qty: '1 Service', rating: 4.5, loc: `${formattedCountry} Sector`, icon: Briefcase }
    );
  }
  return list;
};

export default function CategoryMarketplace({ params }: { params: Promise<{ country: string, category: string }> }) {
  const { country, category } = use(params);
  const formattedCountry = country.charAt(0).toUpperCase() + country.slice(1);
  const formattedCategory = category.charAt(0).toUpperCase() + category.slice(1);
  const [listings, setListings] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate API fetch
    const timer = setTimeout(() => {
      setListings(generateMockListings(category, country));
      setIsLoading(false);
    }, 800);
    return () => clearTimeout(timer);
  }, [category, country]);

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
            {[1, 2, 3].map(i => (
              <div key={i} className="h-80 rounded-2xl bg-brand-surface animate-pulse border border-brand-border" />
            ))}
          </div>
        ) : (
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
                        <item.icon className="w-6 h-6 text-brand-green" />
                      </div>
                      <div className="flex items-center gap-1 text-semantic-warning font-bold text-sm">
                        <Star className="w-4 h-4 fill-current" /> {item.rating}
                      </div>
                    </div>

                    <div className="flex-1 space-y-2">
                      <h3 className="text-2xl font-bold text-white group-hover:text-brand-green transition-colors leading-tight italic">
                        {item.name}
                      </h3>
                      <div className="flex items-center gap-2 text-text-muted text-[10px] font-bold uppercase tracking-widest">
                        <MapPin size={12} className="text-brand-green" /> {item.loc}
                      </div>
                    </div>

                    <div className="p-4 bg-brand-void rounded border border-brand-border space-y-3">
                      <div className="flex justify-between items-center text-[10px] font-bold uppercase">
                        <span className="text-text-muted">Seller</span>
                        <span className="text-white">{item.seller}</span>
                      </div>
                      <div className="flex justify-between items-center text-[10px] font-bold uppercase">
                        <span className="text-text-muted">Reference</span>
                        <span className="text-brand-green">{item.qty}</span>
                      </div>
                    </div>

                    <div className="pt-6 border-t border-brand-border flex items-center justify-between">
                      <div className="space-y-1">
                        <div className="text-[9px] font-bold text-text-muted uppercase tracking-widest">Settlement Value</div>
                        <div className="text-xl font-bold text-white font-mono">{item.price}</div>
                      </div>
                      <AppButton className="h-10 px-6 text-[10px] uppercase font-mono tracking-widest">
                        Authorize
                      </AppButton>
                    </div>
                  </ListingCard>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}

        {listings.length === 0 && !isLoading && (
          <div className="py-32 text-center space-y-6">
            <div className="w-20 h-20 bg-brand-surface rounded-[2.5rem] flex items-center justify-center mx-auto border border-brand-border text-text-ghost">
              <Zap size={40} />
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
