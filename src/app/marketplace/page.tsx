"use client"

import React, { useState } from 'react';
import { Navbar } from '@/components/layout/navbar';
import { Footer } from '@/components/layout/footer';
import { ListingCard, Badge } from '@/components/ui/ListingCard';
import { AppButton } from '@/components/ui/AppButton';
import { MARKETPLACE_PRODUCTS } from '@/data/mockData';
import { 
  Search, 
  Filter, 
  Globe, 
  ShieldCheck, 
  ArrowRight, 
  ChevronRight,
  TrendingUp,
  Lock
} from 'lucide-react';
import Link from 'next/link';

export default function MarketplaceHub() {
  return (
    <div className="min-h-screen bg-[#0B0C0F]">
      <Navbar />
      
      <main className="container max-w-[1440px] mx-auto px-6 pt-44 pb-32">
        <header className="mb-20 space-y-8">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-[#39FF14]/10 flex items-center justify-center text-[#39FF14] border border-[#39FF14]/20">
              <Lock className="w-5 h-5" />
            </div>
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight uppercase">
              Global <span className="text-[#39FF14]">Marketplace.</span>
            </h1>
          </div>

          <div className="flex flex-col md:flex-row items-center gap-4 py-4 border-y border-[#252A33] bg-[#111318]/50">
            <div className="relative flex-1 group w-full">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#6B7280]" />
              <input 
                placeholder="Search commodities, guides, or nodes..." 
                className="pl-11 h-12 w-full bg-transparent border-none text-sm focus:ring-0 text-white placeholder:text-[#3D4450] font-mono"
              />
            </div>
            <div className="h-8 w-px bg-[#252A33] hidden md:block" />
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

        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {MARKETPLACE_PRODUCTS.map((item, idx) => (
            <ListingCard key={item.id} index={idx} className="p-0 border-[#252A33] bg-[#111318] overflow-hidden group">
              <div className="flex flex-col h-full">
                <div className="bg-[#0B0C0F] relative h-48">
                  <div className="absolute inset-0 bg-gradient-to-br from-[#39FF14]/10 to-transparent" />
                  <div className="absolute inset-0 flex items-center justify-center opacity-20">
                    <ShieldCheck className="w-24 h-24 text-[#39FF14]" />
                  </div>
                  <div className="absolute top-4 left-4">
                    <Badge variant="success" className="font-mono text-[8px]">{item.category}</Badge>
                  </div>
                </div>
                <div className="p-8 space-y-6 flex-1 flex flex-col">
                  <div className="flex justify-between items-start">
                    <div>
                      <div className="text-[10px] font-bold text-[#39FF14] uppercase font-mono">{item.region}</div>
                      <h3 className="text-2xl font-bold text-white group-hover:text-[#39FF14] transition-colors">{item.title}</h3>
                    </div>
                    <div className="text-right">
                      <div className="text-xl font-bold text-white font-mono">{item.price} <span className="text-[10px] text-[#6B7280]">USDT</span></div>
                      <div className="text-[9px] text-[#6B7280] font-bold uppercase tracking-widest">≈ {item.crypto_price} ETH</div>
                    </div>
                  </div>

                  <p className="text-sm text-[#C8CDD8] leading-relaxed line-clamp-2 flex-1">{item.description}</p>

                  <div className="flex items-center justify-between pt-6 border-t border-[#252A33]">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-md bg-[#181B21] border border-[#252A33] flex items-center justify-center font-bold text-xs text-[#39FF14]">
                        {item.seller.charAt(0)}
                      </div>
                      <div>
                        <div className="text-[10px] font-bold text-white">{item.seller}</div>
                        <div className="text-[9px] text-[#6B7280] font-bold uppercase tracking-widest">Verified Node</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-[9px] font-bold text-[#6B7280] uppercase tracking-widest">Rating</div>
                      <div className="text-xs font-bold text-white font-mono">⭐ {item.rating}</div>
                    </div>
                  </div>

                  <AppButton className="w-full font-mono text-[10px] uppercase h-10">
                    Secure Escrow <ArrowRight className="w-3 h-3 ml-2" />
                  </AppButton>
                </div>
              </div>
            </ListingCard>
          ))}
        </section>
      </main>
      <Footer />
    </div>
  );
}