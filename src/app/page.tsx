"use client"

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, Globe, Zap, Users, MessageSquare, Terminal as TerminalIcon } from 'lucide-react';
import { Navbar } from '@/components/layout/navbar';
import { Footer } from '@/components/layout/footer';
import { AppButton } from '@/components/ui/AppButton';
import { ListingCard } from '@/components/ui/ListingCard';
import { REGIONS, STATS } from '@/data/mockData';
import { cn } from '@/lib/utils';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#0B0C0F]">
      <Navbar />
      
      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center pt-20 px-6 bg-black relative overflow-hidden scanline">
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          <div className="lg:col-span-7 space-y-10">
            <div className="space-y-6">
              <span className="text-[12px] font-bold text-[#39FF14] uppercase tracking-[0.2em]">GLOBAL EDUCATION & MARKETPLACE</span>
              <h1 className="text-[48px] md:text-[72px] font-bold leading-[0.95] tracking-tight text-white">
                The Underground<br />
                Marketplace Where<br />
                The World <span className="text-[#39FF14]">Trades.</span>
              </h1>
              <p className="text-[#C8CDD8] text-lg md:text-xl max-w-lg leading-relaxed">
                343 teachers. 49 countries. Every product imaginable. One crypto-powered platform.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-4">
              <Link href="/marketplace">
                <AppButton size="xl" className="w-full sm:w-auto">
                  Start Trading <ArrowRight className="ml-2 w-5 h-5" />
                </AppButton>
              </Link>
              <Link href="/education">
                <AppButton variant="secondary" size="xl" className="w-full sm:w-auto">Enter Forums</AppButton>
              </Link>
            </div>

            <p className="text-[13px] text-[#6B7280] font-medium">
              Trusted by 3,430 students across 7 regions
            </p>
          </div>

          <div className="lg:col-span-5 hidden lg:block">
            <TerminalPanel />
          </div>
        </div>
      </section>

      {/* Regions Grid */}
      <section className="py-32 container mx-auto px-6">
        <div className="mb-16">
          <span className="text-[12px] font-bold text-[#39FF14] uppercase tracking-[0.2em]">INTELLIGENCE NODES</span>
          <h2 className="text-4xl font-bold text-white mt-4">Global Regions.</h2>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {REGIONS.map((reg, idx) => (
            <Link key={reg.id} href={`/education?region=${reg.id}`}>
              <ListingCard index={idx} className="group cursor-pointer hover:border-[#39FF14] transition-all">
                <div className="text-4xl mb-6">{reg.icon}</div>
                <h3 className="text-xl font-bold text-white mb-2">{reg.name}</h3>
                <div className="flex justify-between items-center pt-4 border-t border-[#252A33] mt-4">
                  <div className="text-[10px] font-bold text-[#6B7280] uppercase">{reg.teachers} Teachers</div>
                  <div className="flex items-center gap-1.5">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#39FF14] animate-pulse" />
                    <span className="text-[10px] font-bold text-[#39FF14] uppercase">{reg.sessions} Live</span>
                  </div>
                </div>
              </ListingCard>
            </Link>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
}

function TerminalPanel() {
  const [lines, setLines] = useState<string[]>([]);
  
  useEffect(() => {
    const defaultLines = [
      "> platform.status()",
      "✓ All systems operational",
      "> market.stats()",
      "Students online:    247",
      "Classes live:        12",
      "Orders processing:    8",
      "ETH processed:  847.32",
      "> _"
    ];

    let currentLine = 0;
    const interval = setInterval(() => {
      if (currentLine < defaultLines.length) {
        setLines(prev => [...prev, defaultLines[currentLine]]);
        currentLine++;
      } else {
        clearInterval(interval);
      }
    }, 200);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-[#111318] border border-[#252A33] rounded-lg overflow-hidden shadow-2xl">
      <div className="bg-[#0B0C0F] border-b border-[#252A33] h-10 px-4 flex items-center justify-between">
        <div className="flex gap-2">
          <div className="w-2.5 h-2.5 rounded-full bg-[#EF4444] opacity-50" />
          <div className="w-2.5 h-2.5 rounded-full bg-[#F59E0B] opacity-50" />
          <div className="w-2.5 h-2.5 rounded-full bg-[#39FF14] opacity-50" />
        </div>
        <span className="font-mono text-[11px] text-[#6B7280] uppercase tracking-widest">
          market_underworld.io — live
        </span>
      </div>
      <div className="p-6 h-[320px] font-mono text-[13px] space-y-2 overflow-y-auto no-scrollbar">
        {lines.map((line, i) => (
          <div key={i} className={cn(
            line && line.startsWith('>') ? "text-[#6B7280]" : 
            line && line.includes('✓') ? "text-[#39FF14]" : "text-[#C8CDD8]"
          )}>
            {line}
          </div>
        ))}
      </div>
    </div>
  );
}