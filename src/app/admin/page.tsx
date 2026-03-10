"use client"

import { Navbar } from "@/components/layout/navbar"
import { CryptoTicker } from "@/components/layout/ticker"
import { NexusCard, NexusBadge } from "@/components/ui/nexus-card"
import { NexusButton } from "@/components/ui/nexus-button"
import { 
  BarChart, 
  Bar, 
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
  Cpu,
  Lock,
  Terminal,
  AlertTriangle,
  Zap,
  Globe,
  Database,
  Server,
  Layers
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
  { name: 'NA-Core', value: 45, color: 'var(--primary)' },
  { name: 'EU-Sec', value: 30, color: '#3b82f6' },
  { name: 'Asia-Hub', value: 15, color: '#f59e0b' },
  { name: 'Others', value: 10, color: '#6366f1' },
];

export default function AdminDashboard() {
  return (
    <div className="min-h-screen bg-background font-body">
      <CryptoTicker />
      <Navbar />
      
      <main className="container mx-auto pt-32 pb-20 px-6">
        <header className="mb-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <NexusBadge variant="success">System Online</NexusBadge>
              <NexusBadge>v9.4.2-stable</NexusBadge>
            </div>
            <h1 className="text-3xl font-headline font-bold">Command Center</h1>
            <p className="text-muted-foreground text-sm mt-1">Real-time infrastructure monitoring and node orchestration.</p>
          </div>
          <div className="flex gap-3">
            <NexusButton variant="outline" size="sm">System Logs</NexusButton>
            <NexusButton variant="primary" size="sm">Emergency Lockdown</NexusButton>
          </div>
        </header>

        {/* KPIs */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {[
            { label: 'Network Throughput', value: '1.24 TB/s', status: 'Optimal', icon: Zap, trend: '+2.4%' },
            { label: 'Active Terminals', value: '42,891', status: 'High Load', icon: Monitor, trend: '+12%' },
            { label: 'Ledger Volume', value: '942.8 BTC', status: 'Stable', icon: Database, trend: '+0.4%' },
            { label: 'Node Integrity', value: '99.98%', status: 'Nominal', icon: Shield, trend: '0.0%' },
          ].map((stat, i) => (
            <NexusCard key={i} variant="stats">
              <div className="p-2.5 bg-primary/10 rounded-lg text-primary">
                <stat.icon className="w-5 h-5" />
              </div>
              <div className="flex-1">
                <div className="text-[11px] text-muted-foreground font-bold uppercase tracking-wider">{stat.label}</div>
                <div className="text-xl font-bold mt-0.5">{stat.value}</div>
              </div>
              <div className="text-right">
                <div className="text-[10px] font-bold text-primary">{stat.trend}</div>
                <div className="text-[9px] text-muted-foreground uppercase">{stat.status}</div>
              </div>
            </NexusCard>
          ))}
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <NexusCard className="lg:col-span-2">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-sm font-bold uppercase tracking-widest flex items-center gap-2">
                <Activity className="w-4 h-4 text-primary" /> Traffic Analysis (Last 24h)
              </h3>
              <div className="flex gap-2">
                <NexusBadge>Live</NexusBadge>
              </div>
            </div>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={NETWORK_LOAD}>
                  <defs>
                    <linearGradient id="colorLoad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="var(--primary)" stopOpacity={0.1}/>
                      <stop offset="95%" stopColor="var(--primary)" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                  <XAxis dataKey="name" stroke="rgba(255,255,255,0.2)" fontSize={10} tickLine={false} axisLine={false} />
                  <YAxis stroke="rgba(255,255,255,0.2)" fontSize={10} tickLine={false} axisLine={false} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: 'var(--card)', border: '1px solid var(--border)', borderRadius: '8px' }}
                    itemStyle={{ color: 'var(--primary)', fontSize: '11px' }}
                  />
                  <Area type="monotone" dataKey="load" stroke="var(--primary)" strokeWidth={2} fillOpacity={1} fill="url(#colorLoad)" />
                  <Area type="monotone" dataKey="threads" stroke="#3b82f6" strokeWidth={2} fill="transparent" strokeDasharray="5 5" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </NexusCard>

          <NexusCard>
            <h3 className="text-sm font-bold uppercase tracking-widest flex items-center gap-2 mb-8">
              <Globe className="w-4 h-4 text-primary" /> Regional Distribution
            </h3>
            <div className="h-[200px] w-full relative">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={REGIONAL_NODES} innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value" stroke="none">
                    {REGIONAL_NODES.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                <span className="text-2xl font-bold">343</span>
                <span className="text-[10px] text-muted-foreground uppercase font-bold">Total Nodes</span>
              </div>
            </div>
            <div className="mt-6 space-y-3">
              {REGIONAL_NODES.map((node, i) => (
                <div key={i} className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full" style={{ backgroundColor: node.color }} />
                    <span className="text-muted-foreground">{node.name}</span>
                  </div>
                  <span className="font-bold">{node.value}%</span>
                </div>
              ))}
            </div>
          </NexusCard>
        </div>

        {/* Activity Logs */}
        <NexusCard>
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-sm font-bold uppercase tracking-widest flex items-center gap-2">
              <Terminal className="w-4 h-4 text-primary" /> Security Event Logs
            </h3>
            <NexusButton variant="ghost" size="sm">Export Data</NexusButton>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-border text-muted-foreground uppercase text-[10px] font-bold">
                  <th className="pb-4 px-2">Timestamp</th>
                  <th className="pb-4 px-2">Event Source</th>
                  <th className="pb-4 px-2">Action Taken</th>
                  <th className="pb-4 px-2">Integrity</th>
                  <th className="pb-4 px-2 text-right">Magnitude</th>
                </tr>
              </thead>
              <tbody className="font-code">
                {[
                  { time: '14:42:01', src: 'Node_X92', action: 'Settle_Order', status: 'Verified', load: '0.450 BTC', color: 'text-primary' },
                  { time: '14:41:58', src: 'User_Auth', action: 'Encrypt_Session', status: 'Secured', load: 'AES-256', color: 'text-blue-400' },
                  { time: '14:41:52', src: 'Hub_SA_12', action: 'Sync_Cluster', status: 'Active', load: '12.4 MB/S', color: 'text-primary' },
                  { time: '14:41:45', src: 'Intrusion_Det', action: 'Block_IP', status: 'Mitigated', load: 'High-Risk', color: 'text-destructive' },
                  { time: '14:41:30', src: 'Node_X93', action: 'Settle_Order', status: 'Verified', load: '1.200 ETH', color: 'text-primary' },
                ].map((row, i) => (
                  <tr key={i} className="border-b border-border/50 hover:bg-white/5 transition-colors group">
                    <td className="py-4 px-2 text-muted-foreground text-xs">{row.time}</td>
                    <td className="py-4 px-2 font-semibold">{row.src}</td>
                    <td className="py-4 px-2 text-muted-foreground">{row.action}</td>
                    <td className="py-4 px-2">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold border ${
                        row.status === 'Verified' || row.status === 'Secured' ? 'border-primary/20 text-primary bg-primary/5' : 
                        row.status === 'Active' ? 'border-blue-500/20 text-blue-400 bg-blue-500/5' : 
                        'border-destructive/20 text-destructive bg-destructive/5'
                      }`}>
                        {row.status}
                      </span>
                    </td>
                    <td className={`py-4 px-2 text-right font-bold ${row.color}`}>{row.load}</td>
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

function Monitor(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect width="20" height="14" x="2" y="3" rx="2" />
      <line x1="8" x2="16" y1="21" y2="21" />
      <line x1="12" x2="12" y1="17" y2="21" />
    </svg>
  )
}