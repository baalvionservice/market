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
  Lock
} from "lucide-react"

const REVENUE_DATA = [
  { name: 'Jan', value: 4200 },
  { name: 'Feb', value: 3800 },
  { name: 'Mar', value: 5600 },
  { name: 'Apr', value: 8900 },
  { name: 'May', value: 7200 },
  { name: 'Jun', value: 9400 },
  { name: 'Jul', value: 12100 },
];

const NODE_DATA = [
  { name: 'NA-East', value: 400, color: '#6C63FF' },
  { name: 'EU-West', value: 300, color: '#00D4FF' },
  { name: 'AS-South', value: 200, color: '#00E676' },
  { name: 'AF-Central', value: 100, color: '#FF6584' },
];

export default function AdminDashboard() {
  return (
    <div className="min-h-screen bg-[#0A0A0F] grid-bg">
      <CryptoTicker />
      <Navbar />
      
      <main className="container mx-auto pt-40 pb-20 px-6">
        <header className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <NexusBadge variant="live" className="bg-success/20 text-success border-success/20">SYSTEM OPERATIONAL</NexusBadge>
              <NexusBadge className="bg-white/5 border border-white/10 font-mono text-[10px]">LATENCY: 14ms</NexusBadge>
            </div>
            <h1 className="text-5xl font-headline font-bold">Command <span className="gradient-text">Center</span></h1>
            <p className="text-muted-foreground mt-2 max-w-xl">Global oversight of the Market Under World infrastructure. Real-time settlement monitoring and node health.</p>
          </div>
          <div className="flex gap-4">
            <NexusButton variant="secondary" size="sm">System Logs</NexusButton>
            <NexusButton variant="vip" size="sm">VIP Analytics</NexusButton>
          </div>
        </header>

        {/* Real-time Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {[
            { label: 'Network Hashrate', value: '42.8 EH/s', change: '+2.4%', icon: Cpu, color: 'text-primary' },
            { label: 'Active Nodes', value: '14,291', change: '+5.7%', icon: Network, color: 'text-secondary' },
            { label: 'Total Value Locked', value: '$842.1M', change: '+12.1%', icon: Lock, color: 'text-tertiary' },
            { label: 'Global Uptime', value: '99.99%', change: 'Stable', icon: Activity, color: 'text-success' },
          ].map((stat, i) => (
            <NexusCard key={i} variant="stats" className="relative overflow-hidden group border-white/5 bg-white/[0.02]">
              <div className={`p-3 rounded-xl bg-white/5 ${stat.color}`}>
                <stat.icon className="w-6 h-6" />
              </div>
              <div className="flex-1">
                <div className="text-[10px] text-muted-foreground font-mono uppercase tracking-widest">{stat.label}</div>
                <div className="text-2xl font-bold font-headline mt-1">{stat.value}</div>
              </div>
              <div className="flex flex-col items-end">
                <span className={`text-[10px] font-bold flex items-center gap-1 ${stat.change.startsWith('+') ? 'text-success' : stat.change === 'Stable' ? 'text-blue-400' : 'text-destructive'}`}>
                  {stat.change.startsWith('+') && <ArrowUpRight className="w-3 h-3" />}
                  {stat.change}
                </span>
              </div>
            </NexusCard>
          ))}
        </div>

        {/* Main Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
          <NexusCard variant="base" className="lg:col-span-8 border-white/5 bg-white/[0.02] backdrop-blur-md">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h3 className="text-xl font-headline font-bold">Volume Dynamics</h3>
                <p className="text-xs text-muted-foreground">Global crypto-settled trade volume (USD equivalent)</p>
              </div>
              <div className="flex gap-2">
                <button className="px-3 py-1 rounded-md bg-white/5 text-[10px] font-bold border border-white/10 hover:bg-primary transition-colors">1H</button>
                <button className="px-3 py-1 rounded-md bg-primary text-[10px] font-bold border border-primary/20">24H</button>
                <button className="px-3 py-1 rounded-md bg-white/5 text-[10px] font-bold border border-white/10 hover:bg-primary transition-colors">7D</button>
              </div>
            </div>
            <div className="h-[400px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={REVENUE_DATA}>
                  <defs>
                    <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#6C63FF" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#6C63FF" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#ffffff05" vertical={false} />
                  <XAxis 
                    dataKey="name" 
                    stroke="#ffffff20" 
                    fontSize={11} 
                    tickLine={false} 
                    axisLine={false} 
                    dy={10}
                  />
                  <YAxis 
                    stroke="#ffffff20" 
                    fontSize={11} 
                    tickLine={false} 
                    axisLine={false}
                    tickFormatter={(value) => `$${value/1000}k`}
                  />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#0A0A0F', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '12px', backdropFilter: 'blur(10px)' }}
                    itemStyle={{ color: '#fff', fontSize: '12px' }}
                    labelStyle={{ color: '#6C63FF', fontWeight: 'bold', marginBottom: '4px' }}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="value" 
                    stroke="#6C63FF" 
                    strokeWidth={2}
                    fillOpacity={1} 
                    fill="url(#colorValue)" 
                    animationDuration={2000}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </NexusCard>

          <NexusCard variant="base" className="lg:col-span-4 border-white/5 bg-white/[0.02] flex flex-col">
            <h3 className="text-xl font-headline font-bold mb-8">Node Distribution</h3>
            <div className="flex-1 flex flex-col justify-center">
              <div className="h-[250px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={NODE_DATA}
                      innerRadius={60}
                      outerRadius={100}
                      paddingAngle={8}
                      dataKey="value"
                    >
                      {NODE_DATA.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} stroke="none" />
                      ))}
                    </Pie>
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#0A0A0F', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '12px' }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="grid grid-cols-2 gap-4 mt-8">
                {NODE_DATA.map((node, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full" style={{ backgroundColor: node.color }} />
                    <span className="text-[10px] font-mono text-muted-foreground uppercase">{node.name}</span>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="mt-auto pt-8">
              <div className="p-4 bg-primary/5 border border-primary/20 rounded-xl">
                <div className="flex items-center gap-2 mb-2">
                  <Zap className="w-4 h-4 text-primary" />
                  <span className="text-[10px] font-bold uppercase tracking-widest">Nexus Intelligence</span>
                </div>
                <p className="text-[11px] text-muted-foreground leading-relaxed">
                  Traffic spike detected in EU-West. Load balancing initiated. Estimated resolution in 140ms.
                </p>
              </div>
            </div>
          </NexusCard>
        </div>

        {/* Activity Table */}
        <NexusCard variant="base" className="border-white/5 bg-white/[0.02]">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-xl font-headline font-bold">Real-time Settlement Hub</h3>
            <div className="flex items-center gap-4">
              <span className="text-[10px] font-mono text-success flex items-center gap-1.5">
                <div className="w-1 h-1 rounded-full bg-success animate-ping" />
                LISTENING TO NETWORK...
              </span>
              <NexusButton variant="ghost" size="sm" className="text-[10px]">Filter Logs</NexusButton>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-white/5">
                  <th className="pb-4 text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Entity ID</th>
                  <th className="pb-4 text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Operation</th>
                  <th className="pb-4 text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Status</th>
                  <th className="pb-4 text-[10px] font-bold uppercase tracking-widest text-muted-foreground text-right">Value</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {[
                  { id: 'TX-9421-Elite', op: 'Marketplace Buy', status: 'Confirmed', amount: '0.045 BTC', color: 'text-primary' },
                  { id: 'ED-2102-Quantum', op: 'Course Enrollment', status: 'Processing', amount: '0.82 ETH', color: 'text-secondary' },
                  { id: 'TX-9422-Commod', op: 'Bulk Gold Trade', status: 'Confirmed', amount: '1.24 BTC', color: 'text-primary' },
                  { id: 'ED-2103-Ethic', op: 'Scholarship Grant', status: 'Confirmed', amount: '120.5 USDT', color: 'text-tertiary' },
                  { id: 'TX-9423-Nexus', op: 'VIP Activation', status: 'Flagged', amount: '0.005 BTC', color: 'text-destructive' },
                ].map((row, i) => (
                  <tr key={i} className="group hover:bg-white/[0.03] transition-colors">
                    <td className="py-4 font-mono text-xs">{row.id}</td>
                    <td className="py-4 text-xs font-medium">{row.op}</td>
                    <td className="py-4">
                      <div className="flex items-center gap-2">
                        <span className={`w-1 h-1 rounded-full ${
                          row.status === 'Confirmed' ? 'bg-success' : 
                          row.status === 'Processing' ? 'bg-secondary animate-pulse' : 
                          'bg-destructive'
                        }`} />
                        <span className="text-[10px] uppercase font-bold">{row.status}</span>
                      </div>
                    </td>
                    <td className={`py-4 text-right font-mono text-xs font-bold ${row.color}`}>{row.amount}</td>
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
