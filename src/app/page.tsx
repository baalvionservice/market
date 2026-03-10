"use client"

import { motion } from "framer-motion"
import { Navbar } from "@/components/layout/navbar"
import { NexusButton } from "@/components/ui/nexus-button"
import { NexusCard } from "@/components/ui/nexus-card"
import { Shield, Lock, Terminal, Zap, Globe, Cpu, Network, ChevronRight } from "lucide-react"
import Link from "next/link"

export default function Home() {
  return (
    <main className="min-h-screen bg-background relative overflow-hidden font-body">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative pt-60 pb-40 px-6">
        <div className="container mx-auto relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-white/5 border border-white/10 rounded-full mb-10">
                <span className="w-1.5 h-1.5 bg-primary rounded-full" />
                <span className="text-[12px] font-medium text-white/70">Global Infrastructure Status: Operational</span>
              </div>
              
              <h1 className="text-6xl md:text-8xl font-headline font-bold mb-8 leading-tight">
                Connect to the <br />
                <span className="text-white">Under World.</span>
              </h1>
              
              <p className="text-muted-foreground text-xl max-w-xl mx-auto mb-16 font-light leading-relaxed">
                The premium platform for secure cryptographic commerce and professional intelligence. Built for elite operators.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                <Link href="/education" className="w-full sm:w-auto">
                  <NexusButton size="lg" className="w-full px-12">
                    Enter Academy
                  </NexusButton>
                </Link>
                <Link href="/marketplace" className="w-full sm:w-auto">
                  <NexusButton size="lg" variant="outline" className="w-full px-12">
                    Marketplace
                  </NexusButton>
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Main Pillars */}
      <section className="py-40 px-6 bg-card/10 border-t border-white/5">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { title: 'Academy', desc: 'Advanced courses in protocol auditing and defense.', icon: Terminal, link: '/education' },
              { title: 'Marketplace', desc: 'A secure exchange for high-grade digital assets.', icon: Cpu, link: '/marketplace' },
              { title: 'Intel', desc: 'Private discussions for verified global operators.', icon: Network, link: '/forums' },
              { title: 'Command', desc: 'Complete node orchestration and control.', icon: Shield, link: '/admin' },
            ].map((pillar, i) => (
              <Link key={i} href={pillar.link}>
                <NexusCard className="h-full hover:translate-y-[-8px] transition-all duration-500 group cursor-pointer p-10">
                  <div className="p-4 bg-white/5 rounded-2xl w-fit mb-8 group-hover:bg-primary/10 group-hover:text-primary transition-colors">
                    <pillar.icon className="w-6 h-6" />
                  </div>
                  <h4 className="text-2xl font-semibold mb-4 text-white">{pillar.title}</h4>
                  <p className="text-muted-foreground text-[15px] leading-relaxed mb-10">{pillar.desc}</p>
                  <div className="flex items-center text-[13px] font-medium text-primary">
                    Learn more <ChevronRight className="ml-1 w-4 h-4" />
                  </div>
                </NexusCard>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Footer Muted */}
      <footer className="py-20 border-t border-white/5 bg-background">
        <div className="container mx-auto px-10 text-center">
          <p className="text-muted-foreground text-sm font-light">© 2024 Market Under World. All Infrastructure Secured.</p>
        </div>
      </footer>
    </main>
  );
}