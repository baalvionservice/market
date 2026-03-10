"use client"

import { motion } from "framer-motion"
import { Navbar } from "@/components/layout/navbar"
import { NexusButton } from "@/components/ui/nexus-button"
import { NexusCard } from "@/components/ui/nexus-card"
import { Shield, Terminal, Cpu, Network, ChevronRight } from "lucide-react"
import Link from "next/link"

export default function Home() {
  return (
    <main className="min-h-screen bg-background relative overflow-hidden font-body text-white">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative pt-48 pb-40 px-6">
        <div className="container mx-auto relative z-10 max-w-6xl">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/5 border border-white/5 rounded-full mb-8">
                <span className="w-1 h-1 bg-blue-500 rounded-full" />
                <span className="text-[11px] font-medium text-white/50 tracking-wide uppercase">Operational Status: Nominal</span>
              </div>
              
              <h1 className="text-6xl md:text-7xl font-medium mb-8 leading-[1.1] tracking-tight">
                Premium infrastructure for the <span className="text-white/40">modern operator.</span>
              </h1>
              
              <p className="text-muted-foreground text-lg max-w-xl mb-12 font-light leading-relaxed">
                Connect to a secure global ecosystem for cryptographic commerce and intelligence. Built for elite technical performance.
              </p>

              <div className="flex flex-col sm:flex-row items-center gap-4">
                <Link href="/education" className="w-full sm:w-auto">
                  <NexusButton size="lg" className="w-full px-10">
                    Enter Academy
                  </NexusButton>
                </Link>
                <Link href="/marketplace" className="w-full sm:w-auto">
                  <NexusButton size="lg" variant="outline" className="w-full px-10">
                    Explore Market
                  </NexusButton>
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Pillars */}
      <section className="py-32 px-6 border-t border-white/[0.03]">
        <div className="container mx-auto max-w-6xl">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: 'Academy', desc: 'Elite courses in protocol security and defense.', icon: Terminal, link: '/education' },
              { title: 'Marketplace', desc: 'Secure exchange for high-grade digital assets.', icon: Cpu, link: '/marketplace' },
              { title: 'Intel', desc: 'Verified discussions for global node operators.', icon: Network, link: '/forums' },
              { title: 'Command', desc: 'Full node orchestration and system control.', icon: Shield, link: '/admin' },
            ].map((pillar, i) => (
              <Link key={i} href={pillar.link}>
                <NexusCard className="h-full hover:bg-white/[0.02] transition-colors duration-500 group cursor-pointer p-10 rounded-[24px]">
                  <div className="p-3 bg-white/5 rounded-xl w-fit mb-8 group-hover:bg-blue-500/10 group-hover:text-blue-400 transition-colors">
                    <pillar.icon className="w-5 h-5" />
                  </div>
                  <h4 className="text-xl font-medium mb-3">{pillar.title}</h4>
                  <p className="text-muted-foreground text-[14px] leading-relaxed mb-8">{pillar.desc}</p>
                  <div className="flex items-center text-[12px] font-medium text-blue-400 opacity-0 group-hover:opacity-100 transition-all">
                    Access <ChevronRight className="ml-1 w-3.5 h-3.5" />
                  </div>
                </NexusCard>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-white/[0.03]">
        <div className="container mx-auto px-6 text-center">
          <p className="text-muted-foreground text-[12px] font-light">© 2024 Market Under World. All systems secured.</p>
        </div>
      </footer>
    </main>
  );
}
