/**
 * @fileOverview Market Underworld landing page.
 */

"use client"

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, GraduationCap, ShoppingBag, MessageSquare } from 'lucide-react';
import { Navbar } from '@/components/layout/navbar';
import { Footer } from '@/components/layout/footer';
import { AppButton } from '@/components/ui/AppButton';
import { ListingCard } from '@/components/ui/ListingCard';
import { TERMINAL_LINES, TOP_TEACHERS } from '@/data/mockData';
import { cn } from '@/lib/utils';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-brand-base">
      <Navbar />
      
      <section className="min-h-screen flex items-center justify-center pt-20 px-6 bg-brand-void relative overflow-hidden">
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          {/* Left Column */}
          <div className="lg:col-span-7 space-y-10">
            <div className="space-y-6">
              <span className="text-[12px] font-bold text-brand-green uppercase tracking-[0.2em]">GLOBAL EDUCATION & MARKETPLACE</span>
              <h1 className="text-[40px] md:text-[72px] font-bold leading-[0.95] tracking-tight text-white max-w-2xl font-display">
                The Underground<br />
                Marketplace Where<br />
                The World <span className="text-brand-green">Trades.</span>
              </h1>
              <p className="text-text-secondary text-lg md:text-xl max-w-lg leading-relaxed">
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
                <AppButton variant="secondary" size="xl" className="w-full sm:w-auto">Watch Demo</AppButton>
              </Link>
            </div>

            <p className="text-[13px] text-text-muted font-medium">
              Trusted by 3,430 students across 7 regions
            </p>
          </div>

          {/* Right Column */}
          <div className="lg:col-span-5 hidden lg:block">
            <TerminalPanel />
          </div>
        </div>
      </section>

      {/* Stats Strip */}
      <section className="bg-brand-surface border-y border-brand-border h-20 flex items-center">
        <div className="max-w-[1440px] mx-auto px-8 w-full flex justify-between items-center divide-x divide-brand-border">
          <StatItem value="3,430" label="STUDENTS" />
          <StatItem value="343" label="TEACHERS" />
          <StatItem value="49" label="COUNTRIES" />
          <StatItem value="847.32" label="ETH PROCESSED" />
        </div>
      </section>

      <main className="max-w-[1440px] mx-auto px-6 space-y-32 py-32">
        {/* Core Vertical Section */}
        <section className="space-y-16">
          <div className="space-y-4">
            <span className="text-[12px] font-bold text-brand-green uppercase tracking-[0.2em]">WHAT WE BUILD</span>
            <h2 className="text-5xl font-bold text-white font-display">Three platforms.<br />One ecosystem.</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <FeatureCard 
              icon={<GraduationCap className="w-6 h-6" />}
              title="Education"
              desc="Private 1-on-1 classes with 343 expert teachers. Every subject. Every timezone."
              link="/education"
              linkText="Browse Teachers"
              color="bg-brand-green"
            />
            <FeatureCard 
              icon={<ShoppingBag className="w-6 h-6" />}
              title="Marketplace"
              desc="Electronics, fashion, food, travel and events. All paid in cryptocurrency."
              link="/marketplace"
              linkText="Open Marketplace"
              color="bg-semantic-crypto"
            />
            <FeatureCard 
              icon={<MessageSquare className="w-6 h-6" />}
              title="Community"
              desc="47,832 forum posts. Students and teachers from 49 countries. Your people."
              link="/forums"
              linkText="Join Community"
              color="bg-semantic-info"
            />
          </div>
        </section>

        {/* Featured Teachers Section */}
        <section className="space-y-12">
          <div className="flex items-end justify-between border-b border-brand-border pb-8">
            <div className="space-y-4">
              <span className="text-[12px] font-bold text-brand-green uppercase tracking-[0.2em]">TOP TEACHERS</span>
              <h2 className="text-5xl font-bold text-white font-display">Learn from the best.</h2>
            </div>
            <Link href="/education" className="text-text-muted hover:text-white transition-colors font-bold text-sm uppercase tracking-widest pb-2">
              Browse All Teachers →
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {TOP_TEACHERS.map((t, i) => (
              <ListingCard key={t.id} index={i} className="group cursor-pointer">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-14 h-14 rounded-md overflow-hidden border border-brand-border group-hover:border-brand-green transition-all">
                    <img src={t.avatar} className="w-full h-full object-cover" alt={t.name} />
                  </div>
                  <div>
                    <h4 className="font-bold text-white">{t.name}</h4>
                    <p className="text-[12px] text-text-muted uppercase font-bold">{t.subject} • {t.country}</p>
                  </div>
                </div>
                <div className="flex items-center justify-between pt-4 border-t border-brand-border font-mono">
                  <div className="font-bold text-brand-green">{t.rate}</div>
                  <div className="text-[13px] text-white">⭐ {t.rating}</div>
                </div>
              </ListingCard>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

function StatItem({ value, label }: { value: string, label: string }) {
  return (
    <div className="flex-1 flex flex-col items-center text-center px-4">
      <span className="font-mono text-2xl font-bold text-white">{value}</span>
      <span className="text-[10px] text-text-muted font-bold tracking-widest mt-1">{label}</span>
    </div>
  );
}

function FeatureCard({ icon, title, desc, link, linkText, color }: any) {
  return (
    <ListingCard className="group">
      <div className={cn("w-12 h-12 rounded-md flex items-center justify-center mb-8 transition-transform group-hover:scale-110", color)}>
        {React.cloneElement(icon, { className: "w-6 h-6 text-brand-void" })}
      </div>
      <h3 className="text-2xl font-bold text-white mb-4 font-display">{title}</h3>
      <p className="text-text-secondary leading-relaxed mb-10">{desc}</p>
      <Link href={link} className="text-sm font-bold text-brand-green uppercase tracking-widest hover:underline">
        → {linkText}
      </Link>
    </ListingCard>
  );
}

function TerminalPanel() {
  const [lines, setLines] = useState<string[]>([]);
  
  useEffect(() => {
    setLines([]);
    let currentLine = 0;
    const interval = setInterval(() => {
      if (currentLine < TERMINAL_LINES.length) {
        setLines(prev => [...prev, TERMINAL_LINES[currentLine]]);
        currentLine++;
      } else {
        clearInterval(interval);
      }
    }, 250);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-brand-surface border border-brand-border rounded-lg overflow-hidden shadow-2xl">
      <div className="bg-brand-base border-b border-brand-border h-10 px-4 flex items-center justify-between">
        <div className="flex gap-2">
          <div className="w-2.5 h-2.5 rounded-full bg-semantic-error opacity-50" />
          <div className="w-2.5 h-2.5 rounded-full bg-semantic-warning opacity-50" />
          <div className="w-2.5 h-2.5 rounded-full bg-semantic-success opacity-50" />
        </div>
        <span className="font-mono text-[11px] text-text-muted uppercase tracking-widest">
          market_underworld.io — live
        </span>
      </div>
      <div className="p-6 h-[320px] font-mono text-[13px] space-y-2 overflow-y-auto no-scrollbar">
        {lines.map((line, i) => (
          <div key={i} className={cn(
            line?.startsWith('>') ? "text-text-muted" : 
            (line?.includes('✓') || line?.includes('+')) ? "text-brand-green" : 
            (line?.includes('⭐') || line?.includes('-')) ? "text-white" : "text-text-secondary"
          )}>
            {line}
            {line === "> _" && <span className="animate-cursor-blink ml-1">_</span>}
          </div>
        ))}
      </div>
    </div>
  );
}
