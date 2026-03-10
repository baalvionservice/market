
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
    <main className="min-h-screen">
      <CryptoTicker />
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative pt-48 pb-20 px-6 overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-20">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,#6C63FF33,transparent_70%)]" />
          <div className="w-full h-full" style={{ backgroundImage: 'linear-gradient(#2A2A3A 1px, transparent 1px), linear-gradient(90deg, #2A2A3A 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
        </div>

        <div className="container mx-auto relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
          >
            <NexusBadge className="mb-6 bg-primary/10 text-primary border border-primary/20 px-6 py-2">
              <span className="flex items-center gap-2">
                <Zap className="w-4 h-4" /> 
                VERSION 2.0 LIVE
              </span>
            </NexusBadge>
            <h1 className="text-5xl md:text-8xl font-headline font-bold mb-6 tracking-tight leading-[1.1]">
              Learn. Trade. <br />
              <span className="gradient-text">Connect. Globally.</span>
            </h1>
            <p className="text-muted-foreground text-xl md:text-2xl max-w-2xl mx-auto mb-12">
              The world's first decentralized education and marketplace ecosystem. 
              Powered by blockchain, driven by humanity.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <Link href="/education">
                <NexusButton size="xl" variant="primary" className="w-full sm:w-auto">
                  Explore Education <ArrowRight className="ml-2 w-5 h-5" />
                </NexusButton>
              </Link>
              <Link href="/marketplace">
                <NexusButton size="xl" variant="secondary" className="w-full sm:w-auto">
                  Visit Marketplace
                </NexusButton>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-secondary/5 border-y border-white/5">
        <div className="container mx-auto px-6 grid grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { label: 'Active Students', value: '3.4M+', icon: GraduationCap },
            { label: 'Global Teachers', value: '42K+', icon: Globe },
            { label: 'Market Volume', value: '$850M+', icon: BarChart3 },
            { label: 'Verified Products', value: '120K+', icon: ShoppingBag },
          ].map((stat, i) => (
            <div key={i} className="text-center">
              <stat.icon className="w-8 h-8 mx-auto mb-4 text-primary" />
              <div className="text-4xl font-headline font-bold mb-1">{stat.value}</div>
              <div className="text-muted-foreground text-sm uppercase tracking-widest">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-24 px-6">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-headline font-bold mb-4">The Nexus Ecosystem</h2>
            <p className="text-muted-foreground text-lg">Four pillars of the modern digital underground.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { title: 'Education', desc: 'Elite courses from global masters. Pay in crypto, learn without borders.', icon: GraduationCap, color: 'text-primary' },
              { title: 'Marketplace', desc: 'Trade anything from clothing to travel tickets using Bitcoin & Ethereum.', icon: ShoppingBag, color: 'text-secondary' },
              { title: 'Forums', desc: 'Connect with peers across 7 regions. Share knowledge, build trust.', icon: MessageSquare, color: 'text-tertiary' },
              { title: 'Admin', desc: 'Powerful tools for teachers, sellers, and moderators to manage the world.', icon: Shield, color: 'text-success' },
            ].map((feature, i) => (
              <NexusCard key={i} variant="glow" className="flex flex-col h-full">
                <feature.icon className={`w-12 h-12 mb-6 ${feature.color}`} />
                <h3 className="text-2xl font-headline font-bold mb-4">{feature.title}</h3>
                <p className="text-muted-foreground mb-8 flex-grow">{feature.desc}</p>
                <NexusButton variant="ghost" className="justify-start px-0 hover:bg-transparent hover:text-primary">
                  Learn More <ArrowRight className="ml-2 w-4 h-4" />
                </NexusButton>
              </NexusCard>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 border-t border-white/5 bg-black/40">
        <div className="container mx-auto px-6 text-center">
          <div className="flex items-center justify-center gap-2 mb-8">
            <div className="w-8 h-8 bg-gradient-primary rounded-lg flex items-center justify-center font-bold">N</div>
            <span className="font-headline text-xl font-bold tracking-tighter">NEXUS</span>
          </div>
          <p className="text-muted-foreground text-sm max-w-md mx-auto mb-8">
            Providing a secure, decentralized bridge between learning and global trade.
          </p>
          <div className="flex justify-center gap-8 mb-12">
            <Link href="#" className="text-muted-foreground hover:text-white transition-colors">Twitter</Link>
            <Link href="#" className="text-muted-foreground hover:text-white transition-colors">Telegram</Link>
            <Link href="#" className="text-muted-foreground hover:text-white transition-colors">Discord</Link>
            <Link href="#" className="text-muted-foreground hover:text-white transition-colors">Docs</Link>
          </div>
          <div className="text-muted-foreground text-xs font-mono">
            &copy; 2025 MARKET UNDER WORLD. ALL RIGHTS RESERVED.
          </div>
        </div>
      </footer>
    </main>
  );
}
