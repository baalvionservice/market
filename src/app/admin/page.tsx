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
  Shield, 
  Activity,
  Zap,
  Database,
  ArrowUpRight,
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
    <div className="min-h-screen bg-background font-body text-white">
      <Navbar />
      
      <main className="container mx-auto pt-32 pb-20 px-6 max-w-7xl">
        <header className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <h1 className="text-3xl font-medium mb-2">Command Center</h1>
            <p className="text-muted-foreground text-[15px] font-light">Global cryptographic infrastructure oversight.</p>
          </div>
          <div className="flex gap-3">
            <NexusButton variant="secondary" size="sm">System Logs</NexusButton>
            <NexusButton variant="primary" size="sm">Security Audit</NexusButton>
          </div>
        </header>

        {/* Stats Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          {[
            { label: 'Throughput', value: '1.24 TB/s', icon: Zap, growth: '+2.4%' },
            { label: 'Active Nodes', value: '42,891', icon: Activity, growth: '+12.1%' },
            { label: 'Network Value', value: '942.8 BTC', icon: Database, growth: '+0.4%' },
            { label: 'Integrity', value: '99.98%', icon: Shield, growth: 'Steady' },
          ].map((stat, i) => (
            <NexusCard key={i} variant="stats">
              <div className="flex items-center justify-between mb-4">
                <div className="p-2 bg-white/5 rounded-xl text-muted-foreground">
                  <stat.icon className="w-4 h-4" />
                </div>
                <span className="text-[11px] font-medium text-primary flex items-center">
                  {stat.growth} <ArrowUpRight className="w-3 h-3 ml-0.5" />
                </span>
              </div>
              <div className="text-[12px] text-muted-foreground mb-1 font-light uppercase tracking-wider">{stat.label}</div>
              <div className="text-2xl font-medium">{stat.value}</div>
            </NexusCard>
          ))}
        </div>

        {/* Analytics Row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-10">
          <NexusCard className="lg:col-span-2 p-10">
            <div className="flex items-center justify-between mb-10">
              <h3 className="text-lg font-medium">Network Activity</h3>
              <NexusBadge>7D Overview</NexusBadge>
            </div>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={NETWORK_LOAD}>
                  <defs>
                    <linearGradient id="colorLoad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.08}/>
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" vertical={false} />
                  <XAxis dataKey="name" stroke="rgba(255,255,255,0.2)" fontSize={11} tickLine={false} axisLine={false} dy={10} />
                  <YAxis stroke="rgba(255,255,255,0.2)" fontSize={11} tickLine={false} axisLine={false} dx={-10} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#0b0b11', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '12px', fontSize: '12px', boxShadow: '0 10px 30px rgba(0,0,0,0.5)' }}
                    itemStyle={{ color: '#fff' }}
                  />
                  <Area type="monotone" dataKey="load" stroke="#3b82f6" strokeWidth={2} fill="url(#colorLoad)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </NexusCard>

          <NexusCard className="p-10">
            <h3 className="text-lg font-medium mb-8">System Health</h3>
            <div className="space-y-8">
              {[
                { name: 'Auth Layer', status: 'Optimal', val: 98 },
                { name: 'Ledger Sync', status: 'Steady', val: 84 },
                { name: 'Global Gateways', status: 'Optimal', val: 92 },
              ].map((item, i) => (
                <div key={i}>
                  <div className="flex justify-between text-[13px] mb-2">
                    <span className="text-muted-foreground font-light">{item.name}</span>
                    <span className="text-white/80 font-medium">{item.status}</span>
                  </div>
                  <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-primary rounded-full transition-all duration-1000" 
                      style={{ width: `${item.val}%` }} 
                    />
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-12 pt-12 border-t border-white/5">
              <p className="text-[12px] text-muted-foreground leading-relaxed font-light">
                All systems reporting nominal. Next scheduled maintenance in 4h 12m.
              </p>
            </div>
          </NexusCard>
        </div>

        {/* Recent Events */}
        <NexusCard className="p-0 overflow-hidden">
          <div className="px-10 py-6 border-b border-white/[0.04] flex items-center justify-between">
            <h3 className="text-lg font-medium">Event Stream</h3>
            <NexusButton variant="ghost" size="sm" className="text-xs">Download Report</NexusButton>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-[13px]">
              <thead>
                <tr className="text-muted-foreground font-medium border-b border-white/[0.04] bg-white/[0.01]">
                  <th className="py-4 px-10">Timestamp</th>
                  <th className="py-4 px-10">Node</th>
                  <th className="py-4 px-10">Operation</th>
                  <th className="py-4 px-10">Status</th>
                  <th className="py-4 px-10 text-right">Metric</th>
                </tr>
              </thead>
              <tbody className="text-white/70">
                {[
                  { time: '14:42:01', src: 'X-92', action: 'Settlement', status: 'Verified', load: '0.450 BTC' },
                  { time: '14:41:58', src: 'Auth-01', action: 'Encryption', status: 'Secured', load: 'AES-256' },
                  { time: '14:41:52', src: 'Hub-SA', action: 'Sync', status: 'Active', load: '12.4 MB/s' },
                  { time: '14:41:45', src: 'Core-01', action: 'Balance', status: 'Optimal', load: 'Nominal' },
                ].map((row, i) => (
                  <tr key={i} className="border-b border-white/[0.04] hover:bg-white/[0.01] transition-colors">
                    <td className="py-5 px-10 text-muted-foreground font-light">{row.time}</td>
                    <td className="py-5 px-10 font-medium">{row.src}</td>
                    <td className="py-5 px-10">{row.action}</td>
                    <td className="py-5 px-10">
                      <NexusBadge variant={row.status === 'Verified' ? 'success' : 'info'}>{row.status}</NexusBadge>
                    </td>
                    <td className="py-5 px-10 text-right font-mono text-[12px] text-muted-foreground">{row.load}</td>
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