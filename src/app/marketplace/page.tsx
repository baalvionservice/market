"use client"

import React, { useState, useMemo } from 'react';
import { Navbar } from '@/components/layout/navbar';
import { Footer } from '@/components/layout/footer';
import { ListingCard, Badge } from '@/components/ui/ListingCard';
import { AppButton } from '@/components/ui/AppButton';
import { MARKETPLACE_PRODUCTS, REGIONS } from '@/data/mockData';
import { 
  Search, 
  Filter, 
  Globe, 
  ShieldCheck, 
  ArrowRight, 
  ChevronRight,
  Lock,
  MapPin,
  Sparkles
} from 'lucide-react';
import { useIdentity } from '@/context/identity-context';
import { cn } from '@/lib/utils';

export default function MarketplaceHub() {
  const { identity } = useIdentity();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedRegion, setSelectedRegion] = useState("All");
  const [selectedCountry, setSelectedCountry] = useState("All");

  const filteredProducts = useMemo(() => {
    let list = MARKETPLACE_PRODUCTS.filter(p => {
      const matchesSearch = p.title.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesRegion = selectedRegion === "All" || p.regionId === selectedRegion;
      const matchesCountry = selectedCountry === "All" || p.country === selectedCountry;
      return matchesSearch && matchesRegion && matchesCountry;
    });

    // Prioritize regional identity if no specific filter is active
    if (identity && selectedRegion === "All" && selectedCountry === "All" && !searchQuery) {
      list = [...list].sort((a, b) => {
        if (a.regionId === identity.regionId) return -1;
        if (b.regionId === identity.regionId) return 1;
        return 0;
      });
    }

    return list;
  }, [searchQuery, selectedRegion, selectedCountry, identity]);

  const activeCountries = useMemo(() => {
    if (selectedRegion === "All") return [];
    return REGIONS.find(r => r.id === selectedRegion)?.countries || [];
  }, [selectedRegion]);

  const handleRegionChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedRegion(e.target.value);
    setSelectedCountry("All");
  };

  const handleCountryChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedCountry(e.target.value);
  };

  return (
    <div className="min-h-screen bg-[#0B0C0F]">
      <Navbar />
      
      <main className="container max-w-[1440px] mx-auto px-6 pt-44 pb-32">
        <header className="mb-20 space-y-8">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-brand-green/10 flex items-center justify-center text-brand-green border border-brand-green/20">
              <Lock className="w-5 h-5" />
            </div>
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight uppercase">
              Global <span className="text-brand-green">Marketplace.</span>
            </h1>
          </div>

          <div className="flex flex-col md:flex-row items-center gap-4 py-4 border-y border-brand-border bg-brand-surface/50">
            <div className="relative flex-1 group w-full">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
              <input 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search global assets..." 
                className="pl-11 h-12 w-full bg-transparent border-none text-sm focus:ring-0 text-white placeholder:text-text-ghost font-mono"
              />
            </div>
            
            <div className="h-8 w-px bg-brand-border hidden md:block" />
            
            <div className="flex items-center gap-3 px-4 w-full md:w-auto">
              <div className="flex items-center gap-2 bg-brand-void px-3 rounded border border-brand-border">
                <Globe className="w-3.5 h-3.5 text-text-muted" />
                <select 
                  onChange={handleRegionChange}
                  value={selectedRegion}
                  className="bg-transparent border-none text-[10px] font-bold text-white uppercase tracking-widest focus:ring-0 py-2 outline-none cursor-pointer"
                >
                  <option value="All">All Regions</option>
                  {REGIONS.map(r => <option key={r.id} value={r.id}>{r.name}</option>)}
                </select>
              </div>

              {selectedRegion !== "All" && (
                <div className="flex items-center gap-2 bg-brand-void px-3 rounded border border-brand-border animate-in fade-in slide-in-from-right-2">
                  <MapPin className="w-3.5 h-3.5 text-text-muted" />
                  <select 
                    onChange={handleCountryChange}
                    value={selectedCountry}
                    className="bg-transparent border-none text-[10px] font-bold text-white uppercase tracking-widest focus:ring-0 py-2 outline-none cursor-pointer"
                  >
                    <option value="All">All Countries</option>
                    {activeCountries.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
              )}
            </div>
          </div>

          {identity && selectedRegion === "All" && (
            <div className="flex items-center gap-2 text-[10px] font-bold text-brand-green uppercase tracking-widest bg-brand-green/5 w-fit px-4 py-2 rounded-full border border-brand-green/20">
              <Sparkles className="w-3 h-3" /> PRIORITIZING LOCAL NODE: {identity.region.toUpperCase()}
            </div>
          )}
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map((item, idx) => (
            <ListingCard key={item.id} index={idx} className={cn(
              "p-0 border-brand-border bg-brand-surface overflow-hidden group relative",
              identity?.regionId === item.regionId && "border-brand-green/30"
            )}>
              {identity?.regionId === item.regionId && (
                <div className="absolute top-4 right-4 z-20">
                  <Badge variant="success">LOCAL</Badge>
                </div>
              )}
              <div className="flex flex-col h-full">
                <div className="bg-brand-void relative h-48">
                  <div className="absolute inset-0 bg-gradient-to-br from-brand-green/10 to-transparent" />
                  <div className="absolute inset-0 flex items-center justify-center opacity-20">
                    {item.sellerVerified ? <ShieldCheck className="w-24 h-24 text-brand-green" /> : <Globe className="w-24 h-24" />}
                  </div>
                  <div className="absolute top-4 left-4">
                    <Badge variant="info" className="font-mono text-[8px]">{item.category}</Badge>
                  </div>
                  <div className="absolute bottom-4 right-4 text-[9px] font-bold text-text-muted uppercase tracking-widest bg-brand-void/80 px-2 py-1 rounded border border-brand-border">
                    {item.country} • {item.region}
                  </div>
                </div>
                <div className="p-8 space-y-6 flex-1 flex flex-col">
                  <div className="flex justify-between items-start">
                    <h3 className="text-2xl font-bold text-white group-hover:text-brand-green transition-colors leading-tight">
                      {item.title}
                    </h3>
                    <div className="text-right shrink-0">
                      <div className="text-xl font-bold text-white font-mono">{item.price} <span className="text-[10px] text-text-muted">USDT</span></div>
                      <div className="text-[9px] text-text-muted font-bold uppercase tracking-widest">≈ {item.crypto_price} ETH</div>
                    </div>
                  </div>

                  <p className="text-sm text-text-secondary leading-relaxed line-clamp-2 flex-1">{item.description}</p>

                  <div className="flex items-center justify-between pt-6 border-t border-brand-border">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded bg-brand-void border border-brand-border flex items-center justify-center font-bold text-xs text-brand-green">
                        {item.seller.charAt(0)}
                      </div>
                      <div>
                        <div className="text-[10px] font-bold text-white">{item.seller}</div>
                        <div className="text-[9px] text-text-muted font-bold uppercase tracking-widest">Verified Seller</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-xs font-bold text-white font-mono">⭐ {item.rating}</div>
                    </div>
                  </div>

                  <AppButton className="w-full font-mono text-[10px] uppercase h-10">
                    Authorize Escrow <ArrowRight className="w-3 h-3 ml-2" />
                  </AppButton>
                </div>
              </div>
            </ListingCard>
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="py-40 text-center space-y-6">
            <Globe className="w-16 h-16 text-text-ghost mx-auto opacity-20" />
            <h3 className="text-2xl font-bold text-text-muted uppercase tracking-widest">No local assets found in this node.</h3>
            <AppButton variant="secondary" onClick={() => { setSelectedRegion("All"); setSelectedCountry("All"); }}>Reset Filter</AppButton>
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
}
