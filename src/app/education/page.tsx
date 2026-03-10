
"use client"

import { TEACHERS, REGIONS } from "@/lib/mock-data"
import { Navbar } from "@/components/layout/navbar"
import { CryptoTicker } from "@/components/layout/ticker"
import { NexusCard, NexusBadge } from "@/components/ui/nexus-card"
import { NexusButton } from "@/components/ui/nexus-button"
import { Star, MapPin, Users, Filter, Play } from "lucide-react"

export default function EducationHome() {
  const featuredTeachers = TEACHERS.slice(0, 12);

  return (
    <div className="min-h-screen">
      <CryptoTicker />
      <Navbar />
      
      <main className="container mx-auto pt-40 pb-20 px-6">
        <header className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <NexusBadge variant="region" className="bg-primary/20 text-primary mb-4">LEARNING CENTER</NexusBadge>
            <h1 className="text-5xl font-headline font-bold">Global Masterclasses</h1>
            <p className="text-muted-foreground mt-2">Learn from 343 verified masters across 7 global regions.</p>
          </div>
          <div className="flex gap-4">
            <NexusButton variant="secondary" size="sm"><Filter className="w-4 h-4 mr-2" /> Filters</NexusButton>
            <NexusButton variant="primary" size="sm">Start Teaching</NexusButton>
          </div>
        </header>

        {/* Regions Scroll */}
        <div className="flex gap-4 overflow-x-auto pb-8 mb-12 no-scrollbar">
          {REGIONS.map(region => (
            <button key={region.id} className="flex-shrink-0 px-6 py-3 bg-card border border-white/5 rounded-xl hover:border-primary/50 transition-all text-sm font-bold uppercase tracking-wider">
              {region.name}
            </button>
          ))}
        </div>

        {/* Teachers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {featuredTeachers.map((teacher) => (
            <NexusCard key={teacher.id} variant="teacher" className="group">
              <div className="relative h-56 w-full bg-white/5 overflow-hidden">
                <img 
                  src={teacher.avatar_url} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 grayscale group-hover:grayscale-0" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <NexusButton variant="icon" size="lg" className="bg-primary/20 backdrop-blur-md">
                    <Play className="w-8 h-8 fill-primary text-primary" />
                  </NexusButton>
                </div>
                {teacher.is_live && (
                  <NexusBadge variant="live" className="absolute top-4 left-4">LIVE</NexusBadge>
                )}
                <NexusBadge variant="region" className="absolute top-4 right-4 bg-black/50 backdrop-blur-md border border-white/10">
                  {teacher.country}
                </NexusBadge>
              </div>
              <div className="p-6">
                <div className="text-xs text-primary font-bold uppercase tracking-widest mb-1">{teacher.subject}</div>
                <h4 className="text-xl font-headline font-bold mb-3">{teacher.name}</h4>
                
                <div className="flex items-center gap-4 text-xs text-muted-foreground mb-6">
                  <span className="flex items-center gap-1"><Star className="w-3 h-3 text-primary fill-primary" /> {teacher.rating}</span>
                  <span className="flex items-center gap-1"><Users className="w-3 h-3" /> {teacher.students_count.toLocaleString()}</span>
                  <span className="flex items-center gap-1"><MapPin className="w-3 h-3" /> {teacher.region}</span>
                </div>

                <div className="pt-4 border-t border-white/5 flex items-center justify-between">
                  <div>
                    <div className="text-[10px] text-muted-foreground uppercase font-bold">STARTING AT</div>
                    <div className="font-mono font-bold text-secondary">{teacher.price_crypto} {teacher.currency}</div>
                  </div>
                  <NexusButton variant="ghost" size="sm" className="hover:text-primary">Enroll Now</NexusButton>
                </div>
              </div>
            </NexusCard>
          ))}
        </div>
      </main>
    </div>
  );
}
