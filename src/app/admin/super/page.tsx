"use client"

import { useState, useEffect } from "react"
import { 
  Users, 
  Activity, 
  CreditCard, 
  ShoppingBag, 
  MessageSquare, 
  ShieldCheck,
  TrendingUp,
  ArrowUpRight,
  ChevronRight,
  Zap,
  Globe,
  Bell
} from "lucide-react"
import { NexusCard, NexusBadge } from "@/components/ui/nexus-card"
import { NexusButton } from "@/components/ui/nexus-button"
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart, 
  Pie, 
  Cell,
  BarChart,
  Bar
} from "recharts"
import { motion, AnimatePresence } from "framer-motion"
import { REGIONS_DATA } from "@/lib/mock-data"
import { cn } from "@/lib/utils";

const REVENUE_DATA = Array.from({ length: 30 }).map((_, i) => ({
  name: `Day ${i + 1}`,
  education: 3000 + Math.random() * 2000,
  marketplace: 2000 + Math.random() * 2000,
  vip: 500 + Math.random() * 1000,
}));

const REVENUE_PIE = [
  { name: 'Education', value: 45, color: '#6C63FF' },
  { name: 'Marketplace', value: 35, color: '#00E676' },
  { name: 'VIP Orders', value: 12, color: '#FFD600' },
  { name: 'Forums', value: 8, color: '#00D4FF' },
];

const REGION_STATS = [
  { region: 'North America', val: 89430, color: '#00E676' },
  { region: 'Europe', val: 67210, color: '#6C63FF' },
  { region: 'East Asia', val: 54320, color: '#00D4FF' },
  { region: 'South Asia', val: 38760, color: '#FF9500' },
  { region: 'MENA', val: 21340, color: '#FFD600' },
  { region: 'Latin America', val: 8430, color: '#FF6584' },
  { region: 'Africa', val: 5230, color: '#A855F7' },
];

