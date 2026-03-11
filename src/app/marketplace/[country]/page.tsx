"use client"

import React, { use, useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Navbar } from '@/components/layout/navbar';
import { Footer } from '@/components/layout/footer';
import { ListingCard, Badge } from '@/components/ui/ListingCard';
import { AppButton } from '@/components/ui/AppButton';
import { MarketplaceCategory, CountryMarketplace } from '@/lib/types';
import { ChevronRight, Globe, Terminal, ShieldCheck, MapPin, Zap, RefreshCcw, Box, Activity } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function CountryMarketplaceHub({ params }: { params: Promise<{ country: string }> }) {
  const { country } = use(params);
  const countryKey = country.toLowerCase();
  
  const [data, setData] = useState<{ name: string, categories: MarketplaceCategory[], nodeStatus: string, payoutKey: string } | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchHub = async () => {
      setIsLoading(true);
      try {
        const res = await fetch(`/api/marketplaces/${countryKey}`);
        const result = await res.json();
        if (result.success) {
          setData(result.data);
        }
      } catch (e) {
        console.error("Failed to initialize country hub protocol", e);
      } finally {
        setIsLoading(false);
      }
    };
    fetchHub();
  }, [countryKey]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-brand-base flex items-center justify-center">
        <div className="text-center space-y-4">
          <RefreshCcw className="w-10 h-10 text-brand-green animate-spin mx-auto" />
          <p className="text-[10px] font-bold text-brand-green uppercase tracking-[0.3em]">Initializing Local Node: {country.toUpperCase()}</p>
        </div>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="min-h-screen bg-brand-base flex items-center justify-center">
        <div className="text-center space-y-6">
          <Box className="w-16 h-16 text-text-ghost mx-auto" />
          <h2 className="text-2xl font-bold uppercase italic">Hub Registry Entry Missing</h2>
          <p className="text-text-muted font-mono text-xs">The requested country node "{country}" is currently unprovisioned.</p>
          <Link href="/marketplace">
            <AppButton variant="secondary" className="px-8">Return to Global Discovery</AppButton>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-brand-base text-text-primary">
      <Navbar />
      
      <main className="container max-w-7xl mx-auto px-6 pt-44 pb-32">
        <header className="mb-20 space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
            <div className="space-y-4">
              <Link href="/marketplace" className="text-xs font-bold text-brand-green uppercase tracking-widest hover:underline flex items-center gap-2 mb-4">
                <ChevronRight size={14} className="rotate-180" /> Global Discovery
              </Link>
              <div className="flex items-center gap-3 text-brand-green font-bold text-xs uppercase tracking-[0.3em]">
                <MapPin className="w-4 h-4" /> Node Detection: {data.name}
              </div>
              <h1 className="text-5xl md:text-7xl font-bold tracking-tight uppercase italic font-display">
                {data.name} <span className="text-brand-green">Exchange.</span>
              </h1>
              <p className="text-text-secondary text-xl max-w-2xl font-mono uppercase text-sm tracking-widest leading-relaxed">
                Localized trade protocols and dynamic marketplace categories provisioned for the {data.name} region.
              </p>
            </div>
            
            <div className="p-6 bg-brand-surface border border-brand-border rounded-xl space-y-4 w-full md:w-80 shadow-2xl">
              <div className="flex justify-between items-center text-[10px] font-bold text-text-muted uppercase">
                <span>Protocol Status</span>
                <span className="text-brand-green">{data.nodeStatus}</span>
              </div>
              <div className="flex items-center gap-3">
                <ShieldCheck className="w-5 h-5 text-brand-green" />
                <div className="font-mono text-[9px] text-white break-all leading-tight">{data.payoutKey}</div>
              </div>
            </div>
          </div>
        </header>

        {/* Dynamic Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {data.categories.map((cat, i) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
            >
              <Link href={`/marketplace/${countryKey}/${cat.slug}`}>
                <ListingCard className="p-0 overflow-hidden border-brand-border bg-brand-surface group hover:border-brand-green transition-all h-full flex flex-col">
                  <div className={cn("h-32 bg-gradient-to-br relative flex items-center justify-center overflow-hidden", cat.color)}>
                    <span className="text-6xl group-hover:scale-110 transition-transform duration-500">{cat.icon}</span>
                    <div className="absolute inset-0 bg-brand-void/20" />
                  </div>
                  <div className="p-8 space-y-6 flex-1 flex flex-col">
                    <div className="space-y-2 flex-1">
                      <div className="flex justify-between items-start">
                        <h3 className="text-2xl font-bold text-white group-hover:text-brand-green transition-colors leading-tight italic">
                          {cat.name}
                        </h3>
                        <Badge variant="info" className="text-[8px] font-mono">NODE_{cat.slug.toUpperCase()}</Badge>
                      </div>
                      <p className="text-xs text-text-muted leading-relaxed font-mono uppercase tracking-widest mt-2">
                        {cat.description}
                      </p>
                    </div>
                    
                    <div className="pt-6 border-t border-brand-border flex items-center justify-between">
                      <div className="text-[10px] font-bold text-text-ghost uppercase">
                        {cat.itemCount || 0} Registered Listings
                      </div>
                      <div className="flex items-center gap-2 text-brand-green text-[10px] font-bold uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">
                        Connect <ChevronRight className="w-3 h-3 group-hover:translate-x-1 transition-all" />
                      </div>
                    </div>
                  </div>
                </ListingCard>
              </Link>
            </motion.div>
          ))}
        </div>

        <section className="mt-32 space-y-8">
          <div className="flex items-center gap-3 text-brand-green font-bold text-xs uppercase tracking-[0.3em]">
            <Terminal className="w-4 h-4" /> Local Hub Telemetry
          </div>
          <ListingCard className="p-8 bg-brand-void border-brand-border rounded-none border-l-4 border-l-brand-green">
            <div className="space-y-4 font-mono text-[11px] text-text-muted">
              <div className="flex gap-4">
                <span className="text-brand-green">[OK]</span>
                <span>&gt; Localized category handshake completed for {data.name} Hub...</span>
              </div>
              <div className="flex gap-4">
                <span className="text-brand-green">[OK]</span>
                <span>&gt; Fetched {data.categories.length} active identifiers from dynamic registry.</span>
              </div>
              <div className="flex gap-4">
                <span className="text-brand-green">[OK]</span>
                <span>&gt; Escrow validation node synced: {data.payoutKey}</span>
              </div>
              <div className="flex gap-4">
                <span className="text-brand-green animate-pulse">[_]</span>
                <span className="text-white">&gt; Awaiting operator sector selection...</span>
              </div>
            </div>
          </ListingCard>
        </section>
      </main>

      <Footer />
    </div>
  );
}