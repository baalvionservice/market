/**
 * @fileOverview Market Underworld Landing Page - Production Prototype.
 */

"use client"

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, Globe, Zap, Users, MessageSquare, Terminal as TerminalIcon } from 'lucide-react';
import { Navbar } from '@/components/layout/navbar';
import { Footer } from '@/components/layout/footer';
import { AppButton } from '@/components/ui/AppButton';
import { ListingCard } from '@/components/ui/ListingCard';
import { cn } from '@/lib/utils';

export default function HomePage() {
  const [regions, setRegions] = useState<any[]>([]);
  const [stats, setStats] = useState<any>(null);

  useEffect(() => {
    fetch('/api/regions').then(res => res.json()).then(setRegions);
    fetch('/api/stats').then(res => res.json()).then(setStats);
  }, []);

  return (
    <div className="min-h-screen bg-brand-base">
      <Navbar />
      
      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center pt-20 px-6 bg-brand-void relative overflow-hidden">
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          <div className="lg:col-span-7 space-y-10">
            <div className="space-y-6">
              <span className="text-[12px] font-bold text-brand-green uppercase tracking-[0.2em]">GLOBAL EDUCATION & MARKETPLACE</span>
              <h1 className="text-[48px] md:text-[72px] font-bold leading-[0.95] tracking-tight text-white font-display">
                The Underground<br />
                Marketplace Where<br />
                The World <span className="text-brand-green">Trades.</span>
              </h1>
              <p className="text-text-secondary text-lg md:text-xl max-w-lg leading-relaxed">
                {stats?.totalTeachers || '343'} teachers. 49 countries. Every product imaginable. One crypto-powered platform.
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

            <p className="text-[13px] text-text-muted font-medium">
              Trusted by {stats?.totalTeachers * 10 || '3,430'} students across 7 regions
            </p>
          </div>

          <div className="lg:col-span-5 hidden lg:block">
            <TerminalPanel stats={stats} />
          </div>
        </div>
      </section>

      {/* Regions Grid */}
      <section className="py-32 container mx-auto px-6">
        <div className="mb-16">
          <span className="text-[12px] font-bold text-brand-green uppercase tracking-[0.2em]">INTELLIGENCE NODES</span>
          <h2 className="text-4xl font-bold text-white mt-4 font-display">Global Regions.</h2>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {regions.map((reg) => (
            <Link key={reg.id} href={`/education?region=${reg.id}`}>
              <ListingCard className="group cursor-pointer hover:border-brand-green transition-all">
                <div className="text-4xl mb-6">{reg.icon}</div>
                <h3 className="text-xl font-bold text-white mb-2">{reg.name}</h3>
                <div className="flex justify-between items-center pt-4 border-t border-brand-border mt-4">
                  <div className="text-[10px] font-bold text-text-muted uppercase">{reg.teachers} Teachers</div>
                  <div className="flex items-center gap-1.5">
                    <div className="w-1.5 h-1.5 rounded-full bg-brand-green animate-pulse" />
                    <span className="text-[10px] font-bold text-brand-green uppercase">{reg.sessions} Live</span>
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

function TerminalPanel({ stats }: { stats: any }) {
  const [lines, setLines] = useState<string[]>([]);
  
  useEffect(() => {
    const defaultLines = [
      "> platform.status()",
      "✓ All systems operational",
      "> market.stats()",
      `Students online:    ${stats?.totalTeachers * 0.7 || 247}`,
      `Classes live:        ${stats?.activeSessions || 12}`,
      "Orders processing:    8",
      `ETH processed:  ${stats?.totalSales || '847.32'}`,
      "> _"
    ];

    setLines([]);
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
  }, [stats]);

  return (
    <div className="bg-brand-surface border border-brand-border rounded-lg overflow-hidden shadow-2xl">
      <div className="bg-brand-base border-b border-brand-border h-10 px-4 flex items-center justify-between">
        <div className="flex gap-2">
          <div className="w-2.5 h-2.5 rounded-full bg-red-500 opacity-50" />
          <div className="w-2.5 h-2.5 rounded-full bg-amber-500 opacity-50" />
          <div className="w-2.5 h-2.5 rounded-full bg-brand-green opacity-50" />
        </div>
        <span className="font-mono text-[11px] text-text-muted uppercase tracking-widest">
          market_underworld.io — live
        </span>
      </div>
      <div className="p-6 h-[320px] font-mono text-[13px] space-y-2 overflow-y-auto no-scrollbar">
        {lines.map((line, i) => (
          <div key={i} className={cn(
            line && line.startsWith('>') ? "text-text-muted" : 
            line && line.includes('✓') ? "text-brand-green" : "text-text-secondary"
          )}>
            {line}
          </div>
        ))}
      </div>
    </div>
  );
}
