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

const NETWORK_LOAD = [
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
    <div className="min-h-screen bg-background font-body text-gray-900">
      <Navbar />
      
      <main className="container mx-auto pt-44 pb-32 px-8 max-w-7xl">
        <header className="mb-20 flex flex-col md:flex-row md:items-end justify-between gap-10">
          <div>
            <h1 className="text-4xl font-bold mb-3">Command Center</h1>
            <p className="text-gray-500 text-lg font-medium">Global infrastructure and node oversight.</p>
          </div>
          <div className="flex gap-4">
            <NexusButton variant="outline" size="md">
              <RefreshCcw className="w-4 h-4 mr-2" /> Sync Data
            </NexusButton>
            <NexusButton variant="primary" size="md" className="shadow-lg shadow-blue-500/25">Deploy Updates</NexusButton>
          </div>
        </header>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {[
            { label: 'Throughput', value: '1.24 TB/s', icon: Zap, growth: '+2.4%' },
            { label: 'Nodes', value: '42,891', icon: Activity, growth: '+12.1%' },
            { label: 'Coverage', value: '94.2%', icon: Globe, growth: '+0.4%' },
            { label: 'Security', value: 'Optimal', icon: ShieldCheck, growth: 'Stable' },
          ].map((stat, i) => (
            <NexusCard key={i} variant="stats" className="border-none shadow-sm">
              <div className="flex items-center justify-between mb-8">
                <div className="p-3 bg-blue-50 rounded-2xl text-blue-600">
                  <stat.icon className="w-5 h-5" />
                </div>
                <span className="text-[11px] font-bold text-blue-600 flex items-center bg-blue-50 px-2 py-1 rounded-lg">
                  {stat.growth} <ArrowUpRight className="w-3 h-3 ml-1" />
                </span>
              </div>
              <div className="text-[12px] text-gray-400 mb-2 font-bold uppercase tracking-widest">{stat.label}</div>
              <div className="text-3xl font-bold text-gray-900">{stat.value}</div>
            </NexusCard>
          ))}
        </div>

        {/* Analytics Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 mb-16">
          <NexusCard className="lg:col-span-2 p-12 border-none shadow-sm">
            <div className="flex items-center justify-between mb-14">
              <h3 className="text-xl font-bold">Network Activity</h3>
              <div className="flex gap-2">
                {['24H', '7D', '30D'].map(t => (
                  <button key={t} className={`px-4 py-1.5 rounded-full text-[11px] font-bold transition-all ${
                    t === '7D' ? 'bg-blue-600 text-white shadow-md' : 'text-gray-400 hover:text-gray-900'
                  }`}>{t}</button>
                ))}
              </div>
            </div>
            <div className="h-[350px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={NETWORK_LOAD}>
                  <defs>
                    <linearGradient id="colorLoad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.1}/>
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                  <XAxis dataKey="name" stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} dy={15} fontWeight={600} />
                  <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} dx={-15} fontWeight={600} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#fff', border: 'none', borderRadius: '16px', fontSize: '13px', boxShadow: '0 10px 40px rgba(0,0,0,0.05)', fontWeight: '600' }}
                  />
                  <Area type="monotone" dataKey="load" stroke="#3b82f6" strokeWidth={3} fill="url(#colorLoad)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </NexusCard>

          <NexusCard className="p-12 border-none shadow-sm">
            <h3 className="text-xl font-bold mb-12">Operational Health</h3>
            <div className="space-y-10">
              {[
                { name: 'Gateway', status: 'Optimal', val: 98 },
                { name: 'Sync Core', status: 'Stable', val: 84 },
                { name: 'Auth Node', status: 'Optimal', val: 92 },
              ].map((item, i) => (
                <div key={i}>
                  <div className="flex justify-between text-[13px] mb-3 font-bold">
                    <span className="text-gray-400">{item.name}</span>
                    <span className="text-gray-900">{item.status}</span>
                  </div>
                  <div className="h-2 bg-gray-50 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-blue-600 rounded-full transition-all duration-1000" 
                      style={{ width: `${item.val}%` }} 
                    />
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-14 pt-10 border-t border-gray-50">
              <p className="text-[13px] text-gray-400 leading-relaxed font-semibold">
                Scheduled maintenance protocol 42-X initiating in 4h 12m. No downtime expected.
              </p>
            </div>
          </NexusCard>
        </div>

        {/* Logs Table */}
        <NexusCard className="p-0 overflow-hidden border-none shadow-sm">
          <div className="px-12 py-8 border-b border-gray-50 flex items-center justify-between bg-gray-50/30">
            <h3 className="text-xl font-bold">Recent Operations</h3>
            <NexusButton variant="ghost" size="sm" className="text-xs font-bold text-blue-600">Export Report</NexusButton>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-[14px]">
              <thead>
                <tr className="text-gray-400 font-bold border-b border-gray-50 uppercase tracking-widest text-[11px]">
                  <th className="py-6 px-12">Timestamp</th>
                  <th className="py-6 px-12">Target Node</th>
                  <th className="py-6 px-12">Action</th>
                  <th className="py-6 px-12">Integrity</th>
                  <th className="py-6 px-12 text-right">Volume</th>
                </tr>
              </thead>
              <tbody className="text-gray-600">
                {[
                  { time: '14:42:01', src: 'X-92', action: 'Settlement', status: 'Verified', load: '0.450 BTC' },
                  { time: '14:41:58', src: 'Auth-01', action: 'Encryption', status: 'Optimal', load: 'AES-256' },
                  { time: '14:41:52', src: 'Hub-SA', action: 'Sync', status: 'Active', load: '12.4 MB/s' },
                  { time: '14:41:45', src: 'Core-01', action: 'Rebalance', status: 'Stable', load: 'Nominal' },
                ].map((row, i) => (
                  <tr key={i} className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors">
                    <td className="py-6 px-12 text-gray-400 font-semibold">{row.time}</td>
                    <td className="py-6 px-12 font-bold text-gray-900">{row.src}</td>
                    <td className="py-6 px-12 font-medium">{row.action}</td>
                    <td className="py-6 px-12">
                      <NexusBadge variant={row.status === 'Verified' ? 'success' : 'info'}>{row.status}</NexusBadge>
                    </td>
                    <td className="py-6 px-12 text-right font-bold text-gray-900">{row.load}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </NexusCard>
      </main>
    </div>
  );
}