"use client"

import { TEACHERS } from "@/lib/mock-data"
import { Navbar } from "@/components/layout/navbar"
import { NexusCard, NexusBadge } from "@/components/ui/nexus-card"
import { NexusButton } from "@/components/ui/nexus-button"
import { Star, Users, ChevronRight } from "lucide-react"

export default function EducationHome() {
  const featuredTeachers = TEACHERS.slice(0, 12);

  return (
    <div className="min-h-screen bg-background font-body">
      <Navbar />
      
      <main className="container mx-auto pt-32 pb-20 px-8 max-w-7xl">
        <header className="mb-16">
          <NexusBadge variant="success" className="mb-4">Elite Training Hub</NexusBadge>
          <h1 className="text-4xl font-medium mb-4">Academy</h1>
          <p className="text-muted-foreground text-lg max-w-xl font-light leading-relaxed">
            Master specialized cryptographic techniques from world-class operators.
          </p>
        </header>

        {/* Teachers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {featuredTeachers.map((teacher) => (
            <NexusCard key={teacher.id} variant="teacher" className="p-0 apple-card-hover">
              <div className="relative h-64 bg-white/[0.02]">
                <img 
                  src={teacher.avatar_url} 
                  className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-700" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/40 to-transparent" />
                <div className="absolute bottom-4 left-4">
                  {teacher.is_live && <NexusBadge variant="live">Live</NexusBadge>}
                </div>
              </div>
              <div className="p-8">
                <div className="text-[11px] font-medium text-primary mb-2 uppercase tracking-widest">{teacher.subject}</div>
                <h4 className="text-xl font-medium mb-3">{teacher.name}</h4>
                
                <div className="flex items-center gap-6 mb-8 text-muted-foreground">
                  <span className="flex items-center gap-1.5 text-xs font-light"><Star className="w-3.5 h-3.5 text-primary fill-primary" /> {teacher.rating}</span>
                  <span className="flex items-center gap-1.5 text-xs font-light"><Users className="w-3.5 h-3.5" /> {teacher.students_count.toLocaleString()}</span>
                </div>

                <div className="pt-6 border-t border-white/[0.04] flex items-center justify-between">
                  <div>
                    <div className="text-[10px] text-muted-foreground font-light uppercase mb-1">Access Rate</div>
                    <div className="font-medium text-base">{teacher.price_crypto} {teacher.currency}/hr</div>
                  </div>
                  <NexusButton variant="ghost" size="sm" className="text-xs">
                    Connect <ChevronRight className="ml-1 w-3.5 h-3.5" />
                  </NexusButton>
                </div>
              </div>
            </NexusCard>
          ))}
        </div>
      </main>
    </div>
  );
}