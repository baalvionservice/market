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
  Cell,
  PieChart,
  Pie
} from "recharts"
import { 
  Shield, 
  Activity,
  Zap,
  Globe,
  Database,
  Terminal,
} from "lucide-react"

const NETWORK_LOAD = [
  { name: '00:00', load: 42, threads: 120 },
  { name: '04:00', load: 38, threads: 98 },
  { name: '08:00', load: 76, threads: 245 },
  { name: '12:00', load: 89, threads: 312 },
  { name: '16:00', load: 62, threads: 189 },
  { name: '20:00', load: 94, threads: 401 },
  { name: '23:59', load: 71, threads: 280 },
];

const REGIONAL_NODES = [
  { name: 'North America', value: 45, color: '#3b82f6' },
  { name: 'Europe', value: 30, color: '#6366f1' },
  { name: 'Asia Pacific', value: 15, color: '#10b981' },
  { name: 'Others', value: 10, color: '#f59e0b' },
];

export default function AdminDashboard() {
  return (
    <div className="min-h-screen bg-background font-body">
      <Navbar />
      
      <main className="container mx-auto pt-40 pb-20 px-10">
        <header className="mb-16 flex flex-col md:flex-row md:items-center justify-between gap-10">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <NexusBadge variant="success">Systems Operational</NexusBadge>
              <NexusBadge variant="default">v9.4.2</NexusBadge>
            </div>
            <h1 className="text-5xl font-headline font-bold mb-2">Command Center</h1>
            <p className="text-muted-foreground text-lg font-light">Real-time oversight of global infrastructure.</p>
          </div>
          <div className="flex gap-4">
            <NexusButton variant="outline">Activity Logs</NexusButton>
            <NexusButton variant="primary">Security Actions</NexusButton>
          </div>
        </header>

        {/* Stats Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {[
            { label: 'Throughput', value: '1.24 TB/s', icon: Zap, status: '+2.4%' },
            { label: 'Active Nodes', value: '42,891', icon: Activity, status: '+12%' },
            { label: 'Ledger Value', value: '942.8 BTC', icon: Database, status: '+0.4%' },
            { label: 'Integrity', value: '99.98%', icon: Shield, status: 'Nominal' },
          ].map((stat, i) => (
            <NexusCard key={i} variant="stats">
              <div className="p-3 bg-primary/5 rounded-2xl text-primary">
                <stat.icon className="w-6 h-6" />
              </div>
              <div>
                <div className="text-sm font-medium text-muted-foreground mb-1">{stat.label}</div>
                <div className="text-2xl font-bold">{stat.value}</div>
              </div>
            </NexusCard>
          ))}
        </div>

        {/* Analytics Row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          <NexusCard className="lg:col-span-2">
            <h3 className="text-xl font-semibold mb-10">Network Traffic Analysis</h3>
            <div className="h-[340px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={NETWORK_LOAD}>
                  <defs>
                    <linearGradient id="colorLoad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.2}/>
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.02)" vertical={false} />
                  <XAxis dataKey="name" stroke="rgba(255,255,255,0.3)" fontSize={12} tickLine={false} axisLine={false} dy={10} />
                  <YAxis stroke="rgba(255,255,255,0.3)" fontSize={12} tickLine={false} axisLine={false} dx={-10} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#0b0b11', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '12px' }}
                  />
                  <Area type="monotone" dataKey="load" stroke="#3b82f6" strokeWidth={2} fill="url(#colorLoad)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </NexusCard>

          <NexusCard>
            <h3 className="text-xl font-semibold mb-10">Regional Distribution</h3>
            <div className="h-[240px] w-full relative mb-10">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={REGIONAL_NODES} innerRadius={70} outerRadius={90} paddingAngle={8} dataKey="value" stroke="none">
                    {REGIONAL_NODES.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-3xl font-bold">343</span>
                <span className="text-xs text-muted-foreground font-medium">Nodes</span>
              </div>
            </div>
            <div className="space-y-4">
              {REGIONAL_NODES.map((node, i) => (
                <div key={i} className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-3">
                    <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: node.color }} />
                    <span className="text-muted-foreground font-medium">{node.name}</span>
                  </div>
                  <span className="font-bold">{node.value}%</span>
                </div>
              ))}
            </div>
          </NexusCard>
        </div>

        {/* Recent Events */}
        <NexusCard>
          <div className="flex items-center justify-between mb-10">
            <h3 className="text-xl font-semibold">Security Events</h3>
            <NexusButton variant="ghost" size="sm">Export CSV</NexusButton>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-white/5 text-muted-foreground font-medium">
                  <th className="pb-4 px-2">Timestamp</th>
                  <th className="pb-4 px-2">Source</th>
                  <th className="pb-4 px-2">Action</th>
                  <th className="pb-4 px-2">Status</th>
                  <th className="pb-4 px-2 text-right">Value</th>
                </tr>
              </thead>
              <tbody className="font-light">
                {[
                  { time: '14:42:01', src: 'Node X92', action: 'Order Settlement', status: 'Verified', load: '0.450 BTC' },
                  { time: '14:41:58', src: 'User Auth', action: 'Session Encrypted', status: 'Secured', load: 'AES-256' },
                  { time: '14:41:52', src: 'Hub SA-12', action: 'Cluster Sync', status: 'Active', load: '12.4 MB/s' },
                  { time: '14:41:45', src: 'System Core', action: 'Load Balance', status: 'Completed', load: 'Optimal' },
                ].map((row, i) => (
                  <tr key={i} className="border-b border-white/5 hover:bg-white/[0.02] transition-colors">
                    <td className="py-5 px-2 text-muted-foreground">{row.time}</td>
                    <td className="py-5 px-2 font-medium">{row.src}</td>
                    <td className="py-5 px-2 text-muted-foreground">{row.action}</td>
                    <td className="py-5 px-2">
                      <NexusBadge variant={row.status === 'Verified' ? 'success' : 'info'}>{row.status}</NexusBadge>
                    </td>
                    <td className="py-5 px-2 text-right font-medium">{row.load}</td>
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