"use client"

import { TEACHERS, REGIONS } from "@/lib/mock-data"
import { Navbar } from "@/components/layout/navbar"
import { CryptoTicker } from "@/components/layout/ticker"
import { NexusCard, NexusBadge } from "@/components/ui/nexus-card"
import { NexusButton } from "@/components/ui/nexus-button"
import { Star, MapPin, Users, Filter, Play, Shield, Terminal } from "lucide-react"

export default function EducationHome() {
  const featuredTeachers = TEACHERS.slice(0, 12);

  return (
    <div className="min-h-screen bg-background font-code">
      <div className="fixed inset-0 grid-bg-dense opacity-[0.1] pointer-events-none" />
      <CryptoTicker />
      <Navbar />
      
      <main className="container mx-auto pt-44 pb-20 px-6 relative z-10">
        <header className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16 border-b border-white/5 pb-10">
          <div>
            <NexusBadge variant="region" className="mb-4">Intel_Masterclass_Center</NexusBadge>
            <h1 className="text-6xl font-headline font-bold italic tracking-tighter">
              Operational_<span className="gradient-text">Mastery</span>
            </h1>
            <p className="text-muted-foreground mt-4 text-[10px] uppercase tracking-[0.3em] leading-relaxed">
              learn defensive and offensive tactics from 343 verified network operators. encryption, protocol exploitation, and high-stakes trade theory.
            </p>
          </div>
          <div className="flex gap-3">
            <NexusButton variant="ghost" size="sm" className="border border-white/10">Filter_Tactics</NexusButton>
            <NexusButton variant="primary" size="sm">Register_as_Operator</NexusButton>
          </div>
        </header>

        {/* Regions Scroll */}
        <div className="flex gap-3 overflow-x-auto pb-8 mb-12 no-scrollbar border-b border-white/5">
          {REGIONS.map(region => (
            <button key={region.id} className="flex-shrink-0 px-6 py-2.5 bg-black/40 border border-white/5 hover:border-primary/40 transition-all text-[9px] font-bold uppercase tracking-[0.2em] text-white/50 hover:text-primary">
              {region.id}_NET
            </button>
          ))}
        </div>

        {/* Teachers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredTeachers.map((teacher) => (
            <NexusCard key={teacher.id} variant="teacher">
              <div className="relative h-60 w-full bg-white/5 overflow-hidden">
                <img 
                  src={teacher.avatar_url} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale contrast-150 saturate-0" 
                />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-transparent transition-colors" />
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="w-12 h-12 border border-primary/40 flex items-center justify-center bg-black/60 backdrop-blur-md">
                    <Play className="w-6 h-6 fill-primary text-primary" />
                  </div>
                </div>
                {teacher.is_live && (
                  <NexusBadge variant="live" className="absolute top-4 left-4">Link_Active</NexusBadge>
                )}
                <NexusBadge variant="region" className="absolute top-4 right-4 bg-black/80 backdrop-blur-md border border-white/10 uppercase font-bold text-[8px]">
                  {teacher.country}_SEC
                </NexusBadge>
              </div>
              <div className="p-6">
                <div className="text-[9px] text-primary font-bold uppercase tracking-[0.3em] mb-2">{teacher.subject}</div>
                <h4 className="text-lg font-headline font-bold mb-4 italic uppercase">{teacher.name}</h4>
                
                <div className="flex items-center gap-6 text-[9px] text-muted-foreground mb-8 uppercase font-bold tracking-widest">
                  <span className="flex items-center gap-1.5"><Star className="w-3 h-3 text-primary" /> {teacher.rating}</span>
                  <span className="flex items-center gap-1.5"><Users className="w-3 h-3" /> {teacher.students_count}</span>
                </div>

                <div className="pt-5 border-t border-white/5 flex items-center justify-between">
                  <div>
                    <div className="text-[8px] text-muted-foreground uppercase font-bold tracking-widest mb-1">Contract_Rate</div>
                    <div className="font-mono font-bold text-secondary text-sm tracking-tighter">{teacher.price_crypto} {teacher.currency}/HR</div>
                  </div>
                  <NexusButton variant="ghost" size="sm" className="hover:text-primary text-[9px] tracking-widest">Connect_Node</NexusButton>
                </div>
              </div>
            </NexusCard>
          ))}
        </div>
      </main>
    </div>
  );
}