export default function SuperAdminDashboard() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div className="p-10 pb-32 space-y-12 max-w-[1600px] mx-auto">
      {/* Header */}
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-8">
        <div>
          <h1 className="text-4xl font-bold tracking-tight mb-2">Command Center</h1>
          <p className="text-gray-500 font-medium">Real-time oversight of the Market Underworld global infrastructure.</p>
        </div>
        <div className="flex items-center gap-4">
          <NexusButton variant="outline" className="border-white/5 h-12 px-6 text-gray-400 font-bold">
            <Zap className="w-4 h-4 mr-2" /> Run Diagnostics
          </NexusButton>
          <NexusButton className="bg-red-600 hover:bg-red-700 h-12 px-8 font-bold">
            <Bell className="w-4 h-4 mr-2" /> Global Announcement
          </NexusButton>
        </div>
      </header>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {[
          { label: 'Total Platform Users', val: '3,773', sub: '343 Teachers • 3,430 Students', icon: Users, color: 'text-purple-400', bg: 'bg-purple-500/10' },
          { label: 'Active Sessions', val: '247', sub: '89 classes • 158 browsing', icon: Activity, color: 'text-emerald-400', bg: 'bg-emerald-500/10', pulse: true },
          { label: 'Total Revenue', val: '$284,720', sub: '84.7 ETH + 12,430 USDT', icon: CreditCard, color: 'text-amber-400', bg: 'bg-amber-500/10' },
          { label: 'Marketplace Orders', val: '8,432', sub: '1,247 this month', icon: ShoppingBag, color: 'text-cyan-400', bg: 'bg-cyan-500/10' },
          { label: 'Forum Activity', val: '47,832', sub: '342 new today', icon: MessageSquare, color: 'text-blue-400', bg: 'bg-blue-500/10' },
          { label: 'Platform Health', val: '99.8%', sub: '0 incidents this month', icon: ShieldCheck, color: 'text-rose-400', bg: 'bg-rose-500/10' },
        ].map((stat, i) => (
          <NexusCard key={i} variant="stats" className="bg-white/[0.02] border-white/5 p-8 hover:border-red-500/20 transition-all group">
            <div className="flex items-center justify-between mb-8">
              <div className={cn("p-4 rounded-2xl", stat.bg, stat.color)}>
                <stat.icon className={cn("w-6 h-6", stat.pulse && "animate-pulse")} />
              </div>
              <div className="flex items-center gap-2 bg-emerald-500/10 text-emerald-400 text-[10px] font-bold px-3 py-1 rounded-lg">
                <ArrowUpRight className="w-3.5 h-3.5" /> +12.4%
              </div>
            </div>
            <div>
              <div className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-1">{stat.label}</div>
              <div className="text-4xl font-bold text-white mb-2">{stat.val}</div>
              <div className="text-xs text-gray-500 font-medium">{stat.sub}</div>
            </div>
          </NexusCard>
        ))}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        <NexusCard className="xl:col-span-2 p-10 bg-white/[0.02] border-white/5 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-red-500/5 blur-[80px] rounded-full" />
          <div className="flex justify-between items-center mb-12">
            <div>
              <h3 className="text-2xl font-bold mb-1">Revenue Stream Analysis</h3>
              <p className="text-sm text-gray-500">Cross-departmental earnings over the last 30 days.</p>
            </div>
            <div className="flex gap-2">
              {['7D', '30D', '90D', '1Y'].map(t => (
                <button key={t} className={cn("px-4 py-2 rounded-xl text-[10px] font-bold transition-all", t === '30D' ? 'bg-red-600 text-white shadow-lg shadow-red-500/20' : 'bg-white/5 text-gray-500 hover:text-white')}>{t}</button>
              ))}
            </div>
          </div>
          <div className="h-[400px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={REVENUE_DATA}>
                <defs>
                  <linearGradient id="colorEdu" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#6C63FF" stopOpacity={0.3}/><stop offset="95%" stopColor="#6C63FF" stopOpacity={0}/></linearGradient>
                  <linearGradient id="colorMkt" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#00E676" stopOpacity={0.3}/><stop offset="95%" stopColor="#00E676" stopOpacity={0}/></linearGradient>
                  <linearGradient id="colorVIP" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#FFD600" stopOpacity={0.3}/><stop offset="95%" stopColor="#FFD600" stopOpacity={0}/></linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff05" vertical={false} />
                <XAxis dataKey="name" hide />
                <YAxis stroke="#6b7280" fontSize={10} axisLine={false} tickLine={false} tickFormatter={v => `$${v}`} />
                <Tooltip contentStyle={{ backgroundColor: '#070710', border: '1px solid #ffffff10', borderRadius: '12px' }} />
                <Area type="monotone" dataKey="education" stroke="#6C63FF" strokeWidth={3} fill="url(#colorEdu)" />
                <Area type="monotone" dataKey="marketplace" stroke="#00E676" strokeWidth={3} fill="url(#colorMkt)" />
                <Area type="monotone" dataKey="vip" stroke="#FFD600" strokeWidth={3} fill="url(#colorVIP)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </NexusCard>

        <NexusCard className="p-10 bg-white/[0.02] border-white/5">
          <h3 className="text-2xl font-bold mb-12">Revenue Allocation</h3>
          <div className="h-[300px] w-full relative mb-12">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={REVENUE_PIE} cx="50%" cy="50%" innerRadius={80} outerRadius={120} paddingAngle={8} dataKey="value">
                  {REVENUE_PIE.map((entry, index) => <Cell key={`cell-${index}`} fill={entry.color} stroke="none" />)}
                </Pie>
                <Tooltip contentStyle={{ backgroundColor: '#070710', border: '1px solid #ffffff10', borderRadius: '12px' }} />
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <div className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Total Monthly</div>
              <div className="text-2xl font-bold">$284,720</div>
            </div>
          </div>
          <div className="space-y-4">
            {REVENUE_PIE.map(source => (
              <div key={source.name} className="flex items-center justify-between text-xs font-bold">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full" style={{ backgroundColor: source.color }} />
                  <span className="text-gray-400">{source.name}</span>
                </div>
                <div className="text-right">
                  <div className="text-white">{source.value}%</div>
                  <div className="text-[10px] text-emerald-500">↑ +12%</div>
                </div>
              </div>
            ))}
          </div>
        </NexusCard>
      </div>

      {/* Global Activity Map Placeholder */}
      <section className="space-y-8">
        <h3 className="text-2xl font-bold flex items-center gap-3">
          <Globe className="w-6 h-6 text-red-500" /> Regional Performance Matrix
        </h3>
        <NexusCard className="p-0 border-white/5 bg-white/[0.02] overflow-hidden">
          <table className="w-full text-left">
            <thead className="bg-white/[0.01] border-b border-white/5">
              <tr>
                <th className="p-6 text-[10px] font-bold text-gray-500 uppercase tracking-widest">Region</th>
                <th className="p-6 text-[10px] font-bold text-gray-500 uppercase tracking-widest text-center">Active Nodes</th>
                <th className="p-6 text-[10px] font-bold text-gray-500 uppercase tracking-widest text-center">Users</th>
                <th className="p-6 text-[10px] font-bold text-gray-500 uppercase tracking-widest text-right">Revenue</th>
                <th className="p-6 text-[10px] font-bold text-gray-500 uppercase tracking-widest text-center">Status</th>
                <th className="p-6 text-[10px] font-bold text-gray-500 uppercase tracking-widest text-right">Command</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {REGION_STATS.map((row) => (
                <tr key={row.region} className="hover:bg-white/[0.01] transition-colors group">
                  <td className="p-6">
                    <div className="flex items-center gap-4">
                      <div className="w-1.5 h-10 rounded-full" style={{ backgroundColor: row.color }} />
                      <div className="font-bold text-lg">{row.region}</div>
                    </div>
                  </td>
                  <td className="p-6 text-center font-mono text-gray-400">42 Nodes</td>
                  <td className="p-6 text-center font-bold">1,240</td>
                  <td className="p-6 text-right font-bold text-white">${row.val.toLocaleString()}</td>
                  <td className="p-6">
                    <div className="flex justify-center">
                      <NexusBadge variant="success" className="bg-emerald-500/10 text-emerald-400 border-none px-4">Operational</NexusBadge>
                    </div>
                  </td>
                  <td className="p-6 text-right">
                    <NexusButton variant="ghost" size="sm" className="h-10 px-4 text-[10px] font-bold border border-white/5 hover:border-red-500/20">
                      Access Node <ChevronRight className="w-3.5 h-3.5 ml-2" />
                    </NexusButton>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </NexusCard>
      </section>

      {/* Emergency Quick Access */}
      <section className="bg-red-600/5 border border-red-500/20 rounded-[2.5rem] p-12 flex flex-col lg:flex-row items-center justify-between gap-12">
        <div className="flex items-center gap-8">
          <div className="w-20 h-20 rounded-3xl bg-red-500/10 flex items-center justify-center text-red-500 shadow-[0_0_50px_rgba(239,68,68,0.2)]">
            <AlertOctagon className="w-10 h-10" />
          </div>
          <div>
            <h2 className="text-3xl font-bold text-white mb-2">Emergency Protocols</h2>
            <p className="text-gray-500 font-medium max-w-xl">Instant platform-wide command overrides for critical infrastructure management.</p>
          </div>
        </div>
        <div className="flex gap-4">
          <NexusButton variant="outline" className="border-red-500/20 text-red-500 h-14 px-10 hover:bg-red-500/10 font-bold">Maintenance Mode</NexusButton>
          <NexusButton className="bg-red-600 hover:bg-red-700 h-14 px-12 font-bold shadow-2xl shadow-red-500/20">Pause Platform</NexusButton>
        </div>
      </section>
    </div>
  );
}

function AlertOctagon(props: any) {
  return (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="7.86 2 16.14 2 22 7.86 22 16.14 16.14 22 7.86 22 2 16.14 2 7.86 7.86 2" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" /></svg>
  )
}