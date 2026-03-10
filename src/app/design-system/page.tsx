"use client"

import { NexusButton } from "@/components/ui/nexus-button"
import { NexusCard, NexusBadge } from "@/components/ui/nexus-card"
import { Navbar } from "@/components/layout/navbar"
import { Star, ShoppingBag, TrendingUp, Globe, Bitcoin } from "lucide-react"

export default function DesignSystem() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="container mx-auto pt-44 pb-32 px-8 max-w-7xl">
        <header className="mb-24">
          <NexusBadge variant="info" className="mb-6">Standard 1.0</NexusBadge>
          <h1 className="text-6xl font-bold mb-6 tracking-tight">Nexus <span className="text-blue-600">Design</span></h1>
          <p className="text-gray-500 text-xl font-medium">The minimalist visual foundation of Market Under World.</p>
        </header>

        {/* Buttons */}
        <section className="mb-24">
          <h2 className="text-xl font-bold mb-10 text-gray-400 uppercase tracking-widest">Buttons</h2>
          <div className="flex flex-wrap gap-8 items-center bg-white p-12 rounded-[2.5rem] shadow-sm border border-gray-100">
            <NexusButton variant="primary">Primary Action</NexusButton>
            <NexusButton variant="secondary">Secondary Link</NexusButton>
            <NexusButton variant="outline">Outline Style</NexusButton>
            <NexusButton variant="danger">Destructive</NexusButton>
            <NexusButton variant="ghost">Ghost Button</NexusButton>
            <NexusButton isLoading variant="primary">Processing...</NexusButton>
          </div>
        </section>

        {/* Badges */}
        <section className="mb-24">
          <h2 className="text-xl font-bold mb-10 text-gray-400 uppercase tracking-widest">Badges</h2>
          <div className="flex flex-wrap gap-6 items-center bg-white p-12 rounded-[2.5rem] shadow-sm border border-gray-100">
            <NexusBadge variant="default">Default</NexusBadge>
            <NexusBadge variant="success">Success</NexusBadge>
            <NexusBadge variant="error">Critical</NexusBadge>
            <NexusBadge variant="live">Live Now</NexusBadge>
            <NexusBadge variant="vip">VIP Access</NexusBadge>
            <NexusBadge variant="crypto"><Bitcoin className="w-3.5 h-3.5 mr-1" /> 0.045 BTC</NexusBadge>
          </div>
        </section>

        {/* Cards */}
        <section className="mb-24">
          <h2 className="text-xl font-bold mb-10 text-gray-400 uppercase tracking-widest">Cards</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <NexusCard variant="base">
              <h3 className="text-2xl font-bold mb-4">Standard Container</h3>
              <p className="text-gray-500 mb-8 font-medium leading-relaxed">Clean, spacious layout for content. Features subtle gray borders and high-radius corners for a friendly but professional feel.</p>
              <NexusButton variant="outline" size="sm">Action</NexusButton>
            </NexusCard>

            <NexusCard variant="stats">
              <div className="flex items-center justify-between mb-8">
                <div className="p-3 bg-blue-50 rounded-2xl text-blue-600">
                  <TrendingUp className="w-5 h-5" />
                </div>
                <NexusBadge variant="success">+12%</NexusBadge>
              </div>
              <div className="text-3xl font-bold mb-2">42,891</div>
              <div className="text-xs font-bold text-gray-400 uppercase tracking-widest">Global Active Nodes</div>
            </NexusCard>
          </div>
        </section>

        {/* Typography */}
        <section className="mb-24">
          <h2 className="text-xl font-bold mb-10 text-gray-400 uppercase tracking-widest">Typography</h2>
          <div className="space-y-12 bg-white p-16 rounded-[2.5rem] shadow-sm border border-gray-100">
            <div>
              <div className="text-[11px] text-gray-400 mb-6 font-bold uppercase tracking-widest">Large Title / 72px</div>
              <div className="text-7xl font-bold tracking-tight text-gray-900 leading-[1.1]">Elegance in clarity.</div>
            </div>
            <div>
              <div className="text-[11px] text-gray-400 mb-6 font-bold uppercase tracking-widest">Heading 1 / 48px</div>
              <div className="text-5xl font-bold text-gray-900 leading-tight">Professional standards for modern operators.</div>
            </div>
            <div>
              <div className="text-[11px] text-gray-400 mb-6 font-bold uppercase tracking-widest">Body Text / 18px</div>
              <div className="text-lg text-gray-500 font-medium leading-relaxed max-w-2xl">
                The Nexus platform prioritizes information density and visual calm. By using negative space effectively, we ensure that critical operational data remains the focus.
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}