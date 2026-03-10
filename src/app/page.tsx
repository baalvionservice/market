"use client"

import { motion } from "framer-motion"
import { Navbar } from "@/components/layout/navbar"
import { CryptoTicker } from "@/components/layout/ticker"
import { NexusButton } from "@/components/ui/nexus-button"
import { NexusCard, NexusBadge } from "@/components/ui/nexus-card"
import { Globe, GraduationCap, ShoppingBag, MessageSquare, ArrowRight, Zap, Shield, Lock, Terminal } from "lucide-react"
import Link from "next/link"

export default function Home() {
  return (
    <main className="min-h-screen bg-background grid-bg relative overflow-hidden">
      <div className="absolute inset-0 bg-black/40 z-0 pointer-events-none" />
      <CryptoTicker />
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative pt-64 pb-32 px-6">
        <div className="container mx-auto relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 border border-primary/30 bg-primary/5 mb-8">
              <span className="w-2 h-2 bg-primary animate-pulse" />
              <span className="text-[10px] font-code font-bold uppercase tracking-[0.3em] text-primary">System Integrity: Nominal</span>
            </div>
            
            <h1 className="text-7xl md:text-[10rem] font-headline font-bold mb-8 tracking-tighter leading-[0.85] italic">
              MARKET <br />
              <span className="gradient-text">UNDER WORLD</span>
            </h1>
            
            <p className="text-muted-foreground font-code text-sm md:text-lg max-w-2xl mx-auto mb-16 leading-relaxed border-l-2 border-primary/20 pl-6">
              [SYSTEM_MSG]: ACCESSING ENCRYPTED NODE... <br />
              Borderless commerce. Cryptographic education. The global elite network.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/education" className="w-full sm:w-auto">
                <NexusButton size="xl" variant="primary" className="w-full group">
                  <Terminal className="mr-2 w-4 h-4" /> Initialize Academy
                </NexusButton>
              </Link>
              <Link href="/marketplace" className="w-full sm:w-auto">
                <NexusButton size="xl" variant="secondary" className="w-full">
                  Enter Marketplace
                </NexusButton>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Security Stats */}
      <section className="py-12 border-y border-white/5 bg-black/80">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { label: 'Active Sessions', value: '42,891', icon: Shield, color: 'text-primary' },
              { label: 'Network Hashrate', value: '14.2 EH/s', icon: Zap, color: 'text-secondary' },
              { label: 'Threats Deflected', value: '1.2M+', icon: Lock, color: 'text-tertiary' },
              { label: 'Nodes Online', value: '343', icon: Globe, color: 'text-primary' },
            ].map((stat, i) => (
              <div key={i} className="flex flex-col items-center border-r border-white/5 last:border-none p-4 group">
                <stat.icon className={`w-5 h-5 mb-4 ${stat.color} opacity-50 group-hover:opacity-100 transition-opacity`} />
                <div className="text-2xl font-code font-bold tracking-tighter mb-1">{stat.value}</div>
                <div className="text-[9px] font-code text-muted-foreground uppercase tracking-widest">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Main Terminal Feed */}
      <section className="py-32 px-6">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <NexusCard variant="glow" className="lg:col-span-2 p-0 overflow-hidden terminal-box">
              <div className="bg-white/5 px-4 py-2 border-b border-white/10 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-destructive/50" />
                  <div className="w-3 h-3 rounded-full bg-warning/50" />
                  <div className="w-3 h-3 rounded-full bg-success/50" />
                  <span className="text-[10px] font-code ml-4 text-white/40">nexus_core_kernel.log</span>
                </div>
                <div className="text-[10px] font-code text-primary">LIVE_FEED</div>
              </div>
              <div className="p-6 font-code text-[11px] leading-relaxed text-primary/70 h-[300px] overflow-hidden">
                <div className="mb-1 text-secondary">[14:22:01] Settlement node confirmed in EU-WEST</div>
                <div className="mb-1">[14:22:04] Transaction verification complete (0.45 BTC)</div>
                <div className="mb-1 text-tertiary">[14:22:08] ALERT: Unusual traffic pattern detected SA-CENTRAL</div>
                <div className="mb-1">[14:22:12] Auto-balancing nodes... OK</div>
                <div className="mb-1 text-white/40">[14:22:15] Heartbeat signal sent to all 343 verified nodes</div>
                <div className="mb-1 text-secondary">[14:22:20] New master entry detected: SATOSHI_42</div>
                <div className="mb-1">[14:22:25] Protocol upgrade: NEXUS_CORE_V2.5 successfully deployed</div>
                <div className="animate-pulse">_</div>
              </div>
            </NexusCard>

            <div className="space-y-4">
              <NexusCard variant="base" className="border-tertiary/20 bg-tertiary/5">
                <h3 className="text-lg font-headline font-bold text-tertiary mb-2">Protocol Access</h3>
                <p className="text-xs font-code text-muted-foreground mb-6">Your identity has not yet been verified on the global ledger.</p>
                <NexusButton variant="vip" className="w-full">Initialize ID</NexusButton>
              </NexusCard>
              <NexusCard variant="base" className="border-secondary/20 bg-secondary/5">
                <h3 className="text-lg font-headline font-bold text-secondary mb-2">Node Rewards</h3>
                <div className="text-3xl font-code font-bold text-white mb-1">0.042 BTC</div>
                <div className="text-[9px] font-code text-muted-foreground uppercase">Unclaimed settlements</div>
              </NexusCard>
            </div>
          </div>
        </div>
      </section>

      {/* Pillars */}
      <section className="py-20 px-6">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { title: 'Academy', desc: 'Cryptographic masterclasses.', icon: GraduationCap, link: '/education' },
              { title: 'Market', desc: 'Secure commodity exchange.', icon: ShoppingBag, link: '/marketplace' },
              { title: 'Intel', desc: 'Encrypted discussion layers.', icon: MessageSquare, link: '/forums' },
              { title: 'Terminal', desc: 'Core infrastructure control.', icon: Shield, link: '/admin' },
            ].map((f, i) => (
              <Link key={i} href={f.link}>
                <NexusCard variant="base" className="group hover:border-primary/50 transition-colors h-full cursor-pointer">
                  <f.icon className="w-6 h-6 mb-4 text-primary opacity-50 group-hover:opacity-100" />
                  <h4 className="text-lg font-headline font-bold mb-1">{f.title}</h4>
                  <p className="text-[11px] font-code text-muted-foreground">{f.desc}</p>
                </NexusCard>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}