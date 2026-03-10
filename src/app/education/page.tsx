"use client"

import { TEACHERS } from "@/lib/mock-data"
import { Navbar } from "@/components/layout/navbar"
import { NexusCard, NexusBadge } from "@/components/ui/nexus-card"
import { NexusButton } from "@/components/ui/nexus-button"
import { Star, Users, ArrowRight } from "lucide-react"

export default function EducationHome() {
  const featuredTeachers = TEACHERS.slice(0, 12);

  return (
    <div className="min-h-screen bg-background font-body">
      <Navbar />
      
      <main className="container mx-auto pt-44 pb-32 px-8 max-w-7xl">
        <header className="mb-20">
          <NexusBadge variant="success" className="mb-6">Elite Academy</NexusBadge>
          <h1 className="text-5xl font-bold mb-6 text-gray-900">Knowledge Network</h1>
          <p className="text-gray-500 text-xl max-w-2xl font-medium leading-relaxed">
            Learn from specialized operators with verifiable global performance records.
          </p>
        </header>

        {/* Teachers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {featuredTeachers.map((teacher) => (
            <NexusCard key={teacher.id} variant="teacher" className="p-0 apple-card-hover border-none">
              <div className="relative h-72 bg-gray-50">
                <img 
                  src={teacher.avatar_url} 
                  className="w-full h-full object-cover transition-all duration-1000 group-hover:scale-105" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-white/20 to-transparent" />
                <div className="absolute top-6 left-6">
                  {teacher.is_live && <NexusBadge variant="live" className="bg-white/90 backdrop-blur-md text-red-600">Online</NexusBadge>}
                </div>
              </div>
              <div className="p-10">
                <div className="text-[11px] font-bold text-blue-600 mb-3 uppercase tracking-widest">{teacher.subject}</div>
                <h4 className="text-2xl font-bold mb-4 text-gray-900">{teacher.name}</h4>
                
                <div className="flex items-center gap-8 mb-10 text-gray-400">
                  <span className="flex items-center gap-2 text-sm font-semibold"><Star className="w-4 h-4 text-blue-500 fill-blue-500" /> {teacher.rating}</span>
                  <span className="flex items-center gap-2 text-sm font-semibold"><Users className="w-4 h-4" /> {teacher.students_count.toLocaleString()}</span>
                </div>

                <div className="pt-8 border-t border-gray-50 flex items-center justify-between">
                  <div>
                    <div className="text-[11px] text-gray-400 font-bold uppercase mb-1 tracking-widest">Rate</div>
                    <div className="font-bold text-lg text-gray-900">{teacher.price_crypto} {teacher.currency}</div>
                  </div>
                  <NexusButton variant="outline" size="sm" className="font-bold hover:bg-blue-600 hover:text-white transition-all">
                    Connect <ArrowRight className="ml-2 w-4 h-4" />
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