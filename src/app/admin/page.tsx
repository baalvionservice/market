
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
  LineChart,
  Line
} from "recharts"
import { 
  Shield, 
  TrendingUp, 
  Users, 
  ShoppingBag, 
  Globe, 
  ArrowUpRight, 
  ArrowDownRight,
  MoreVertical,
  Zap,
  Activity
} from "lucide-react"

const REVENUE_DATA = [
  { name: 'Jan', value: 400 },
  { name: 'Feb', value: 300 },
  { name: 'Mar', value: 600 },
  { name: 'Apr', value: 800 },
  { name: 'May', value: 500 },
  { name: 'Jun', value: 900 },
  { name: 'Jul', value: 1100 },
];

const TRAFFIC_DATA = [
  { name: 'Mon', students: 2400, sales: 1200 },
  { name: 'Tue', students: 1398, sales: 900 },
  { name: 'Wed', students: 9800, sales: 4300 },
  { name: 'Thu', students: 3908, sales: 2100 },
  { name: 'Fri', students: 4800, sales: 2500 },
  { name: 'Sat', students: 3800, sales: 2100 },
  { name: 'Sun', students: 4300, sales: 2500 },
];

export default function AdminDashboard() {
  return (
    <div className="min-h-screen bg-[#0A0A0F]">
      <CryptoTicker />
      <Navbar />
      
      <main className="container mx-auto pt-40 pb-20 px-6">
        <header className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <NexusBadge variant="live" className="mb-4 bg-success/20 text-success border-success/20">SYSTEM OPERATIONAL</NexusBadge>
            <h1 className="text-5xl font-headline font-bold">Command <span className="gradient-text">Center</span></h1>
            <p className="text-muted-foreground mt-2">Global oversight of the Market Under World infrastructure.</p>
          </div>
          <div className="flex gap-4">
            <NexusButton variant="secondary" size="sm">Download Reports</NexusButton>
            <NexusButton variant="vip" size="sm">VIP Insights</NexusButton>
          </div>
        </header>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {[
            { label: 'Total Volume', value: '$12.4M', change: '+14.2%', icon: TrendingUp, color: 'text-primary' },
            { label: 'New Students', value: '1,429', change: '+5.7%', icon: Users, color: 'text-secondary' },
            { label: 'Orders Processed', value: '42,891', change: '+12.1%', icon: ShoppingBag, color: 'text-tertiary' },
            { label: 'Active Regions', value: '7/7', change: 'Stable', icon: Globe, color: 'text-success' },
          ].map((stat, i) => (
            <NexusCard key={i} variant="stats" className="relative overflow-hidden group">
              <div className={`p-3 rounded-xl bg-white/5 ${stat.color}`}>
                <stat.icon className="w-6 h-6" />
              </div>
              <div>
                <div className="text-xs text-muted-foreground font-mono uppercase tracking-wider">{stat.label}</div>
                <div className="text-2xl font-bold font-headline">{stat.value}</div>
              </div>
              <div className="ml-auto flex flex-col items-end">
                <span className={`text-xs font-bold flex items-center gap-1 ${stat.change.startsWith('+') ? 'text-success' : stat.change === 'Stable' ? 'text-blue-400' : 'text-destructive'}`}>
                  {stat.change.startsWith('+') && <ArrowUpRight className="w-3 h-3" />}
                  {stat.change}
                </span>
              </div>
            </NexusCard>
          ))}
        </div>

        {/* Main Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
          <NexusCard variant="base" className="lg:col-span-8">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h3 className="text-xl font-headline font-bold">Revenue Dynamics</h3>
                <p className="text-xs text-muted-foreground">Monthly crypto-settled volume across regions</p>
              </div>
              <Activity className="w-5 h-5 text-primary opacity-50" />
            </div>
            <div className="h-[350px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={REVENUE_DATA}>
                  <defs>
                    <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#6C63FF" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#6C63FF" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" vertical={false} />
                  <XAxis 
                    dataKey="name" 
                    stroke="#ffffff40" 
                    fontSize={12} 
                    tickLine={false} 
                    axisLine={false} 
                  />
                  <YAxis 
                    stroke="#ffffff40" 
                    fontSize={12} 
                    tickLine={false} 
                    axisLine={false}
                    tickFormatter={(value) => `$${value}`}
                  />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#1A1A24', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px' }}
                    itemStyle={{ color: '#fff' }}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="value" 
                    stroke="#6C63FF" 
                    strokeWidth={3}
                    fillOpacity={1} 
                    fill="url(#colorValue)" 
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </NexusCard>

          <NexusCard variant="base" className="lg:col-span-4">
            <h3 className="text-xl font-headline font-bold mb-6">Regional Distribution</h3>
            <div className="space-y-6">
              {[
                { name: 'North America', percentage: 42, color: 'bg-primary' },
                { name: 'Europe', percentage: 28, color: 'bg-secondary' },
                { name: 'Asia', percentage: 18, color: 'bg-emerald-500' },
                { name: 'Other', percentage: 12, color: 'bg-white/20' },
              ].map((region, i) => (
                <div key={i}>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-muted-foreground font-medium">{region.name}</span>
                    <span className="font-mono">{region.percentage}%</span>
                  </div>
                  <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                    <div 
                      className={`h-full ${region.color} transition-all duration-1000`} 
                      style={{ width: `${region.percentage}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-12 p-6 bg-primary/5 border border-primary/20 rounded-2xl">
              <div className="flex items-center gap-3 mb-4">
                <Zap className="w-5 h-5 text-primary" />
                <span className="text-sm font-bold uppercase tracking-widest">Nexus AI Hint</span>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Region 'Asia' is showing 12% higher-than-average engagement in Biotech Ethics. Consider featuring Master Vitalik 3 in SA promotion.
              </p>
            </div>
          </NexusCard>
        </div>

        {/* Recent Events Table */}
        <NexusCard variant="base">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-xl font-headline font-bold">Real-time Operations</h3>
            <NexusButton variant="ghost" size="sm">View All Logs</NexusButton>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-white/5">
                  <th className="pb-4 text-xs font-bold uppercase tracking-widest text-muted-foreground">Entity</th>
                  <th className="pb-4 text-xs font-bold uppercase tracking-widest text-muted-foreground">Type</th>
                  <th className="pb-4 text-xs font-bold uppercase tracking-widest text-muted-foreground">Status</th>
                  <th className="pb-4 text-xs font-bold uppercase tracking-widest text-muted-foreground text-right">Settlement</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {[
                  { name: 'Elite Cyber Hoodie', type: 'Marketplace', status: 'Success', amount: '0.045 BTC' },
                  { name: 'Blockchain Eng Masterclass', type: 'Education', status: 'Processing', amount: '0.82 ETH' },
                  { name: 'Global Commodities Trade', type: 'Marketplace', status: 'Success', amount: '1.24 BTC' },
                  { name: 'Quantum Ethics Course', type: 'Education', status: 'Success', amount: '120.5 USDT' },
                  { name: 'Nexus VIP Subscription', type: 'Service', status: 'Flagged', amount: '0.005 BTC' },
                ].map((row, i) => (
                  <tr key={i} className="group hover:bg-white/5 transition-colors">
                    <td className="py-4 font-medium">{row.name}</td>
                    <td className="py-4">
                      <NexusBadge className="bg-white/5 text-muted-foreground">{row.type}</NexusBadge>
                    </td>
                    <td className="py-4">
                      <div className="flex items-center gap-2">
                        <span className={`w-1.5 h-1.5 rounded-full ${
                          row.status === 'Success' ? 'bg-success' : 
                          row.status === 'Processing' ? 'bg-secondary animate-pulse' : 
                          'bg-destructive'
                        }`} />
                        <span className="text-sm">{row.status}</span>
                      </div>
                    </td>
                    <td className="py-4 text-right font-mono text-sm text-secondary font-bold">{row.amount}</td>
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
