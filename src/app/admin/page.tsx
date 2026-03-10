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
  TrendingUp, 
  Users, 
  ShoppingBag, 
  Globe, 
  ArrowUpRight, 
  Zap,
  Activity,
  Cpu,
  Network,
  Lock,
  Terminal,
  AlertTriangle,
  Server
} from "lucide-react"

const REVENUE_DATA = [
  { name: '00:00', value: 4200 },
  { name: '04:00', value: 3800 },
  { name: '08:00', value: 5600 },
  { name: '12:00', value: 8900 },
  { name: '16:00', value: 7200 },
  { name: '20:00', value: 9400 },
  { name: '23:59', value: 12100 },
];

const NODE_DATA = [
  { name: 'NA-East', value: 400, color: '#22d3ee' },
  { name: 'EU-West', value: 300, color: '#22c55e' },
  { name: 'AS-South', value: 200, color: '#e11d48' },
  { name: 'Global', value: 100, color: '#ffffff' },
];

export default function AdminDashboard() {
  return (
    <div className="min-h-screen bg-background grid-bg font-code">
      <div className="absolute inset-0 bg-black/60 pointer-events-none z-0" />
      <CryptoTicker />
      <Navbar />
      
      <main className="container mx-auto pt-48 pb-20 px-6 relative z-10">
        <header className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <NexusBadge variant="live" className="border-secondary/50 text-secondary bg-secondary/5">THREAT_LEVEL: LOW</NexusBadge>
              <span className="text-[10px] text-muted-foreground uppercase tracking-widest">Global Ops v4.2.0</span>
            </div>
            <h1 className="text-6xl font-headline font-bold italic tracking-tighter">Command <span className="gradient-text">Terminal</span></h1>
            <p className="text-muted-foreground mt-2 max-w-xl text-xs">Real-time settlement orchestration and node-level infrastructure monitoring across all active regions.</p>
          </div>
          <div className="flex gap-4">
            <NexusButton variant="secondary" size="sm" className="font-code uppercase text-[10px]">Dump Logs</NexusButton>
            <NexusButton variant="primary" size="sm" className="font-code uppercase text-[10px]">Flush Nodes</NexusButton>
          </div>
        </header>

        {/* SOC KPIs */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          {[
            { label: 'Ingest Rate', value: '42.8 GB/s', change: '+2.4%', icon: Cpu, color: 'text-primary' },
            { label: 'Active Sessions', value: '14,291', change: '+5.7%', icon: Users, color: 'text-secondary' },
            { label: 'TVL Locked', value: '$842.1M', change: '+12.1%', icon: Lock, color: 'text-tertiary' },
            { label: 'Uptime', value: '99.99%', change: 'STABLE', icon: Activity, color: 'text-success' },
          ].map((stat, i) => (
            <NexusCard key={i} variant="stats" className="border-white/5 bg-black/60 backdrop-blur-md">
              <div className={`p-2 border border-current bg-white/5 ${stat.color}`}>
                <stat.icon className="w-4 h-4" />
              </div>
              <div className="flex-1">
                <div className="text-[9px] text-muted-foreground uppercase tracking-widest">{stat.label}</div>
                <div className="text-xl font-bold font-code mt-1">{stat.value}</div>
              </div>
              <div className="flex flex-col items-end">
                <span className={`text-[8px] font-bold flex items-center gap-1 ${stat.change.startsWith('+') ? 'text-secondary' : 'text-primary'}`}>
                  {stat.change}
                </span>
              </div>
            </NexusCard>
          ))}
        </div>

        {/* Data Layer */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-12">
          <NexusCard variant="glow" className="lg:col-span-8 p-0 overflow-hidden terminal-box">
            <div className="bg-white/5 px-4 py-2 border-b border-white/10 flex items-center justify-between">
              <span className="text-[10px] text-primary uppercase font-bold tracking-widest flex items-center gap-2">
                <Terminal className="w-3 h-3" /> Volume_Traffic.bin
              </span>
              <div className="flex gap-1">
                <div className="w-2 h-2 bg-primary" />
                <div className="w-2 h-2 bg-secondary" />
                <div className="w-2 h-2 bg-tertiary" />
              </div>
            </div>
            <div className="p-6">
              <div className="h-[350px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={REVENUE_DATA}>
                    <defs>
                      <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#22d3ee" stopOpacity={0.2}/>
                        <stop offset="95%" stopColor="#22d3ee" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#ffffff05" vertical={false} />
                    <XAxis 
                      dataKey="name" 
                      stroke="#ffffff20" 
                      fontSize={10} 
                      tickLine={false} 
                      axisLine={false} 
                    />
                    <YAxis 
                      stroke="#ffffff20" 
                      fontSize={10} 
                      tickLine={false} 
                      axisLine={false}
                      tickFormatter={(value) => `${value/1000}k`}
                    />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#050816', border: '1px solid rgba(34,211,238,0.2)', borderRadius: '0px', fontClassName: 'font-code' }}
                      itemStyle={{ color: '#22d3ee', fontSize: '10px' }}
                      labelStyle={{ color: '#fff', fontWeight: 'bold', marginBottom: '4px' }}
                    />
                    <Area 
                      type="stepAfter" 
                      dataKey="value" 
                      stroke="#22d3ee" 
                      strokeWidth={1}
                      fillOpacity={1} 
                      fill="url(#colorValue)" 
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          </NexusCard>

          <NexusCard variant="base" className="lg:col-span-4 flex flex-col p-0 overflow-hidden border-primary/10">
            <div className="bg-primary/5 px-4 py-2 border-b border-white/10 text-[10px] uppercase font-bold text-primary">Regional_Nodes</div>
            <div className="p-6 flex-1 flex flex-col">
              <div className="h-[200px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={NODE_DATA}
                      innerRadius={60}
                      outerRadius={80}
                      paddingAngle={5}
                      dataKey="value"
                      stroke="none"
                    >
                      {NODE_DATA.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="grid grid-cols-2 gap-2 mt-4">
                {NODE_DATA.map((node, i) => (
                  <div key={i} className="flex items-center gap-2 p-2 bg-white/5 border border-white/5">
                    <div className="w-1.5 h-1.5" style={{ backgroundColor: node.color }} />
                    <span className="text-[9px] uppercase tracking-tighter text-muted-foreground">{node.name}</span>
                    <span className="text-[9px] ml-auto font-bold">{node.value}</span>
                  </div>
                ))}
              </div>
              
              <div className="mt-auto pt-6">
                <div className="p-3 border border-secondary/20 bg-secondary/5 relative">
                  <div className="flex items-center gap-2 mb-1 text-secondary">
                    <AlertTriangle className="w-3 h-3" />
                    <span className="text-[9px] font-bold uppercase tracking-widest">System Advisory</span>
                  </div>
                  <p className="text-[10px] text-muted-foreground leading-tight">
                    Node instability detected in EU-West segment. Auto-rebalancing traffic via NA-East hub.
                  </p>
                </div>
              </div>
            </div>
          </NexusCard>
        </div>

        {/* Event Logs */}
        <NexusCard variant="terminal" className="border-white/5">
          <div className="flex items-center justify-between mb-4 border-b border-white/10 pb-2">
            <div className="flex items-center gap-4">
              <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-white/40">Event_Log_Monitor</h3>
              <div className="flex items-center gap-1.5 text-secondary">
                <span className="w-1.5 h-1.5 bg-secondary animate-pulse" />
                <span className="text-[8px] uppercase font-bold">Listening...</span>
              </div>
            </div>
            <NexusButton variant="ghost" size="sm" className="text-[8px] uppercase tracking-widest">Filter_Events</NexusButton>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-[10px]">
              <thead>
                <tr className="text-muted-foreground border-b border-white/5">
                  <th className="pb-2 font-bold uppercase tracking-widest">Timestamp</th>
                  <th className="pb-2 font-bold uppercase tracking-widest">Entity</th>
                  <th className="pb-2 font-bold uppercase tracking-widest">Operation</th>
                  <th className="pb-2 font-bold uppercase tracking-widest">Status</th>
                  <th className="pb-2 text-right font-bold uppercase tracking-widest">Load</th>
                </tr>
              </thead>
              <tbody className="font-code">
                {[
                  { time: '14:22:01', id: 'TX_9421_ELITE', op: 'ORDER_SETTLE', status: 'CONFIRMED', load: '0.045 BTC', color: 'text-primary' },
                  { time: '14:21:58', id: 'ED_2102_QUANT', op: 'CERT_VERIFY', status: 'PROCESSING', load: '0.82 ETH', color: 'text-secondary' },
                  { time: '14:21:54', id: 'TX_9422_BULK', op: 'NODE_REWARD', status: 'CONFIRMED', load: '1.24 BTC', color: 'text-primary' },
                  { time: '14:21:49', id: 'TX_9423_NEXUS', op: 'SEC_AUDIT', status: 'FLAGGED', load: '0.005 BTC', color: 'text-tertiary' },
                ].map((row, i) => (
                  <tr key={i} className="hover:bg-white/5 border-b border-white/5 transition-colors">
                    <td className="py-2 text-white/30">{row.time}</td>
                    <td className="py-2 font-bold">{row.id}</td>
                    <td className="py-2 text-white/60">{row.op}</td>
                    <td className="py-2">
                      <span className={`px-1.5 py-0.5 border text-[8px] font-bold ${
                        row.status === 'CONFIRMED' ? 'border-secondary/50 text-secondary' : 
                        row.status === 'PROCESSING' ? 'border-primary/50 text-primary animate-pulse' : 
                        'border-tertiary/50 text-tertiary'
                      }`}>
                        {row.status}
                      </span>
                    </td>
                    <td className={`py-2 text-right font-bold ${row.color}`}>{row.load}</td>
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