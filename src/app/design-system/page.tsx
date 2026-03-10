
"use client"

import { NexusButton } from "@/components/ui/nexus-button"
import { NexusCard, NexusBadge } from "@/components/ui/nexus-card"
import { Navbar } from "@/components/layout/navbar"
import { CryptoTicker } from "@/components/layout/ticker"
import { motion } from "framer-motion"
import { Star, User, ShoppingCart, TrendingUp, Globe, Bitcoin } from "lucide-react"

export default function DesignSystem() {
  return (
    <div className="min-h-screen bg-[#0A0A0F]">
      <CryptoTicker />
      <Navbar />
      
      <main className="container mx-auto pt-40 pb-20 px-6">
        <header className="mb-20">
          <h1 className="text-6xl font-headline font-bold mb-4">NEXUS <span className="gradient-text">Design System</span></h1>
          <p className="text-muted-foreground text-xl">The visual foundation of Market Under World.</p>
        </header>

        {/* Buttons */}
        <section className="mb-20">
          <h2 className="text-2xl font-headline font-bold mb-8 border-l-4 border-primary pl-4">Buttons</h2>
          <div className="flex flex-wrap gap-6 items-center">
            <NexusButton variant="primary">Primary Button</NexusButton>
            <NexusButton variant="secondary">Secondary Button</NexusButton>
            <NexusButton variant="danger">Danger Button</NexusButton>
            <NexusButton variant="vip">VIP Shimmer Button</NexusButton>
            <NexusButton variant="ghost">Ghost Button</NexusButton>
            <NexusButton isLoading variant="primary">Loading...</NexusButton>
          </div>
        </section>

        {/* Badges */}
        <section className="mb-20">
          <h2 className="text-2xl font-headline font-bold mb-8 border-l-4 border-secondary pl-4">Badges & Tags</h2>
          <div className="flex flex-wrap gap-6 items-center">
            <NexusBadge variant="live">LIVE</NexusBadge>
            <NexusBadge variant="vip">VIP ELITE</NexusBadge>
            <NexusBadge variant="crypto"><Bitcoin className="w-3 h-3" /> 0.045 BTC</NexusBadge>
            <NexusBadge variant="region" className="bg-[#6C63FF]">North America</NexusBadge>
            <NexusBadge variant="region" className="bg-[#00D4FF]">Europe</NexusBadge>
            <NexusBadge variant="region" className="bg-[#FF6584]">Africa</NexusBadge>
          </div>
        </section>

        {/* Cards */}
        <section className="mb-20">
          <h2 className="text-2xl font-headline font-bold mb-8 border-l-4 border-tertiary pl-4">Cards</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            
            {/* Base Card */}
            <NexusCard variant="base">
              <h3 className="text-xl font-headline font-bold mb-2">Base Interactive Card</h3>
              <p className="text-muted-foreground mb-4">Hover to see the lift effect and premium shadow.</p>
              <NexusButton variant="ghost" size="sm">Learn More</NexusButton>
            </NexusCard>

            {/* Glow Card */}
            <NexusCard variant="glow">
              <h3 className="text-xl font-headline font-bold mb-2">Primary Glow Card</h3>
              <p className="text-muted-foreground mb-4">Focused on highlighting active or featured content.</p>
              <NexusBadge variant="live">ACTIVE</NexusBadge>
            </NexusCard>

            {/* Stats Card */}
            <NexusCard variant="stats">
              <div className="p-3 bg-secondary/10 rounded-lg">
                <TrendingUp className="w-6 h-6 text-secondary" />
              </div>
              <div>
                <div className="text-2xl font-bold font-headline">84.2%</div>
                <div className="text-xs text-muted-foreground">MONTHLY GROWTH</div>
              </div>
            </NexusCard>

            {/* Teacher Card Sample */}
            <NexusCard variant="teacher" className="group">
              <div className="relative h-48 w-full bg-white/5">
                <img src="https://picsum.photos/seed/t1/400/400" className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all" />
                <NexusBadge variant="live" className="absolute top-4 right-4">LIVE</NexusBadge>
              </div>
              <div className="p-6">
                <div className="flex justify-between items-start mb-2">
                  <h4 className="text-xl font-headline font-bold">Vitalik Buterin</h4>
                  <NexusBadge variant="region" className="bg-primary/20 text-primary border border-primary/20">EUROPE</NexusBadge>
                </div>
                <div className="flex items-center gap-1 mb-4">
                  {[1,2,3,4,5].map(s => <Star key={s} className="w-3 h-3 fill-primary text-primary" />)}
                  <span className="text-xs text-muted-foreground ml-2">(42k students)</span>
                </div>
                <div className="flex items-center justify-between">
                  <NexusBadge variant="crypto">0.02 ETH / hr</NexusBadge>
                  <NexusButton variant="primary" size="sm">View Store</NexusButton>
                </div>
              </div>
            </NexusCard>

            {/* Product Card Sample */}
            <NexusCard variant="product">
              <div className="h-48 bg-white/5 relative">
                <img src="https://picsum.photos/seed/p1/400/400" className="w-full h-full object-cover" />
                <NexusBadge variant="vip" className="absolute top-4 left-4">LIMITED</NexusBadge>
              </div>
              <div className="p-4">
                <div className="text-xs text-tertiary mb-1 font-bold">CLOTHING</div>
                <h4 className="text-lg font-headline font-bold mb-2">Nexus Cyber Hoodie</h4>
                <div className="flex items-center justify-between">
                  <div className="font-mono font-bold">$129.00</div>
                  <NexusButton variant="icon" className="bg-white/10"><ShoppingCart className="w-4 h-4" /></NexusButton>
                </div>
              </div>
            </NexusCard>

          </div>
        </section>

        {/* Typography */}
        <section className="mb-20">
          <h2 className="text-2xl font-headline font-bold mb-8 border-l-4 border-white pl-4">Typography</h2>
          <div className="space-y-8 bg-card p-10 rounded-2xl border border-white/5">
            <div>
              <div className="text-xs text-muted-foreground mb-2 font-mono uppercase">Display (Space Grotesk Bold 72px)</div>
              <div className="text-6xl font-headline font-bold tracking-tight">The Future is NEXUS</div>
            </div>
            <div>
              <div className="text-xs text-muted-foreground mb-2 font-mono uppercase">H1 (Space Grotesk Bold 48px)</div>
              <div className="text-5xl font-headline font-bold">Building Digital Bridges</div>
            </div>
            <div>
              <div className="text-xs text-muted-foreground mb-2 font-mono uppercase">Gradient Heading</div>
              <div className="text-5xl font-headline font-bold gradient-text">Decentralized Trade Systems</div>
            </div>
            <div>
              <div className="text-xs text-muted-foreground mb-2 font-mono uppercase">Body (Inter Regular 16px)</div>
              <div className="text-lg text-muted-foreground leading-relaxed">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam non elementum sem. 
                Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas.
              </div>
            </div>
            <div>
              <div className="text-xs text-muted-foreground mb-2 font-mono uppercase">Code (JetBrains Mono 14px)</div>
              <div className="bg-black/40 p-4 rounded-lg font-mono text-sm border border-white/5 text-secondary">
                const platform = "Nexus Market Under World"; <br />
                const status = "operational";
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
