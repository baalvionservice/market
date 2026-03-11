"use client"

import { useState, useEffect } from "react"
import { COUNTRIES_DATA } from "@/lib/mock-data"
import { NexusCard, NexusBadge } from "@/components/ui/nexus-card"
import { NexusButton } from "@/components/ui/nexus-button"
import { 
  Globe, 
  Users, 
  CreditCard, 
  MessageSquare, 
  TrendingUp, 
  ChevronRight,
  Calendar,
  Zap,
  ArrowUpRight,
  Filter
} from "lucide-react"
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar,
  Cell
} from "recharts"
import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

const REVENUE_DATA = Array.from({ length: 30 }).map((_, i) => ({
  name: `Day ${i + 1}`,
  india: 1000 + Math.random() * 500,
  pakistan: 500 + Math.random() * 300,
  bangladesh: 300 + Math.random() * 200,
}));

export default function RegionDashboard() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div className="p-8 pb-32 max-w-7xl mx-auto space-y-12">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-4xl font-bold tracking-tight mb-2">🌿 South Asia Region</h1>
          <p className="text-gray-500 font-medium">Regional Command Center • Raj Patel</p>
        </div>
        <div className="flex gap-4">
          <NexusButton variant="outline" className="border-white/5 h-12">
            <MessageSquare className="w-4 h-4 mr-2" /> Message Teachers
          </NexusButton>
          <NexusButton className="bg-orange-600 hover:bg-orange-700 h-12 px-8 font-bold">
            📢 Region Announcement
          </NexusButton>
        </div>
      </header>

      {/* Stats Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {[
          { label: 'Countries', val: '7', sub: 'All Active', icon: Globe, color: 'text-blue-400' },
          { label: 'Teachers', val: '49', sub: '2 Pending', icon: Users, color: 'text-orange-400' },
          { label: 'Students', val: '490', sub: '+12 new', icon: Users, color: 'text-cyan-400' },
          { label: 'Revenue', val: '$38,760', sub: '↑ +$2.3k', icon: CreditCard, color: 'text-emerald-400' },
          { label: 'Classes', val: '34', sub: 'Today', icon: Calendar, color: 'text-purple-400' },
          { label: 'Forum', val: '12.4k', sub: 'Posts', icon: MessageSquare, color: 'text-blue-400' },
        ].map((stat, i) => (
          <NexusCard key={i} className="p-5 bg-white/[0.02] border-white/5 flex flex-col justify-between h-32">
            <div className="flex justify-between items-start">
              <stat.icon className={cn("w-4 h-4", stat.color)} />
              <div className="text-[10px] font-bold text-emerald-500">↑ 12%</div>
            </div>
            <div>
              <div className="text-xl font-bold text-white">{stat.val}</div>
              <div className="text-[9px] font-bold text-gray-500 uppercase tracking-widest">{stat.label}</div>
            </div>
          </NexusCard>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Country Grid */}
        <div className="lg:col-span-8 space-y-8">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold">Countries in South Asia</h2>
            <NexusButton variant="ghost" size="sm" className="text-orange-500 font-bold">View List View</NexusButton>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {COUNTRIES_DATA.map((country) => (
              <NexusCard key={country.id} className="p-6 border-white/5 bg-white/[0.01] hover:border-orange-500/20 transition-all group">
                <div className="flex justify-between items-start mb-6">
                  <div className="flex items-center gap-4">
                    <span className="text-4xl">{country.flag}</span>
                    <div>
                      <h3 className="text-xl font-bold">{country.name}</h3>
                      <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">Admin: {country.admin}</p>
                    </div>
                  </div>
                  <NexusBadge variant="success" className="bg-emerald-500/10 text-emerald-400 border-none">Active</NexusBadge>
                </div>
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="bg-white/5 p-3 rounded-xl border border-white/5">
                    <div className="text-[9px] font-bold text-gray-500 uppercase mb-1">Teachers</div>
                    <div className="font-bold">{country.teachers}</div>
                  </div>
                  <div className="bg-white/5 p-3 rounded-xl border border-white/5">
                    <div className="text-[9px] font-bold text-gray-500 uppercase mb-1">Revenue</div>
                    <div className="font-bold">${country.revenue.toLocaleString()}</div>
                  </div>
                </div>
                <NexusButton className="w-full h-10 border-white/5 text-[10px] font-bold group-hover:bg-orange-600 transition-all" variant="outline">
                  Manage Country <ChevronRight className="w-3 h-3 ml-2" />
                </NexusButton>
              </NexusCard>
            ))}
          </div>
        </div>

        {/* Right Analytics */}
        <div className="lg:col-span-4 space-y-8">
          <h2 className="text-2xl font-bold">Revenue Growth</h2>
          <NexusCard className="p-8 border-white/5 bg-white/[0.02] h-[400px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={REVENUE_DATA}>
                <defs>
                  <linearGradient id="colorIndia" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#FF9500" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#FF9500" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="name" hide />
                <Tooltip contentStyle={{ backgroundColor: '#0A0A0F', border: '1px solid #ffffff10' }} />
                <Area type="monotone" dataKey="india" stroke="#FF9500" fillOpacity={1} fill="url(#colorIndia)" strokeWidth={3} />
              </AreaChart>
            </ResponsiveContainer>
          </NexusCard>

          <NexusCard className="p-8 border-white/5 bg-white/[0.02] space-y-6">
            <h3 className="font-bold text-sm uppercase tracking-widest text-gray-500">Popular Subjects</h3>
            <div className="space-y-4">
              {[
                { name: 'Chemistry', teachers: 8, rev: '$12,340', val: 90 },
                { name: 'Physics', teachers: 7, rev: '$9,870', val: 75 },
                { name: 'Mathematics', teachers: 6, rev: '$8,230', val: 65 },
              ].map((sub) => (
                <div key={sub.name}>
                  <div className="flex justify-between text-xs font-bold mb-2">
                    <span className="text-gray-400">{sub.name}</span>
                    <span className="text-white">{sub.rev}</span>
                  </div>
                  <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                    <div className="h-full bg-orange-500" style={{ width: `${sub.val}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </NexusCard>
        </div>
      </div>
    </div>
  )
}