"use client"

import { motion } from "framer-motion"
import { Navbar } from "@/components/layout/navbar"
import { CryptoTicker } from "@/components/layout/ticker"
import { NexusButton } from "@/components/ui/nexus-button"
import { NexusCard, NexusBadge } from "@/components/ui/nexus-card"
import { Shield, Lock, Terminal, Zap, Globe, Cpu, Database, Network, ChevronRight } from "lucide-react"
import Link from "next/link"

export default function Home() {
  return (
    <main className="min-h-screen bg-background relative overflow-hidden font-body">
      {/* Subtle Background Elements */}
      <div className="fixed inset-0 data-grid opacity-[0.2] pointer-events-none" />
      
      <CryptoTicker />
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative pt-48 pb-32 px-6">
        <div className="container mx-auto relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-primary/10 border border-primary/20 rounded-full mb-8">
                <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
                <span className="text-[10px] font-bold uppercase tracking-widest text-primary">Nexus Security Status: Active</span>
              </div>
              
              <h1 className="text-5xl md:text-7xl font-headline font-bold mb-6 tracking-tight">
                MARKET UNDER WORLD
              </h1>
              
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto mb-12">
                The global infrastructure for secure cryptographic commerce and elite operational intelligence. Built for professional operators.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link href="/education" className="w-full sm:w-auto">
                  <NexusButton size="lg" className="w-full shadow-lg shadow-primary/20">
                    Access Academy <ChevronRight className="ml-2 w-4 h-4" />
                  </NexusButton>
                </Link>
                <Link href="/marketplace" className="w-full sm:w-auto">
                  <NexusButton size="lg" variant="outline" className="w-full">
                    Enter Marketplace
                  </NexusButton>
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Dashboard Preview */}
      <section className="py-20 bg-muted/30 border-y border-border relative">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { label: 'Network Capacity', value: '942.1 EH/s', icon: Zap },
              { label: 'Node Clusters', value: '343 Online', icon: Globe },
              { label: 'Deflected Attacks', value: '14.2M+', icon: Lock },
              { label: 'Active Sessions', value: '42,891', icon: Terminal },
            ].map((stat, i) => (
              <div key={i} className="flex flex-col items-center text-center p-4">
                <stat.icon className="w-6 h-6 mb-4 text-primary" />
                <div className="text-2xl font-bold mb-1">{stat.value}</div>
                <div className="text-[11px] text-muted-foreground uppercase font-bold tracking-widest">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Main Pillars */}
      <section className="py-32 px-6">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: 'Academy', desc: 'Advanced courses in defensive tactics and protocol audit.', icon: Terminal, link: '/education' },
              { title: 'Marketplace', desc: 'Secure exchange for high-grade operational assets.', icon: Cpu, link: '/marketplace' },
              { title: 'Intel', desc: 'Multi-layered discussion for verified operators.', icon: Network, link: '/forums' },
              { title: 'Command', desc: 'Complete node orchestration and infrastructure control.', icon: Shield, link: '/admin' },
            ].map((pillar, i) => (
              <Link key={i} href={pillar.link}>
                <NexusCard className="h-full hover:border-primary/50 transition-colors group cursor-pointer">
                  <div className="p-3 bg-muted rounded-lg w-fit mb-6 group-hover:bg-primary/10 transition-colors">
                    <pillar.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h4 className="text-xl font-headline font-bold mb-3">{pillar.title}</h4>
                  <p className="text-sm text-muted-foreground leading-relaxed">{pillar.desc}</p>
                  <div className="mt-8 flex items-center text-[10px] font-bold text-primary uppercase tracking-widest">
                    Initialize Module <ChevronRight className="ml-1 w-3 h-3" />
                  </div>
                </NexusCard>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Banner */}
      <section className="py-20 border-t border-border">
        <div className="container mx-auto px-6 text-center">
          <h3 className="text-xs font-bold text-muted-foreground uppercase tracking-[0.5em] mb-12">Verified Operational Nodes</h3>
          <div className="flex flex-wrap justify-center gap-12 opacity-50 grayscale hover:grayscale-0 transition-all">
            <Globe className="w-10 h-10" />
            <Shield className="w-10 h-10" />
            <Lock className="w-10 h-10" />
            <Cpu className="w-10 h-10" />
            <Database className="w-10 h-10" />
          </div>
        </div>
      </section>
    </main>
  );
}