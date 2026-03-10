"use client"

import { motion } from "framer-motion"
import { Navbar } from "@/components/layout/navbar"
import { NexusButton } from "@/components/ui/nexus-button"
import { NexusCard } from "@/components/ui/nexus-card"
import { Shield, Terminal, Cpu, Network, ChevronRight } from "lucide-react"
import Link from "next/link"

export default function Home() {
  return (
    <main className="min-h-screen bg-background relative overflow-hidden font-body">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative pt-40 pb-32 px-6">
        <div className="container mx-auto max-w-5xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="inline-flex items-center px-3 py-1 bg-white/5 border border-white/5 rounded-full mb-8">
              <span className="text-[11px] font-medium text-muted-foreground tracking-wide uppercase">Elite Operational Network</span>
            </div>
            
            <h1 className="text-5xl md:text-6xl font-medium mb-6 leading-tight tracking-tight text-white/95">
              Refined infrastructure for the <br /><span className="text-muted-foreground">modern operator.</span>
            </h1>
            
            <p className="text-muted-foreground text-lg max-w-xl mx-auto mb-12 font-light leading-relaxed">
              Connect to a secure global ecosystem for cryptographic commerce and intelligence. Built for elite technical performance and total clarity.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/education" className="w-full sm:w-auto">
                <NexusButton size="lg" className="w-full">
                  Enter Academy
                </NexusButton>
              </Link>
              <Link href="/marketplace" className="w-full sm:w-auto">
                <NexusButton size="lg" variant="secondary" className="w-full">
                  Explore Market
                </NexusButton>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Pillars */}
      <section className="py-24 px-6 border-t border-white/[0.03]">
        <div className="container mx-auto max-w-6xl">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: 'Academy', desc: 'Specialized training in protocol defense.', icon: Terminal, link: '/education' },
              { title: 'Marketplace', desc: 'Secure exchange for digital assets.', icon: Cpu, link: '/marketplace' },
              { title: 'Intel', desc: 'Verified global node communications.', icon: Network, link: '/forums' },
              { title: 'Command', desc: 'Centralized infrastructure oversight.', icon: Shield, link: '/admin' },
            ].map((pillar, i) => (
              <Link key={i} href={pillar.link}>
                <NexusCard className="h-full group hover:bg-white/[0.015] border-white/[0.03] p-10 apple-card-hover">
                  <div className="p-3 bg-white/5 rounded-2xl w-fit mb-8 text-muted-foreground group-hover:text-primary transition-colors">
                    <pillar.icon className="w-5 h-5" />
                  </div>
                  <h4 className="text-xl font-medium mb-3">{pillar.title}</h4>
                  <p className="text-muted-foreground text-[14px] leading-relaxed mb-8 font-light">{pillar.desc}</p>
                  <div className="flex items-center text-[12px] font-medium text-primary opacity-0 group-hover:opacity-100 transition-all">
                    Access <ChevronRight className="ml-1 w-3.5 h-3.5" />
                  </div>
                </NexusCard>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 border-t border-white/[0.03]">
        <div className="container mx-auto px-6 text-center">
          <p className="text-muted-foreground text-[12px] font-light">© 2024 Market Under World. All rights reserved.</p>
        </div>
      </footer>
    </main>
  );
}