"use client"

import { motion } from "framer-motion"
import { Navbar } from "@/components/layout/navbar"
import { CryptoTicker } from "@/components/layout/ticker"
import { NexusButton } from "@/components/ui/nexus-button"
import { NexusCard, NexusBadge } from "@/components/ui/nexus-card"
import { Shield, Lock, Terminal, Zap, Globe, Cpu, Database, Network } from "lucide-react"
import Link from "next/link"

export default function Home() {
  return (
    <main className="min-h-screen bg-background relative overflow-hidden font-code">
      {/* Background Grid and Scanline */}
      <div className="fixed inset-0 grid-bg-dense opacity-[0.2] pointer-events-none" />
      <div className="fixed inset-0 bg-black/60 z-0 pointer-events-none" />
      <div className="fixed top-0 left-0 w-full h-[1px] bg-primary/20 animate-scanline z-50 pointer-events-none" />
      
      <CryptoTicker />
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative pt-64 pb-32 px-6">
        <div className="container mx-auto relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-3 px-4 py-1.5 border border-primary/20 bg-primary/5 mb-10">
              <span className="w-1.5 h-1.5 bg-primary animate-pulse rounded-full shadow-[0_0_8px_#22c55e]" />
              <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-primary">System Integrity: Optimal</span>
            </div>
            
            <h1 className="text-7xl md:text-[9rem] font-headline font-bold mb-10 tracking-tighter leading-[0.8] italic">
              MARKET_<br />
              <span className="gradient-text">UNDER_WORLD</span>
            </h1>
            
            <p className="text-muted-foreground text-xs md:text-sm max-w-2xl mx-auto mb-20 leading-loose uppercase tracking-[0.2em] border-l-2 border-primary/30 pl-8 text-left md:text-center">
              [SYSTEM_LOG]: ACCESSING SECURE GLOBAL NODE... <br />
              decentralized commerce. cryptographic masterclasses. <br />
              elite defensive networks for the modern trader.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <Link href="/education" className="w-full sm:w-auto">
                <NexusButton size="xl" variant="primary" className="w-full group">
                  <Terminal className="mr-3 w-4 h-4" /> Initialize_Academy
                </NexusButton>
              </Link>
              <Link href="/marketplace" className="w-full sm:w-auto">
                <NexusButton size="xl" variant="secondary" className="w-full">
                  <Zap className="mr-3 w-4 h-4" /> Enter_Marketplace
                </NexusButton>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Real-time Security Metrics */}
      <section className="py-16 border-y border-white/5 bg-black/40 backdrop-blur-md relative overflow-hidden">
        <div className="absolute inset-0 grid-bg-dense opacity-[0.05]" />
        <div className="container mx-auto px-6 relative z-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-12">
            {[
              { label: 'Network Hashrate', value: '942.1 EH/s', icon: Zap, color: 'text-primary' },
              { label: 'Regions Online', value: '7/7', icon: Globe, color: 'text-secondary' },
              { label: 'Deflected Threats', value: '14.2M', icon: Lock, color: 'text-tertiary' },
              { label: 'Active Terminals', value: '42,891', icon: Terminal, color: 'text-primary' },
            ].map((stat, i) => (
              <div key={i} className="flex flex-col items-center border-r border-white/5 last:border-none p-4 group cursor-help">
                <stat.icon className={`w-5 h-5 mb-5 ${stat.color} opacity-40 group-hover:opacity-100 transition-all group-hover:scale-110`} />
                <div className="text-2xl font-bold tracking-tighter mb-1 font-code">{stat.value}</div>
                <div className="text-[9px] text-muted-foreground uppercase tracking-[0.3em] font-bold">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Live Node Feed */}
      <section className="py-32 px-6">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <NexusCard variant="glow" className="lg:col-span-2 p-0 overflow-hidden">
              <div className="bg-white/5 px-5 py-3 border-b border-white/10 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-destructive animate-pulse" />
                  <span className="text-[10px] font-bold text-white/40 uppercase tracking-widest">nexus_core_kernel.log</span>
                </div>
                <NexusBadge variant="live">Live_Feed</NexusBadge>
              </div>
              <div className="p-8 font-code text-[11px] leading-relaxed text-primary/70 h-[320px] overflow-hidden terminal-box border-none">
                <div className="mb-2 text-secondary tracking-widest">[14:22:01] SETTLEMENT NODE CONFIRMED: EU-WEST_CLUSTER_01</div>
                <div className="mb-2">[14:22:04] INCOMING ENCRYPTED PAYLOAD: 0.450 BTC</div>
                <div className="mb-2 text-tertiary animate-pulse">[14:22:08] ALERT: UNUSUAL TRAFFIC PATTERN DETECTED: SA-CENTRAL_NODE</div>
                <div className="mb-2">[14:22:12] AUTO-BALANCING SYSTEM NODES... [STATUS: OK]</div>
                <div className="mb-2 text-white/30">[14:22:15] BROADCASTING HEARTBEAT SIGNAL TO 343 VERIFIED NODES</div>
                <div className="mb-2 text-secondary">[14:22:20] NEW MASTER ENTRY DETECTED: CRYPTO_PUNK_942</div>
                <div className="mb-2">[14:22:25] PROTOCOL UPGRADE: NEXUS_CORE_V9.4.2 SUCCESSFULLY DEPLOYED</div>
                <div className="mb-2 text-primary/40">[14:22:30] ALL SYSTEMS NOMINAL. STANDING BY FOR INPUT.</div>
                <div className="animate-pulse inline-block w-2 h-4 bg-primary ml-1" />
              </div>
            </NexusCard>

            <div className="space-y-6">
              <NexusCard variant="base" className="border-tertiary/30 bg-tertiary/5 relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                  <Lock className="w-12 h-12" />
                </div>
                <h3 className="text-lg font-headline font-bold text-tertiary mb-3 italic">Identity_Vault</h3>
                <p className="text-[10px] text-muted-foreground mb-8 uppercase tracking-wider leading-relaxed">
                  Authentication signature missing. initialization required for global ledger access.
                </p>
                <NexusButton variant="vip" className="w-full">Initialize_ID</NexusButton>
              </NexusCard>
              
              <NexusCard variant="base" className="border-secondary/30 bg-secondary/5 group">
                <h3 className="text-lg font-headline font-bold text-secondary mb-3 italic">Node_Yield</h3>
                <div className="flex items-end gap-3 mb-2">
                  <div className="text-4xl font-bold text-white tracking-tighter">0.042</div>
                  <div className="text-xs font-bold text-secondary pb-1 tracking-widest">BTC</div>
                </div>
                <div className="text-[9px] text-muted-foreground uppercase tracking-widest font-bold">Unclaimed_Settlements</div>
                <div className="mt-6 flex justify-end">
                  <NexusButton variant="ghost" size="sm" className="text-[9px]">View_Detailed_Report</NexusButton>
                </div>
              </NexusCard>
            </div>
          </div>
        </div>
      </section>

      {/* Operational Modules */}
      <section className="py-24 px-6 border-t border-white/5 relative bg-black/20">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: 'Academy', desc: 'Cryptographic defense and exploitation tactics.', icon: Terminal, link: '/education' },
              { title: 'Marketplace', desc: 'Encrypted commodity and node access exchange.', icon: Cpu, link: '/marketplace' },
              { title: 'Intel', desc: 'Multi-layered discussion protocols.', icon: Network, link: '/forums' },
              { title: 'Command', desc: 'Core infrastructure and node orchestration.', icon: Shield, link: '/admin' },
            ].map((f, i) => (
              <Link key={i} href={f.link}>
                <NexusCard variant="teacher" className="h-full cursor-pointer hover:border-primary/50 transition-colors">
                  <f.icon className="w-7 h-7 mb-6 text-primary/40 group-hover:text-primary transition-colors" />
                  <h4 className="text-xl font-headline font-bold mb-3 italic">{f.title}</h4>
                  <p className="text-[10px] text-muted-foreground uppercase tracking-wider leading-relaxed">{f.desc}</p>
                  <div className="mt-8 flex items-center justify-between">
                    <span className="text-[8px] font-bold text-primary/60 uppercase tracking-[0.3em]">Initialize_Node</span>
                    <Shield className="w-3 h-3 text-primary/30" />
                  </div>
                </NexusCard>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}