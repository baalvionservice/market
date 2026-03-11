"use client"

import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { motion } from "framer-motion";
import { ArrowRight, GraduationCap, ShoppingBag, MessageSquare, Shield, Zap, Globe, Star } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[hsl(var(--bg-base))] text-[hsl(var(--text-primary))]">
      <Navbar />
      
      {/* Hero Section */}
      <section className="h-screen flex items-center justify-center pt-20 px-6 relative overflow-hidden bg-black">
        <div className="container max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-7 space-y-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-6"
            >
              <span className="text-[12px] font-bold text-[hsl(var(--green-neon))] uppercase tracking-[0.2em]">
                GLOBAL EDUCATION & MARKETPLACE
              </span>
              <h1 className="text-6xl md:text-[80px] font-bold leading-[0.95] tracking-tight text-white max-w-2xl">
                The Underground<br />
                Marketplace Where<br />
                The World <span className="text-[hsl(var(--green-neon))]">Trades.</span>
              </h1>
              <p className="text-[hsl(var(--text-secondary))] text-lg md:text-xl max-w-lg leading-relaxed">
                343 teachers. 49 countries. Every product imaginable. One crypto-powered platform.
              </p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex flex-col sm:flex-row items-center gap-4"
            >
              <Link href="/marketplace">
                <button className="btn-primary h-[60px] px-10 text-lg flex items-center gap-3">
                  Start Trading <ArrowRight className="w-5 h-5" />
                </button>
              </Link>
              <Link href="/education">
                <button className="btn-secondary h-[60px] px-10 text-lg">
                  Watch Demo
                </button>
              </Link>
            </motion.div>

            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="text-[13px] text-[hsl(var(--text-muted))] font-medium"
            >
              Trusted by 3,430 students across 7 regions
            </motion.p>
          </div>

          <div className="lg:col-span-5 hidden lg:block">
            <TerminalPanel />
          </div>
        </div>
      </section>

      {/* Stats Bar */}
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

      {/* Feature Sections */}
      <main className="container max-w-[1440px] mx-auto px-6 space-y-32 py-32">
        
        {/* Ecosystem Overview */}
        <section className="space-y-16">
          <div className="space-y-4">
            <span className="text-[12px] font-bold text-[hsl(var(--green-neon))] uppercase tracking-[0.2em]">WHAT WE BUILD</span>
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

        {/* Teachers Preview */}
        <section className="space-y-12">
          <div className="flex items-end justify-between border-b border-[hsl(var(--bg-border))] pb-8">
            <div className="space-y-4">
              <span className="text-[12px] font-bold text-[hsl(var(--green-neon))] uppercase tracking-[0.2em]">TOP TEACHERS</span>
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
                    <img src={`https://picsum.photos/seed/tch-${i}/100/100`} className="w-full h-full object-cover" alt="" />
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

        {/* Crypto Native */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
          <div className="space-y-10">
            <div className="space-y-4">
              <span className="text-[12px] font-bold text-[hsl(var(--green-neon))] uppercase tracking-[0.2em]">CRYPTO PAYMENTS</span>
              <h2 className="text-5xl font-bold text-white leading-tight">Pay with crypto.<br />Earn in crypto.</h2>
              <p className="text-[hsl(var(--text-secondary))] text-lg leading-relaxed max-w-lg">
                Every transaction on Market Underworld runs on cryptocurrency. No banks. No delays. No borders.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              <TrustItem icon={<Zap className="w-5 h-5" />} text="Instant settlement" />
              <TrustItem icon={<Shield className="w-5 h-5" />} text="Non-custodial wallets" />
              <TrustItem icon={<Globe className="w-5 h-5" />} text="Send to 49 countries" />
              <TrustItem icon={<ShoppingBag className="w-5 h-5" />} text="Earn cashback in ETH" />
            </div>

            <Link href="/student/dashboard/wallet">
              <button className="btn-primary mt-4">Open Wallet →</button>
            </Link>
          </div>

          <TerminalPanel variant="wallet" />
        </section>

        {/* Social Proof */}
        <section className="space-y-16">
          <div className="text-center space-y-4">
            <span className="text-[12px] font-bold text-[hsl(var(--green-neon))] uppercase tracking-[0.2em]">WHAT THEY SAY</span>
            <h2 className="text-5xl font-bold text-white">The numbers speak.</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { q: "My private teacher from Tokyo helped me master calculus in 3 weeks. Paying in USDT was seamless. High precision learning.", a: "Aryan M.", r: "Student", f: "🇮🇳" },
              { q: "MU is unlike anything else. I found a teacher from my exact timezone and language. Worth every satoshi.", a: "Elena K.", r: "Learner", f: "🇩🇪" },
              { q: "Bought gear, booked a flight, AND hired a tutor — all on one platform. Mind blown at the convenience.", a: "Marcus T.", r: "Trader", f: "🇺🇸" }
            ].map((t, i) => (
              <div key={i} className="mu-card space-y-10 h-full flex flex-col justify-between">
                <p className="text-[hsl(var(--text-secondary))] text-lg leading-relaxed">"{t.q}"</p>
                <div className="flex items-center gap-4">
                  <div className="w-8 h-8 rounded-full bg-[hsl(var(--bg-elevated))] overflow-hidden border border-[hsl(var(--bg-border))]">
                    <img src={`https://picsum.photos/seed/user-${i}/100/100`} alt="" />
                  </div>
                  <div>
                    <h4 className="font-bold text-white text-sm">{t.a} {t.f}</h4>
                    <p className="text-[10px] text-[hsl(var(--text-muted))] font-bold uppercase">{t.r}</p>
                  </div>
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
  )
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
  )
}

function TrustItem({ icon, text }: any) {
  return (
    <div className="flex items-center gap-4">
      <div className="w-10 h-10 rounded-[6px] bg-[hsl(var(--bg-surface))] border border-[hsl(var(--bg-border))] flex items-center justify-center text-[hsl(var(--green-neon))]">
        {icon}
      </div>
      <span className="font-bold text-white text-sm">{text}</span>
    </div>
  )
}

function TerminalPanel({ variant = "live" }: { variant?: "live" | "wallet" }) {
  const [lines, setLines] = useState<string[]>([]);
  
  const liveLines = [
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

  const walletLines = [
    "> wallet.balance()",
    "ETH: 0.842 ($2,447)",
    "BTC: 0.003 ($187)",
    "> wallet.history()",
    "Mar 10: -0.02 ETH (Class)",
    "Mar 09: +0.10 ETH (Deposit)",
    "Mar 08: -45.00 USDT (Market)",
    "> _"
  ];

  const activeLines = variant === "live" ? liveLines : walletLines;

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
    }, 400);
    return () => clearInterval(interval);
  }, [variant]);

  return (
    <div className="bg-[hsl(var(--bg-surface))] border border-[hsl(var(--bg-border))] rounded-[8px] overflow-hidden shadow-2xl">
      <div className="bg-[hsl(var(--bg-base))] border-b border-[hsl(var(--bg-border))] h-10 px-4 flex items-center justify-between">
        <div className="flex gap-2">
          <div className="w-2.5 h-2.5 rounded-full bg-[hsl(var(--error))] opacity-50" />
          <div className="w-2.5 h-2.5 rounded-full bg-[hsl(var(--warning))] opacity-50" />
          <div className="w-2.5 h-2.5 rounded-full bg-[hsl(var(--success))] opacity-50" />
        </div>
        <span className="mono text-[11px] text-[hsl(var(--text-muted))] uppercase tracking-widest">
          market_underworld.io — {variant}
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