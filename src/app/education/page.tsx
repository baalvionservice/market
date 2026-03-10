"use client"

import { TEACHERS } from "@/lib/mock-data"
import { Navbar } from "@/components/layout/navbar"
import { NexusCard, NexusBadge } from "@/components/ui/nexus-card"
import { NexusButton } from "@/components/ui/nexus-button"
import { Star, Users, Play, ChevronRight } from "lucide-react"

export default function EducationHome() {
  const featuredTeachers = TEACHERS.slice(0, 12);

  return (
    <div className="min-h-screen bg-background font-body">
      <Navbar />
      
      <main className="container mx-auto pt-40 pb-20 px-10">
        <header className="mb-20">
          <NexusBadge variant="success" className="mb-4">Elite Training Hub</NexusBadge>
          <h1 className="text-6xl font-headline font-bold mb-6">Academy.</h1>
          <p className="text-muted-foreground text-xl max-w-2xl font-light leading-relaxed">
            Master specialized cryptographic techniques and infrastructure defense from world-class operators.
          </p>
        </header>

        {/* Teachers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {featuredTeachers.map((teacher) => (
            <NexusCard key={teacher.id} variant="teacher" className="p-0">
              <div className="relative h-72 bg-white/[0.02]">
                <img 
                  src={teacher.avatar_url} 
                  className="w-full h-full object-cover opacity-90 group-hover:scale-105 transition-transform duration-700" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-6 left-6 flex items-center gap-4">
                  {teacher.is_live && <NexusBadge variant="live">Live Now</NexusBadge>}
                </div>
              </div>
              <div className="p-8">
                <div className="text-[11px] font-semibold text-primary mb-2 uppercase tracking-wider">{teacher.subject}</div>
                <h4 className="text-2xl font-semibold mb-4">{teacher.name}</h4>
                
                <div className="flex items-center gap-8 mb-10 text-muted-foreground">
                  <span className="flex items-center gap-2 text-sm font-medium"><Star className="w-4 h-4 text-primary fill-primary" /> {teacher.rating}</span>
                  <span className="flex items-center gap-2 text-sm font-medium"><Users className="w-4 h-4" /> {teacher.students_count}</span>
                </div>

                <div className="pt-6 border-t border-white/5 flex items-center justify-between">
                  <div>
                    <div className="text-[11px] text-muted-foreground font-medium mb-1 uppercase tracking-wider">Access Rate</div>
                    <div className="font-bold text-lg">{teacher.price_crypto} {teacher.currency}/hr</div>
                  </div>
                  <NexusButton variant="ghost" size="sm">
                    Connect <ChevronRight className="ml-1 w-4 h-4" />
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