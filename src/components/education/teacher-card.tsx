"use client"

import { NexusCard, NexusBadge } from "@/components/ui/nexus-card"
import { NexusButton } from "@/components/ui/nexus-button"
import { Star, Users, ArrowRight, Globe } from "lucide-react"
import { Teacher } from "@/lib/types"
import { motion } from "framer-motion"
import Link from "next/link"

interface TeacherCardProps {
  teacher: Teacher;
  className?: string;
}

export const TeacherCard = ({ teacher, className }: TeacherCardProps) => {
  return (
    <motion.div
      whileHover={{ y: -5 }}
      transition={{ duration: 0.3 }}
      className={className}
    >
      <NexusCard variant="base" className="p-0 overflow-hidden border-white/5 bg-white/[0.02] group transition-all duration-500 hover:border-blue-500/30">
        <Link href={`/education/teacher/${teacher.id}`}>
          <div className="relative h-60 bg-gray-900/50 cursor-pointer overflow-hidden">
            <img 
              src={teacher.avatar_url} 
              className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" 
              alt={teacher.name}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0F] to-transparent opacity-80" />
            
            <div className="absolute top-4 left-4 flex gap-2">
              {teacher.is_live && (
                <NexusBadge variant="live" className="bg-black/60 backdrop-blur-md border border-red-500/20">
                  LIVE
                </NexusBadge>
              )}
              <NexusBadge variant="info" className="bg-black/60 backdrop-blur-md border border-blue-500/20">
                {teacher.regionId.toUpperCase()}
              </NexusBadge>
            </div>
            
            <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-xl">{getFlagEmoji(teacher.countryCode)}</span>
                <span className="text-xs font-bold text-white/70 uppercase tracking-widest">{teacher.country}</span>
              </div>
            </div>
          </div>
        </Link>
        
        <div className="p-6">
          <div className="flex justify-between items-start mb-3">
            <Link href={`/education/teacher/${teacher.id}`}>
              <div className="cursor-pointer">
                <div className="text-[10px] font-bold text-blue-500 mb-1 uppercase tracking-widest">{teacher.subject}</div>
                <h4 className="text-lg font-bold text-white group-hover:text-blue-400 transition-colors">
                  {teacher.name}
                </h4>
              </div>
            </Link>
            <div className="flex items-center gap-1.5 text-xs font-bold bg-white/5 px-2 py-1 rounded-md">
              <Star className="w-3.5 h-3.5 text-yellow-500 fill-yellow-500" /> 
              {teacher.rating}
            </div>
          </div>
          
          <div className="flex flex-wrap gap-2 mb-6">
            {teacher.tags.map(tag => (
              <span key={tag} className="text-[9px] font-bold px-2 py-0.5 rounded bg-blue-500/10 text-blue-400 border border-blue-500/20 uppercase">
                {tag}
              </span>
            ))}
          </div>

          <div className="flex items-center gap-6 mb-8 text-gray-500">
            <span className="flex items-center gap-1.5 text-xs font-bold">
              <Users className="w-3.5 h-3.5" /> 
              {teacher.students_count.toLocaleString()}
            </span>
            <span className="flex items-center gap-1.5 text-xs font-bold">
              <Globe className="w-3.5 h-3.5" /> 
              {teacher.regionId.toUpperCase()}
            </span>
          </div>

          <div className="pt-6 border-t border-white/5 flex items-center justify-between">
            <div>
              <div className="text-[10px] text-gray-500 font-bold uppercase mb-0.5 tracking-widest">Rate</div>
              <div className="font-bold text-md text-white">
                {teacher.price_crypto} {teacher.currency}
                <span className="text-gray-500 text-xs font-medium ml-1.5">(${teacher.price_usd})</span>
              </div>
            </div>
            <div className="flex gap-2">
              <Link href={`/education/teacher/${teacher.id}`}>
                <NexusButton variant="outline" size="sm" className="h-8 px-3 text-[11px] font-bold border-white/10 hover:bg-white/5">
                  Profile
                </NexusButton>
              </Link>
              <Link href={`/education/teacher/${teacher.id}?tab=booking`}>
                <NexusButton variant="primary" size="sm" className="h-8 px-3 text-[11px] font-bold nexus-gradient-bg">
                  Book
                </NexusButton>
              </Link>
            </div>
          </div>
        </div>
      </NexusCard>
    </motion.div>
  )
}

function getFlagEmoji(countryCode: string) {
  if (!countryCode) return "🌍";
  const codePoints = countryCode
    .toUpperCase()
    .split('')
    .map(char => 127397 + char.charCodeAt(0));
  return String.fromCodePoint(...codePoints);
}
