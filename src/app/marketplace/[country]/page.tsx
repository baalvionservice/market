"use client"

import React, { use } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Navbar } from '@/components/layout/navbar';
import { Footer } from '@/components/layout/footer';
import { ListingCard, Badge } from '@/components/ui/ListingCard';
import { AppButton } from '@/components/ui/AppButton';
import { COUNTRY_CATEGORIES } from '@/data/mockData';
import { ChevronRight, Globe, Terminal, ShieldCheck, MapPin, Zap } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function CountryMarketplaceHub({ params }: { params: Promise<{ country: string }> }) {
  const { country } = use(params);
  const formattedCountry = country.charAt(0).toUpperCase() + country.slice(1);

  return (
    <div className="min-h-screen bg-brand-base text-text-primary">
      <Navbar />
      
      <main className="container max-w-7xl mx-auto px-6 pt-44 pb-32">
        <header className="mb-20 space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
            <div className="space-y-4">
              <div className="flex items-center gap-3 text-brand-green font-bold text-xs uppercase tracking-[0.3em]">
                <MapPin className="w-4 h-4" /> Localized Node Detection
              </div>
              <h1 className="text-5xl md:text-7xl font-bold tracking-tight uppercase italic font-display">
                {formattedCountry} <span className="text-brand-green">Exchange.</span>
              </h1>
              <p className="text-text-secondary text-xl max-w-2xl font-mono uppercase text-sm tracking-widest leading-relaxed">
                Direct access to localized trade protocols, commodities, and service nodes for the {formattedCountry} region.
              </p>
            </div>
            
            <div className="p-6 bg-brand-surface border border-brand-border rounded-xl space-y-4 w-full md:w-80">
              <div className="flex justify-between items-center text-[10px] font-bold text-text-muted uppercase">
                <span>Node Status</span>
                <span className="text-brand-green">Operational</span>
              </div>
              <div className="flex items-center gap-3">
                <ShieldCheck className="w-5 h-5 text-brand-green" />
                <div className="font-mono text-xs text-white">PROTO-SEC-8472-IN</div>
              </div>
            </div>
          </div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {COUNTRY_CATEGORIES.map((cat, i) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
            >
              <Link href={`/marketplace/${country}/${cat.path}`}>
                <ListingCard className="p-0 overflow-hidden border-brand-border bg-brand-surface group hover:border-brand-green transition-all h-full flex flex-col">
                  <div className={cn("h-32 bg-gradient-to-br relative flex items-center justify-center overflow-hidden", cat.color)}>
                    <span className="text-6xl group-hover:scale-110 transition-transform duration-500">{cat.icon}</span>
                    <div className="absolute inset-0 bg-brand-void/20" />
                  </div>
                  <div className="p-8 space-y-6 flex-1 flex flex-col">
                    <div className="space-y-2 flex-1">
                      <h3 className="text-2xl font-bold text-white group-hover:text-brand-green transition-colors leading-tight">
                        {cat.name}
                      </h3>
                      <p className="text-xs text-text-muted leading-relaxed font-mono uppercase tracking-widest">
                        {cat.description}
                      </p>
                    </div>
                    
                    <div className="pt-6 border-t border-brand-border flex items-center justify-between">
                      <div className="text-[10px] font-bold text-text-ghost uppercase">
                        {cat.itemCount} Active Listings
                      </div>
                      <ChevronRight className="w-5 h-5 text-text-ghost group-hover:text-brand-green group-hover:translate-x-1 transition-all" />
                    </div>
                  </div>
                </ListingCard>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Local Node Activity */}
        <section className="mt-32 space-y-8">
          <div className="flex items-center gap-3 text-brand-green font-bold text-xs uppercase tracking-[0.3em]">
            <Terminal className="w-4 h-4" /> Live Node Telemetry
          </div>
          <ListingCard className="p-8 bg-brand-void border-brand-border">
            <div className="space-y-4 font-mono text-[11px] text-text-muted">
              <div className="flex gap-4">
                <span className="text-brand-green">[OK]</span>
                <span>Initializing localized trade handshake for {formattedCountry} Node...</span>
              </div>
              <div className="flex gap-4">
                <span className="text-brand-green">[OK]</span>
                <span>Synchronizing commodity inventory with central registry...</span>
              </div>
              <div className="flex gap-4">
                <span className="text-brand-green">[OK]</span>
                <span>Escrow layer verified for node settlements.</span>
              </div>
              <div className="flex gap-4">
                <span className="text-brand-green animate-pulse">[_]</span>
                <span className="text-white">Awaiting trade broadcast...</span>
              </div>
            </div>
          </ListingCard>
        </section>
      </main>

      <Footer />
    </div>
  );
}
