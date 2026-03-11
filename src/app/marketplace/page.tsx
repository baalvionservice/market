
"use client"

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Navbar } from '@/components/layout/navbar';
import { Footer } from '@/components/layout/footer';
import { ListingCard, Badge } from '@/components/ui/ListingCard';
import { AppButton } from '@/components/ui/AppButton';
import { MARKETPLACE_CATEGORIES, MOCK_LISTINGS } from '@/lib/mock-marketplace-data';
import { 
  Search, 
  Filter, 
  Globe, 
  ShieldCheck, 
  ArrowRight, 
  ChevronRight,
  TrendingUp,
  Lock,
  ArrowUpRight
} from 'lucide-react';
import { cn } from '@/lib/utils';
import Link from 'next/link';

export default function MarketplaceHub() {
  const [searchQuery, setSearchQuery] = useState("");

  const CONTAINER_VARIANTS = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.05 } }
  };

  const ITEM_VARIANTS = {
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <div className="min-h-screen bg-brand-base text-text-primary">
      <Navbar />
      
      <main className="container max-w-[1440px] mx-auto px-6 pt-44 pb-32">
        {/* Header Section */}
        <header className="mb-20 space-y-8">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-brand-green/10 flex items-center justify-center text-brand-green border border-brand-green/20">
              <Lock className="w-5 h-5" />
            </div>
            <div className="space-y-1">
              <h1 className="text-5xl md:text-7xl font-bold tracking-tight font-display uppercase">
                Global Card Items <span className="text-brand-green">Marketplace.</span>
              </h1>
              <p className="text-text-muted font-mono text-sm uppercase tracking-widest">
                The underground node for physical commodities and digital trade intelligence.
              </p>
            </div>
          </div>

          <div className="flex flex-col md:flex-row items-center gap-4 py-4 border-y border-brand-border bg-brand-surface/50">
            <div className="relative flex-1 group w-full">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
              <input 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by category, region, or seller node..." 
                className="pl-11 h-12 w-full bg-transparent border-none text-sm focus:ring-0 text-white placeholder:text-text-ghost font-mono"
              />
            </div>
            <div className="h-8 w-px bg-brand-border hidden md:block" />
            <div className="flex items-center gap-2 px-4 w-full md:w-auto">
              <AppButton variant="secondary" size="sm" className="w-full md:w-auto font-mono text-[10px] uppercase">
                <Globe className="w-3 h-3 mr-2" /> All Regions
              </AppButton>
              <AppButton variant="secondary" size="sm" className="w-full md:w-auto font-mono text-[10px] uppercase">
                <Filter className="w-3 h-3 mr-2" /> Sort by Reputation
              </AppButton>
            </div>
          </div>
        </header>

        {/* Categories Grid */}
        <section className="mb-32">
          <h2 className="text-xl font-bold mb-10 flex items-center gap-3 text-text-muted font-mono uppercase tracking-[0.2em]">
            <TrendingUp className="w-4 h-4 text-brand-green" /> Select Trade Vertical
          </h2>
          <motion.div 
            variants={CONTAINER_VARIANTS}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {MARKETPLACE_CATEGORIES.map((cat) => (
              <Link key={cat.id} href={`/marketplace/${cat.id}`}>
                <motion.div variants={ITEM_VARIANTS}>
                  <ListingCard className="group h-full p-8 border-brand-border bg-brand-surface hover:border-brand-green transition-all relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-6 opacity-[0.03] group-hover:opacity-[0.08] transition-opacity">
                      <cat.icon className="w-20 h-20" />
                    </div>
                    
                    <div className="w-12 h-12 rounded-md bg-brand-elevated flex items-center justify-center mb-8 border border-brand-border group-hover:border-brand-green transition-colors">
                      <cat.icon className="w-6 h-6 text-brand-green" />
                    </div>
                    
                    <h3 className="text-xl font-bold text-white mb-2 group-hover:text-brand-green transition-colors">{cat.name}</h3>
                    <p className="text-sm text-text-secondary leading-relaxed mb-8 h-10 line-clamp-2">{cat.description}</p>
                    
                    <div className="flex items-center justify-between pt-6 border-t border-brand-border">
                      <div className="flex flex-col">
                        <span className="text-[9px] font-bold text-text-muted uppercase tracking-widest">Type</span>
                        <span className="text-xs font-bold text-white uppercase font-mono">{cat.type}</span>
                      </div>
                      <div className="text-right">
                        <span className="text-[9px] font-bold text-text-muted uppercase tracking-widest">Volume</span>
                        <span className="text-xs font-bold text-white block font-mono">{cat.itemCount}</span>
                      </div>
                    </div>
                  </ListingCard>
                </motion.div>
              </Link>
            ))}
          </motion.div>
        </section>

        {/* Featured Listings */}
        <section>
          <div className="flex items-end justify-between mb-12">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold uppercase font-display">Active Listings</h2>
              <p className="text-text-muted text-sm font-medium">Vetted nodes currently broadcasting trade opportunities.</p>
            </div>
            <AppButton variant="ghost" size="sm" className="font-mono text-[10px] uppercase">View Global Feed →</AppButton>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {MOCK_LISTINGS.map((item) => (
              <ListingCard key={item.id} className="p-0 border-brand-border bg-brand-surface overflow-hidden group">
                <div className="flex flex-col md:flex-row h-full">
                  <div className="md:w-1/3 bg-brand-void relative min-h-[200px]">
                    <div className="absolute inset-0 bg-gradient-to-br from-brand-green/10 to-transparent" />
                    <div className="absolute inset-0 flex items-center justify-center opacity-20">
                      <item.seller.isVerified ? <ShieldCheck className="w-24 h-24 text-brand-green" /> : <Globe className="w-24 h-24" />
                    </div>
                    <div className="absolute top-4 left-4">
                      <Badge variant={item.deliveryType === 'Physical' ? 'warning' : 'success'} className="font-mono text-[8px]">
                        {item.deliveryType}
                      </Badge>
                    </div>
                  </div>
                  <div className="flex-1 p-8 space-y-6">
                    <div className="flex justify-between items-start">
                      <div>
                        <div className="text-[10px] font-bold text-brand-green uppercase tracking-widest mb-1 font-mono">{item.category}</div>
                        <h3 className="text-2xl font-bold text-white group-hover:text-brand-green transition-colors">{item.title}</h3>
                      </div>
                      <div className="text-right">
                        <div className="text-xl font-bold text-white font-mono">{item.price} <span className="text-[10px] text-text-muted">{item.currency}</span></div>
                        <div className="text-[9px] text-text-muted font-bold uppercase tracking-widest">≈ {item.cryptoPrice} ETH</div>
                      </div>
                    </div>

                    <p className="text-sm text-text-secondary leading-relaxed line-clamp-2">{item.description}</p>

                    <div className="flex items-center justify-between pt-6 border-t border-brand-border">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-md bg-brand-elevated border border-brand-border flex items-center justify-center font-bold text-xs text-brand-green">
                          {item.seller.name.charAt(0)}
                        </div>
                        <div>
                          <div className="text-[10px] font-bold text-white flex items-center gap-1">
                            {item.seller.name} {item.seller.isVerified && <ShieldCheck className="w-3 h-3" />}
                          </div>
                          <div className="text-[9px] text-text-muted font-bold uppercase tracking-widest">Rep: {item.seller.reputation}</div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-[9px] font-bold text-text-muted uppercase tracking-widest">{item.region}</div>
                        <div className="text-[10px] font-bold text-white">{item.location.country}</div>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <Link href={`/marketplace/listing/${item.id}`} className="w-full">
                        <AppButton variant="secondary" size="sm" className="w-full font-mono text-[10px] uppercase h-10">Details</AppButton>
                      </Link>
                      <AppButton size="sm" className="w-full font-mono text-[10px] uppercase h-10">
                        Secure Escrow <ArrowRight className="w-3 h-3 ml-2" />
                      </AppButton>
                    </div>
                  </div>
                </div>
              </ListingCard>
            ))}
          </div>
        </section>

        {/* Escrow Explanation */}
        <section className="mt-32 p-12 bg-brand-surface border border-brand-border rounded-lg relative overflow-hidden">
          <div className="absolute top-0 right-0 p-12 opacity-[0.03]">
            <ShieldCheck className="w-64 h-64 text-brand-green" />
          </div>
          <div className="max-w-2xl space-y-8 relative z-10">
            <Badge variant="success">🛡️ MU Escrow Protocol 2.0</Badge>
            <h2 className="text-4xl font-bold font-display uppercase leading-tight">Trade with Absolute <br />Crypto Certainty.</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-4">
              {[
                { label: 'Funds Held', text: 'Crypto is locked in an immutable smart contract vault.' },
                { label: 'Verify Quality', text: 'Buyer validates digital access or physical cargo arrival.' },
                { label: 'Instant Payout', text: 'Funds released to seller upon mutual node verification.' }
              ].map((step, i) => (
                <div key={i} className="space-y-2">
                  <div className="text-brand-green font-mono text-xl font-bold">0{i+1}</div>
                  <div className="text-sm font-bold text-white uppercase tracking-widest">{step.label}</div>
                  <p className="text-xs text-text-muted leading-relaxed">{step.text}</p>
                </div>
              ))}
            </div>
            <AppButton className="px-10 h-14 uppercase font-mono text-xs tracking-widest">Read Whitepaper</AppButton>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
