"use client"

import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { motion } from "framer-motion";
import { ArrowRight, GraduationCap, ShoppingBag, MessageSquare, Shield, Zap, Globe } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

const HERO_TITLE_CLASSES = "text-6xl md:text-[80px] font-bold leading-[0.95] tracking-tight text-white max-w-2xl";
const HERO_LABEL_CLASSES = "text-[12px] font-bold text-[hsl(var(--green-neon))] uppercase tracking-[0.2em]";
const TERMINAL_CONTAINER_CLASSES = "bg-[hsl(var(--bg-surface))] border border-[hsl(var(--bg-border))] rounded-[8px] overflow-hidden shadow-2xl";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[hsl(var(--bg-base))] text-[hsl(var(--text-primary))]">
      <Navbar />
      
      <section className="h-screen flex items-center justify-center pt-20 px-6 relative overflow-hidden bg-black">
        <div className="container max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-10">
            <div className="space-y-6">
              <span className={HERO_LABEL_CLASSES}>GLOBAL EDUCATION & MARKETPLACE</span>
              <h1 className={HERO_TITLE_CLASSES}>
                The Underground<br />
                Marketplace Where<br />
                The World <span className="text-[hsl(var(--green-neon))]">Trades.</span>
              </h1>
              <p className="text-[hsl(var(--text-secondary))] text-lg md:text-xl max-w-lg leading-relaxed">
                343 teachers. 49 countries. Every product imaginable. One crypto-powered platform.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-4">
              <Link href="/marketplace">
                <button className="btn-primary h-[60px] px-10 text-lg flex items-center gap-3">
                  Start Trading <ArrowRight className="w-5 h-5" />
                </button>
              </Link>
              <Link href="/education">
                <button className="btn-secondary h-[60px] px-10 text-lg">Watch Demo</button>
              </Link>
            </div>

            <p className="text-[13px] text-[hsl(var(--text-muted))] font-medium">
              Trusted by 3,430 students across 7 regions
            </p>
          </div>

          <div className="lg:col-span-5 hidden lg:block">
            <TerminalPanel />
          </div>
        </div>
      </section>

      <section className="bg-[hsl(var(--bg-surface))] border-y border-[hsl(var(--bg-border))] h-20 flex items-center">
        <div className="container max-w-[1440px] mx-auto px-8 flex justify-between items-center">
          <StatItem value="3,430" label="STUDENTS" />
          <div className="h-10 w-px bg-[hsl(var(--bg-border))]" />
          <StatItem value="343" label="TEACHERS" />
          <div className="h-10 w-px bg-[hsl(var(--bg-border))]" />
          <StatItem value="49" label="COUNTRIES" />
          <div className="h-10 w-px bg-[hsl(var(--bg-border))]" />
          <StatItem value="847.32" label="ETH PROCESSED" />
        </div>
      </section>

      <main className="container max-w-[1440px] mx-auto px-6 space-y-32 py-32">
        <section className="space-y-16">
          <div className="space-y-4">
            <span className={HERO_LABEL_CLASSES}>WHAT WE BUILD</span>
            <h2 className="text-5xl font-bold text-white">Three platforms.<br />One ecosystem.</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <FeatureCard 
              icon={<GraduationCap className="w-6 h-6" />}
              title="Education"
              desc="Private 1-on-1 classes with 343 expert teachers. Every subject. Every timezone."
              link="/education"
              linkText="Browse Teachers"
              color="bg-[hsl(var(--green-neon))]"
            />
            <FeatureCard 
              icon={<ShoppingBag className="w-6 h-6" />}
              title="Marketplace"
              desc="Electronics, fashion, food, travel and events. All paid in cryptocurrency."
              link="/marketplace"
              linkText="Open Marketplace"
              color="bg-[hsl(var(--crypto))]"
            />
            <FeatureCard 
              icon={<MessageSquare className="w-6 h-6" />}
              title="Community"
              desc="47,832 forum posts. Students and teachers from 49 countries. Your people."
              link="/forums"
              linkText="Join Community"
              color="bg-[hsl(var(--info))]"
            />
          </div>
        </section>

        <section className="space-y-12">
          <div className="flex items-end justify-between border-b border-[hsl(var(--bg-border))] pb-8">
            <div className="space-y-4">
              <span className={HERO_LABEL_CLASSES}>TOP TEACHERS</span>
              <h2 className="text-5xl font-bold text-white">Learn from the best.</h2>
            </div>
            <Link href="/education" className="text-[hsl(var(--text-muted))] hover:text-white transition-colors font-bold text-sm uppercase tracking-widest pb-2">
              Browse All Teachers →
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { name: "Priya Sharma", sub: "Chemistry", flag: "🇮🇳", rate: "12 USDT", rating: "4.9" },
              { name: "Yuki Tanaka", sub: "Calculus", flag: "🇯🇵", rate: "0.02 ETH", rating: "4.9" },
              { name: "James Wright", sub: "Physics", flag: "🇿🇦", rate: "35 USDT", rating: "4.8" },
              { name: "Emily Chen", sub: "Coding", flag: "🇸🇬", rate: "0.015 ETH", rating: "4.7" },
            ].map((t, i) => (
              <div key={i} className="mu-card group cursor-pointer">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-14 h-14 rounded-[6px] bg-[hsl(var(--bg-elevated))] overflow-hidden border border-[hsl(var(--bg-border))] group-hover:border-[hsl(var(--green-neon))] transition-all">
                    <img src={`https://picsum.photos/seed/tch-${i}/100/100`} className="w-full h-full object-cover" alt={t.name} />
                  </div>
                  <div>
                    <h4 className="font-bold text-white">{t.name}</h4>
                    <p className="text-[12px] text-[hsl(var(--text-muted))] uppercase font-bold">{t.sub} • {t.flag}</p>
                  </div>
                </div>
                <div className="flex items-center justify-between pt-4 border-t border-[hsl(var(--bg-border))]">
                  <div className="mono font-bold text-[hsl(var(--green-neon))]">{t.rate}</div>
                  <div className="mono text-[13px] text-white">⭐ {t.rating}</div>
                </div>
              </div>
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
    <div className="flex flex-col items-center text-center">
      <span className="mono text-2xl font-bold text-white">{value}</span>
      <span className="text-[10px] text-[hsl(var(--text-muted))] font-bold tracking-widest mt-1">{label}</span>
    </div>
  );
}

