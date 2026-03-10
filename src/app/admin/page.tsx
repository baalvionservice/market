"use client"

import { Navbar } from "@/components/layout/navbar"
import { NexusCard, NexusBadge } from "@/components/ui/nexus-card"
import { NexusButton } from "@/components/ui/nexus-button"
import { 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area,
} from "recharts"
import { 
  ShieldCheck, 
  Activity,
  Zap,
  Globe,
  ArrowUpRight,
  RefreshCcw
} from "lucide-react"

const DATA = [
  { name: 'Mon', load: 42 },
  { name: 'Tue', load: 38 },
  { name: 'Wed', load: 65 },
  { name: 'Thu', load: 78 },
  { name: 'Fri', load: 58 },
  { name: 'Sat', load: 84 },
  { name: 'Sun', load: 72 },
];

export default function AdminDashboard() {
  return (
    <div className="min-h-screen bg-background text-gray-900">
      <Navbar />
      
      <main className="container mx-auto pt-40 pb-32 px-8 max-w-7xl">
        <header className="mb-16 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <h1 className="text-4xl font-bold tracking-tight mb-2">Command Center</h1>
            <p className="text-gray-500 text-lg font-medium">Global infrastructure and node oversight.</p>
          </div>
          <div className="flex gap-3">
            <NexusButton variant="outline">
              <RefreshCcw className="w-4 h-4 mr-2" /> Sync
            </NexusButton>
            <NexusButton>Deploy Update</NexusButton>
          </div>
        </header>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {[
            { label: 'Throughput', value: '1.24 TB/s', icon: Zap, growth: '+2.4%' },
            { label: 'Nodes', value: '42,891', icon: Activity, growth: '+12.1%' },
            { label: 'Coverage', value: '94.2%', icon: Globe, growth: '+0.4%' },
            { label: 'Security', value: 'Optimal', icon: ShieldCheck, growth: 'Stable' },
          ].map((stat, i) => (
            <NexusCard key={i} variant="stats">
              <div className="flex items-center justify-between mb-6">
                <div className="p-2.5 bg-gray-50 rounded-xl text-gray-500">
                  <stat.icon className="w-5 h-5" />
                </div>
                <NexusBadge variant="info">{stat.growth}</NexusBadge>
              </div>
              <div className="text-[12px] text-gray-400 font-bold uppercase tracking-wider mb-1">{stat.label}</div>
              <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
            </NexusCard>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          <NexusCard className="lg:col-span-2">
            <div className="flex items-center justify-between mb-10">
              <h3 className="text-xl font-bold">Network Activity</h3>
              <div className="flex gap-1.5 p-1 bg-gray-50 rounded-full">
                {['24H', '7D', '30D'].map(t => (
                  <button key={t} className={`px-4 py-1.5 rounded-full text-[11px] font-bold transition-all ${
                    t === '7D' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-400 hover:text-gray-600'
                  }`}>{t}</button>
                ))}
              </div>
            </div>
            <div className="h-[350px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={DATA}>
                  <defs>
                    <linearGradient id="colorLoad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.08}/>
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                  <XAxis dataKey="name" stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} dy={10} />
                  <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#fff', border: '1px solid #f1f5f9', borderRadius: '12px', boxShadow: '0 4px 20px rgba(0,0,0,0.03)' }}
                  />
                  <Area type="monotone" dataKey="load" stroke="#3b82f6" strokeWidth={2.5} fill="url(#colorLoad)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </NexusCard>

          <NexusCard>
            <h3 className="text-xl font-bold mb-8">System Health</h3>
            <div className="space-y-8">
              {[
                { name: 'Gateway', status: 'Optimal', val: 98 },
                { name: 'Sync Core', status: 'Stable', val: 84 },
                { name: 'Auth Node', status: 'Optimal', val: 92 },
              ].map((item, i) => (
                <div key={i}>
                  <div className="flex justify-between text-[13px] mb-2 font-bold">
                    <span className="text-gray-400">{item.name}</span>
                    <span className="text-gray-900">{item.status}</span>
                  </div>
                  <div className="h-1.5 bg-gray-50 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-blue-600 transition-all duration-1000" 
                      style={{ width: `${item.val}%` }} 
                    />
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-12 pt-8 border-t border-gray-50 text-[13px] text-gray-400 leading-relaxed">
              Scheduled maintenance protocol 42-X in 4h 12m. No downtime expected.
            </div>
          </NexusCard>
        </div>
      </main>
    </div>
  );
}