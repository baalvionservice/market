"use client"

import { motion } from "framer-motion"
import { Navbar } from "@/components/layout/navbar"
import { CryptoTicker } from "@/components/layout/ticker"
import { NexusButton } from "@/components/ui/nexus-button"
import { NexusCard, NexusBadge } from "@/components/ui/nexus-card"
import { Globe, GraduationCap, ShoppingBag, MessageSquare, ArrowRight, Zap, Shield, BarChart3 } from "lucide-react"
import Link from "next/link"

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0A0A0F] grid-bg">
      <CryptoTicker />
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative pt-56 pb-32 px-6 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_40%,#6C63FF20,transparent_60%)]" />
          <motion.div 
            animate={{ 
              scale: [1, 1.2, 1],
              opacity: [0.1, 0.2, 0.1] 
            }}
            transition={{ duration: 10, repeat: Infinity }}
            className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-primary/10 rounded-full blur-[120px]" 
          />
        </div>

        <div className="container mx-auto relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-8 backdrop-blur-md">
              <NexusBadge variant="live">v2.0 PRO</NexusBadge>
              <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Next-Gen Decentralized Trade</span>
            </div>
            
            <h1 className="text-6xl md:text-9xl font-headline font-bold mb-8 tracking-tighter leading-[0.9]">
              MARKET <br />
              <span className="gradient-text italic">UNDER WORLD</span>
            </h1>
            
            <p className="text-muted-foreground text-lg md:text-2xl max-w-3xl mx-auto mb-16 leading-relaxed">
              The elite ecosystem for borderless knowledge and high-stakes trade. 
              Verified by cryptography, governed by code.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <Link href="/education" className="w-full sm:w-auto">
                <NexusButton size="xl" variant="primary" className="w-full group neon-border">
                  Enter Academy <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </NexusButton>
              </Link>
              <Link href="/marketplace" className="w-full sm:w-auto">
                <NexusButton size="xl" variant="secondary" className="w-full border-white/10 hover:border-primary/50 transition-all">
                  Access Market
                </NexusButton>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24 bg-white/[0.01] border-y border-white/5 backdrop-blur-sm">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-12">
            {[
              { label: 'Network Value', value: '$1.4B+', icon: Zap, color: 'text-primary' },
              { label: 'Global Nodes', value: '42,891', icon: Globe, color: 'text-secondary' },
              { label: 'Verified Masters', value: '343', icon: GraduationCap, color: 'text-tertiary' },
              { label: 'Settled Trade', value: '120M+', icon: ShoppingBag, color: 'text-success' },
            ].map((stat, i) => (
              <motion.div 
                key={i} 
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center group"
              >
                <div className={`w-12 h-12 mx-auto mb-6 rounded-2xl bg-white/5 flex items-center justify-center group-hover:bg-primary/10 transition-colors`}>
                  <stat.icon className={`w-6 h-6 ${stat.color}`} />
                </div>
                <div className="text-4xl font-headline font-bold mb-1 tracking-tighter">{stat.value}</div>
                <div className="text-[10px] text-muted-foreground uppercase font-bold tracking-widest">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pillars Section */}
      <section className="py-32 px-6">
        <div className="container mx-auto">
          <div className="flex flex-col md:flex-row items-end justify-between mb-20 gap-8">
            <div className="max-w-2xl">
              <NexusBadge variant="region" className="bg-primary/20 text-primary mb-4">PLATFORM PILLARS</NexusBadge>
              <h2 className="text-5xl font-headline font-bold mb-6">The Nexus Infrastructure</h2>
              <p className="text-muted-foreground text-xl">Operating at the intersection of decentralization and high-performance engineering.</p>
            </div>
            <Link href="/design-system">
              <NexusButton variant="ghost" className="text-xs uppercase tracking-widest font-bold">Protocol Docs</NexusButton>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { title: 'Academy', desc: 'Elite curriculum from world-class masters. Cryptographic certification upon completion.', icon: GraduationCap, color: 'text-primary', link: '/education' },
              { title: 'Market', desc: 'Private trade routes for global commodities. Instant settlement in native assets.', icon: ShoppingBag, color: 'text-secondary', link: '/marketplace' },
              { title: 'Intel', desc: 'Encrypted discussion layers for regional trade signals and community trust.', icon: MessageSquare, color: 'text-tertiary', link: '/forums' },
              { title: 'Terminal', desc: 'Advanced command layer for operational transparency and network health.', icon: Shield, color: 'text-success', link: '/admin' },
            ].map((feature, i) => (
              <NexusCard key={i} variant="glow" className="flex flex-col h-full border-white/5 bg-white/[0.02] p-8">
                <div className={`w-14 h-14 mb-8 rounded-2xl bg-white/5 flex items-center justify-center`}>
                  <feature.icon className={`w-7 h-7 ${feature.color}`} />
                </div>
                <h3 className="text-2xl font-headline font-bold mb-4">{feature.title}</h3>
                <p className="text-muted-foreground mb-10 flex-grow leading-relaxed">{feature.desc}</p>
                <Link href={feature.link}>
                  <NexusButton variant="ghost" className="justify-start px-0 group hover:text-primary transition-colors">
                    Access Protocol <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </NexusButton>
                </Link>
              </NexusCard>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-32 px-6">
        <div className="container mx-auto">
          <div className="relative rounded-[40px] bg-gradient-to-br from-primary/20 via-card to-card border border-white/10 p-12 md:p-24 overflow-hidden text-center">
            <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(circle_at_100%_0%,#00D4FF20,transparent_50%)]" />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative z-10"
            >
              <h2 className="text-5xl md:text-7xl font-headline font-bold mb-8">Ready to Transact?</h2>
              <p className="text-muted-foreground text-xl max-w-2xl mx-auto mb-12">Join the global elite in the most advanced trade network ever built.</p>
              <NexusButton size="xl" variant="vip" className="px-16">Initialize Access</NexusButton>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-24 border-t border-white/5 bg-black/40">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-10 h-10 bg-gradient-primary rounded-xl flex items-center justify-center font-bold text-xl">M</div>
                <span className="font-headline text-2xl font-bold tracking-tighter uppercase italic">Market Under World</span>
              </div>
              <p className="text-muted-foreground text-sm max-w-sm leading-relaxed">
                The world's most secure, decentralized platform for education and trade. 
                Built for those who operate beyond borders.
              </p>
            </div>
            <div>
              <h4 className="text-sm font-bold uppercase tracking-widest mb-6">Protocols</h4>
              <ul className="space-y-4 text-sm text-muted-foreground">
                <li><Link href="/education" className="hover:text-primary transition-colors">Academy</Link></li>
                <li><Link href="/marketplace" className="hover:text-primary transition-colors">Marketplace</Link></li>
                <li><Link href="/forums" className="hover:text-primary transition-colors">Intel Feed</Link></li>
                <li><Link href="/admin" className="hover:text-primary transition-colors">Terminal</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-bold uppercase tracking-widest mb-6">Network</h4>
              <ul className="space-y-4 text-sm text-muted-foreground">
                <li><Link href="#" className="hover:text-primary transition-colors">Twitter (X)</Link></li>
                <li><Link href="#" className="hover:text-primary transition-colors">Telegram encrypted</Link></li>
                <li><Link href="#" className="hover:text-primary transition-colors">Discord elite</Link></li>
                <li><Link href="#" className="hover:text-primary transition-colors">Whitepaper</Link></li>
              </ul>
            </div>
          </div>
          <div className="flex flex-col md:flex-row justify-between items-center gap-8 pt-12 border-t border-white/5 text-muted-foreground text-[10px] font-mono uppercase tracking-[0.2em]">
            <div>&copy; 2025 MARKET UNDER WORLD. ALL ENCRYPTION ACTIVE.</div>
            <div className="flex gap-8">
              <Link href="#">TERMS OF USE</Link>
              <Link href="#">PRIVACY LAYER</Link>
              <Link href="#">SECURITY AUDIT</Link>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