function FeatureCard({ icon, title, desc, link, linkText, color }: any) {
  return (
    <div className="mu-card group">
      <div className={cn("w-12 h-12 rounded-[6px] flex items-center justify-center mb-8 transition-transform group-hover:scale-110", color)}>
        {icon}
      </div>
      <h3 className="text-2xl font-bold text-white mb-4">{title}</h3>
      <p className="text-[hsl(var(--text-secondary))] leading-relaxed mb-10">{desc}</p>
      <Link href={link} className="text-sm font-bold text-[hsl(var(--green-neon))] uppercase tracking-widest hover:underline">
        → {linkText}
      </Link>
    </div>
  );
}

function TerminalPanel() {
  const [lines, setLines] = useState<string[]>([]);
  
  const activeLines = [
    "> platform.status()",
    "✓ All systems operational",
    "> market.stats()",
    "Students online:    247",
    "Classes live:        12",
    "Orders processing:    8",
    "ETH processed:  847.32",
    "> top.teachers()",
    "#1  Priya Sharma    ⭐ 4.9",
    "#2  Yuki Tanaka     ⭐ 4.9",
    "#3  James Wright    ⭐ 4.8",
    "> _"
  ];

  useEffect(() => {
    setLines([]);
    let currentLine = 0;
    const interval = setInterval(() => {
      if (currentLine < activeLines.length) {
        setLines(prev => [...prev, activeLines[currentLine]]);
        currentLine++;
      } else {
        clearInterval(interval);
      }
    }, 200);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className={TERMINAL_CONTAINER_CLASSES}>
      <div className="bg-[hsl(var(--bg-base))] border-b border-[hsl(var(--bg-border))] h-10 px-4 flex items-center justify-between">
        <div className="flex gap-2">
          <div className="w-2.5 h-2.5 rounded-full bg-[hsl(var(--error))] opacity-50" />
          <div className="w-2.5 h-2.5 rounded-full bg-[hsl(var(--warning))] opacity-50" />
          <div className="w-2.5 h-2.5 rounded-full bg-[hsl(var(--success))] opacity-50" />
        </div>
        <span className="mono text-[11px] text-[hsl(var(--text-muted))] uppercase tracking-widest">
          market_underworld.io — live
        </span>
      </div>
      <div className="p-6 h-[320px] mono text-[13px] space-y-2 overflow-y-auto no-scrollbar">
        {lines.map((line, i) => (
          <div key={i} className={cn(
            line?.startsWith('>') ? "text-[hsl(var(--text-muted))]" : 
            (line?.includes('✓') || line?.includes('+')) ? "text-[hsl(var(--green-neon))]" : 
            (line?.includes('⭐') || line?.includes('-')) ? "text-white" : "text-[hsl(var(--text-secondary))]"
          )}>
            {line}
            {line === "> _" && <span className="animate-cursor ml-1">_</span>}
          </div>
        ))}
      </div>
    </div>
  );
}