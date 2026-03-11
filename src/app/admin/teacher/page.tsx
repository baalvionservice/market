"use client"

import { useState, useEffect } from "react"
import { NexusCard, NexusBadge } from "@/components/ui/nexus-card"
import { NexusButton } from "@/components/ui/nexus-button"
import { 
  Users, 
  Calendar, 
  CreditCard, 
  Star, 
  TrendingUp, 
  Zap,
  Clock,
  MessageSquare,
  Plus,
  ArrowRight,
  ArrowUpRight
} from "lucide-react"
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from "recharts"
import { motion, AnimatePresence } from "framer-motion"
import { cn } from "@/lib/utils"

const REVENUE_DATA = [
  { name: 'Jan', val: 0.14 },
  { name: 'Feb', val: 0.20 },
  { name: 'Mar', val: 0.24 },
];

export default function TeacherAdminDashboard() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div className="p-8 pb-32 max-w-7xl mx-auto space-y-12">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-4xl font-bold tracking-tight mb-2">Good Morning, Priya! ✨</h1>
          <p className="text-gray-500 font-medium">You're in the top 10% of teachers this month. Keep it up! 🎉</p>
        </div>
        <div className="flex gap-4">
          <NexusButton variant="outline" className="border-white/5 h-12">
            <Plus className="w-4 h-4 mr-2" /> Add Class Slot
          </NexusButton>
          <NexusButton className="bg-orange-600 hover:bg-orange-700 h-12 px-8 font-bold shadow-lg shadow-orange-500/20">
            🔴 Go Live Now
          </NexusButton>
        </div>
      </header>

      {/* Stats Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {[
          { label: 'My Students', val: '10/10', sub: 'Full capacity!', icon: Users, color: 'text-blue-400' },
          { label: 'Classes', val: '32', sub: 'This month', icon: Calendar, color: 'text-purple-400' },
          { label: 'Monthly ETH', val: '0.24 ETH', sub: '≈ $696', icon: CreditCard, color: 'text-emerald-400' },
          { label: 'My Rating', val: '4.9', sub: '247 reviews', icon: Star, color: 'text-amber-400' },
          { label: 'Streak', val: '28 Days', sub: 'Teaching streak', icon: Zap, color: 'text-orange-400' },
        ].map((stat, i) => (
          <NexusCard key={i} className="p-5 bg-white/[0.02] border-white/5 flex flex-col justify-between h-32">
            <div className="flex justify-between items-start">
              <stat.icon className={cn("w-4 h-4", stat.color)} />
              <div className="text-[10px] font-bold text-emerald-500">↑ {Math.floor(Math.random() * 15) + 5}%</div>
            </div>
            <div>
              <div className="text-xl font-bold text-white">{stat.val}</div>
              <div className="text-[9px] font-bold text-gray-500 uppercase tracking-widest">{stat.label}</div>
            </div>
          </NexusCard>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Main Content */}
        <div className="lg:col-span-8 space-y-12">
          {/* Revenue Chart */}
          <section className="space-y-8">
            <h2 className="text-2xl font-bold">Earnings Growth</h2>
            <NexusCard className="p-8 border-white/5 bg-white/[0.02] h-[350px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={REVENUE_DATA}>
                  <defs>
                    <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#FF9500" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#FF9500" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#ffffff05" vertical={false} />
                  <XAxis dataKey="name" stroke="#6b7280" fontSize={10} axisLine={false} tickLine={false} />
                  <YAxis stroke="#6b7280" fontSize={10} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={{ backgroundColor: '#0A0A0F', border: '1px solid #ffffff10' }} />
                  <Area type="monotone" dataKey="val" stroke="#FF9500" fillOpacity={1} fill="url(#colorRevenue)" strokeWidth={3} />
                </AreaChart>
              </ResponsiveContainer>
            </NexusCard>
          </section>

          {/* Student List */}
          <section className="space-y-8">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold">My Active Students (10)</h2>
              <NexusButton variant="ghost" size="sm" className="text-orange-500 font-bold">View Waitlist (3)</NexusButton>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                { name: "Aryan Mehta", progress: 82, last: "2h ago", streak: 12, paid: "0.24 ETH", avatar: "https://picsum.photos/seed/aryan/100/100" },
                { name: "Riya Patel", progress: 65, last: "5h ago", streak: 8, paid: "0.18 ETH", avatar: "https://picsum.photos/seed/riya/100/100" },
                { name: "Rohan Kumar", progress: 34, last: "1d ago", streak: 0, paid: "0.10 ETH", avatar: "https://picsum.photos/seed/rohan/100/100" },
                { name: "Aisha Sharma", progress: 78, last: "3h ago", streak: 15, paid: "0.22 ETH", avatar: "https://picsum.photos/seed/aisha/100/100" },
              ].map((student) => (
                <NexusCard key={student.name} className="p-6 border-white/5 bg-white/[0.01] hover:bg-white/[0.03] transition-all group cursor-pointer">
                  <div className="flex gap-5">
                    <img src={student.avatar} className="w-14 h-14 rounded-2xl object-cover" alt="avatar" />
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-start mb-2">
                        <h4 className="font-bold text-white group-hover:text-orange-400 transition-colors">{student.name}</h4>
                        <div className="text-[9px] font-bold text-gray-500 uppercase">{student.last}</div>
                      </div>
                      <div className="space-y-3">
                        <div>
                          <div className="flex justify-between text-[10px] font-bold mb-1">
                            <span className="text-gray-500 uppercase">Progress</span>
                            <span className="text-orange-400">{student.progress}%</span>
                          </div>
                          <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                            <div className="h-full bg-orange-500" style={{ width: `${student.progress}%` }} />
                          </div>
                        </div>
                        <div className="flex items-center justify-between text-[10px] font-bold">
                          <span className="text-gray-500 uppercase">Paid: {student.paid}</span>
                          <span className="text-orange-500">🔥 Streak: {student.streak}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </NexusCard>
              ))}
            </div>
          </section>
        </div>

        {/* Sidebar Analytics */}
        <div className="lg:col-span-4 space-y-12">
          {/* Next Classes */}
          <section className="space-y-8">
            <h2 className="text-2xl font-bold">Today's Schedule</h2>
            <div className="space-y-4">
              {[
                { time: "4:00 PM", name: "Aryan Mehta", subject: "Organic Chemistry", type: "private" },
                { time: "6:00 PM", name: "Riya Patel", subject: "Reaction Mechanics", type: "private" },
              ].map((item, i) => (
                <NexusCard key={i} className="p-5 border-white/10 bg-orange-500/5 flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="text-lg font-bold text-orange-500">{item.time}</div>
                    <div>
                      <div className="font-bold text-sm">{item.name}</div>
                      <div className="text-[10px] text-gray-500 font-bold uppercase">{item.subject}</div>
                    </div>
                  </div>
                  <NexusButton variant="primary" size="sm" className="h-8 px-4 text-[10px] font-bold bg-orange-600">Join</NexusButton>
                </NexusCard>
              ))}
            </div>
          </section>

          {/* Retention Circle */}
          <NexusCard className="p-8 border-white/5 bg-white/[0.02] text-center space-y-6">
            <h3 className="font-bold text-sm uppercase tracking-widest text-gray-500">Student Retention</h3>
            <div className="relative w-32 h-32 mx-auto">
              <svg className="w-full h-full" viewBox="0 0 100 100">
                <circle className="text-white/5 stroke-current" strokeWidth="8" fill="transparent" r="40" cx="50" cy="50" />
                <circle className="text-orange-500 stroke-current" strokeWidth="8" strokeDasharray="251.2" strokeDashoffset="25.12" strokeLinecap="round" fill="transparent" r="40" cx="50" cy="50" />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center font-bold text-2xl">90%</div>
            </div>
            <p className="text-xs text-gray-500 font-medium">9/10 students rebooked this month. You're in the top 10%! 🏆</p>
          </NexusCard>

          {/* Messages */}
          <section className="space-y-8">
            <h2 className="text-2xl font-bold">New Messages</h2>
            <div className="space-y-4">
              {[
                { name: "Aryan Mehta", msg: "Can we move today's class to 5PM?", time: "2h ago" },
                { name: "Country Admin", msg: "Your payout for Feb is processed.", time: "1d ago" },
              ].map((item, i) => (
                <div key={i} className="p-4 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 transition-all cursor-pointer">
                  <div className="flex justify-between items-baseline mb-1">
                    <div className="font-bold text-xs">{item.name}</div>
                    <div className="text-[9px] text-gray-500 font-bold uppercase">{item.time}</div>
                  </div>
                  <p className="text-[11px] text-gray-400 line-clamp-1 italic">"{item.msg}"</p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}