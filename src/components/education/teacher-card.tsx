"use client"

import { NexusCard, NexusBadge } from "@/components/ui/nexus-card"
import { NexusButton } from "@/components/ui/nexus-button"
import { Star, Users, ArrowRight } from "lucide-react"
import { Teacher } from "@/lib/types"

interface TeacherCardProps {
  teacher: Teacher;
  className?: string;
}

export const TeacherCard = ({ teacher, className }: TeacherCardProps) => {
  return (
    <NexusCard variant="base" className={`p-0 overflow-hidden border-white/10 bg-white/[0.03] group transition-all duration-500 hover:border-blue-500/30 ${className}`}>
      <div className="relative h-64 bg-gray-900/50">
        <img 
          src={teacher.avatar_url} 
          className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" 
          alt={teacher.name}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0F] to-transparent opacity-60" />
        <div className="absolute top-4 left-4">
          {teacher.is_live && (
            <NexusBadge variant="live" className="bg-black/60 backdrop-blur-md border border-red-500/20">
              Online
            </NexusBadge>
          )}
        </div>
      </div>
      
      <div className="p-8">
        <div className="text-[10px] font-bold text-blue-500 mb-2 uppercase tracking-widest">{teacher.subject}</div>
        <h4 className="text-xl font-bold mb-3 flex items-center gap-2">
          {teacher.name}
        </h4>
        
        <div className="flex items-center gap-6 mb-8 text-gray-400">
          <span className="flex items-center gap-1.5 text-xs font-bold">
            <Star className="w-3.5 h-3.5 text-yellow-500 fill-yellow-500" /> 
            {teacher.rating}
          </span>
          <span className="flex items-center gap-1.5 text-xs font-bold">
            <Users className="w-3.5 h-3.5" /> 
            {teacher.students_count.toLocaleString()}
          </span>
        </div>

        <div className="pt-6 border-t border-white/5 flex items-center justify-between">
          <div>
            <div className="text-[10px] text-gray-500 font-bold uppercase mb-0.5 tracking-widest">Rate</div>
            <div className="font-bold text-lg">{teacher.price_crypto} {teacher.currency}</div>
          </div>
          <NexusButton variant="outline" size="sm" className="font-bold border-white/10 hover:bg-blue-600 hover:text-white transition-all">
            Book <ArrowRight className="ml-1 w-3 h-3" />
          </NexusButton>
        </div>
      </div>
    </NexusCard>
  )
}
