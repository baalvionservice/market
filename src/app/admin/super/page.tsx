"use client"

import { useState, useEffect } from "react"
import { AdminNavbar } from "@/components/admin/admin-navbar"
import { AdminSidebar } from "@/components/admin/admin-sidebar"
import { ListingCard, Badge } from "@/components/ui/ListingCard"
import { AppButton } from "@/components/ui/AppButton"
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
  Cell
} from "recharts"
import { motion, AnimatePresence } from "framer-motion"
import { cn } from "@/lib/utils";

// Mock data configuration moved to component level or effect to ensure stable randoms
const REVENUE_PIE = [
  { name: 'Education', value: 45, color: '#39FF14' },
  { name: 'Marketplace', value: 35, color: '#3B82F6' },
  { name: 'VIP Orders', value: 12, color: '#F59E0B' },
  { name: 'Forums', value: 8, color: '#EF4444' },
];

const REGION_STATS = [
  { region: 'North America', val: 89430, color: '#39FF14' },
  { region: 'Europe', val: 67210, color: '#3B82F6' },
  { region: 'East Asia', val: 54320, color: '#00BCD4' },
  { region: 'South Asia', val: 38760, color: '#F7931A' },
  { region: 'MENA', val: 21340, color: '#F59E0B' },
  { region: 'Latin America', val: 8430, color: '#EF4444' },
  { region: 'Africa', val: 5230, color: '#A855F7' },
];

export default function SuperAdminDashboard() {
  const [mounted, setMounted] = useState(false);
  const [revenueData, setRevenueData] = useState<any[]>([]);

  useEffect(() => {
    setMounted(true);
    // Generate stable mock data on client mount
    setRevenueData(Array.from({ length: 30 }).map((_, i) => ({
      name: `Day ${i + 1}`,
      education: 3000 + Math.random() * 2000,
      marketplace: 2000 + Math.random() * 2000,
      vip: 500 + Math.random() * 1000,
    })));
  }, []);

  if (!mounted) return null;

  return (
    <div className="min-h-screen bg-brand-base text-text-primary selection:bg-brand-green/20">
      <AdminSidebar />

      <div className="relative z-10 pl-72">
        <AdminNavbar />
        <main className="pt-24 min-h-screen p-10 pb-32 space-y-12 max-w-[1600px] mx-auto">
          {/* Header */}
          <header className="flex flex-col md:flex-row md:items-end justify-between gap-8">
            <div>
              <h1 className="text-4xl font-bold tracking-tight mb-2 font-display uppercase">Command Center</h1>
              <p className="text-text-muted font-medium">Real-time oversight of the Market Underworld global infrastructure.</p>
            </div>
            <div className="flex items-center gap-4">
              <AppButton variant="secondary" className="h-12 px-6">
                <Zap className="w-4 h-4 mr-2" /> Run Diagnostics
              </AppButton>
              <AppButton className="h-12 px-8">
                <Bell className="w-4 h-4 mr-2" /> Global Announcement
              </AppButton>
            </div>
          </header>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {[
              { label: 'Total Platform Users', val: '3,773', sub: '343 Teachers • 3,430 Students', icon: Users, color: 'text-brand-green', bg: 'bg-brand-green/10' },
              { label: 'Active Sessions', val: '247', sub: '89 classes • 158 browsing', icon: Activity, color: 'text-brand-green', bg: 'bg-brand-green/10', pulse: true },
              { label: 'Total Revenue', val: '$284,720', sub: '84.7 ETH + 12,430 USDT', icon: CreditCard, color: 'text-semantic-crypto', bg: 'bg-semantic-crypto/10' },
              { label: 'Marketplace Orders', val: '8,432', sub: '1,247 this month', icon: ShoppingBag, color: 'text-semantic-info', bg: 'bg-semantic-info/10' },
              { label: 'Forum Activity', val: '47,832', sub: '342 new today', icon: MessageSquare, color: 'text-semantic-info', bg: 'bg-semantic-info/10' },
              { label: 'Platform Health', val: '99.8%', sub: '0 incidents this month', icon: ShieldCheck, color: 'text-brand-green', bg: 'bg-brand-green/10' },
            ].map((stat, i) => (
              <ListingCard key={i} className="p-8 group hover:border-brand-green transition-all">
                <div className="flex items-center justify-between mb-8">
                  <div className={cn("p-4 rounded-md", stat.bg, stat.color)}>
                    <stat.icon className={cn("w-6 h-6", stat.pulse && "animate-pulse")} />
                  </div>
                  <div className="flex items-center gap-2 bg-brand-green/10 text-brand-green text-[10px] font-bold px-3 py-1 rounded-sm font-mono">
                    <ArrowUpRight className="w-3.5 h-3.5" /> +12.4%
                  </div>
                </div>
                <div>
                  <div className="text-[10px] font-bold text-text-muted uppercase tracking-[0.2em] mb-1">{stat.label}</div>
                  <div className="text-4xl font-bold text-text-primary mb-2 font-mono">{stat.val}</div>
                  <div className="text-[11px] text-text-muted font-medium">{stat.sub}</div>
                </div>
              </ListingCard>
            ))}
          </div>

          {/* Charts Section */}
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
            <ListingCard className="xl:col-span-2 p-10 border-brand-border bg-brand-surface relative overflow-hidden">
              <div className="flex justify-between items-center mb-12">
                <div>
                  <h3 className="text-2xl font-bold mb-1 uppercase font-display">Revenue Stream Analysis</h3>
                  <p className="text-sm text-text-muted">Cross-departmental earnings over the last 30 days.</p>
                </div>
                <div className="flex gap-2">
                  {['7D', '30D', '90D', '1Y'].map(t => (
                    <button key={t} className={cn("px-4 py-2 rounded-md text-[10px] font-bold transition-all uppercase tracking-widest font-mono", t === '30D' ? 'bg-brand-green text-black' : 'bg-brand-elevated text-text-muted hover:text-text-primary')}>{t}</button>
                  ))}
                </div>
              </div>
              <div className="h-[400px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={revenueData}>
                    <defs>
                      <linearGradient id="colorEdu" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#39FF14" stopOpacity={0.15}/><stop offset="95%" stopColor="#39FF14" stopOpacity={0}/></linearGradient>
                      <linearGradient id="colorMkt" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#3B82F6" stopOpacity={0.15}/><stop offset="95%" stopColor="#3B82F6" stopOpacity={0}/></linearGradient>
                      <linearGradient id="colorVIP" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#F59E0B" stopOpacity={0.15}/><stop offset="95%" stopColor="#F59E0B" stopOpacity={0}/></linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#ffffff05" vertical={false} />
                    <XAxis dataKey="name" hide />
                    <YAxis stroke="#6b7280" fontSize={10} axisLine={false} tickLine={false} tickFormatter={v => `$${v}`} />
                    <Tooltip contentStyle={{ backgroundColor: '#111318', border: '1px solid #252A33', borderRadius: '8px', fontFamily: 'JetBrains Mono' }} />
                    <Area type="monotone" dataKey="education" stroke="#39FF14" strokeWidth={2} fill="url(#colorEdu)" />
                    <Area type="monotone" dataKey="marketplace" stroke="#3B82F6" strokeWidth={2} fill="url(#colorMkt)" />
                    <Area type="monotone" dataKey="vip" stroke="#F59E0B" strokeWidth={2} fill="url(#colorVIP)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </ListingCard>

            <ListingCard className="p-10 border-brand-border bg-brand-surface">
              <h3 className="text-2xl font-bold mb-12 uppercase font-display">Revenue Allocation</h3>
              <div className="h-[300px] w-full relative mb-12">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={REVENUE_PIE} cx="50%" cy="50%" innerRadius={80} outerRadius={120} paddingAngle={8} dataKey="value" stroke="none">
                      {REVENUE_PIE.map((entry, index) => <Cell key={`cell-${index}`} fill={entry.color} />)}
                    </Pie>
                    <Tooltip contentStyle={{ backgroundColor: '#111318', border: '1px solid #252A33', borderRadius: '8px', fontFamily: 'JetBrains Mono' }} />
                  </PieChart>
                </ResponsiveContainer>
                <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                  <div className="text-[10px] font-bold text-text-muted uppercase tracking-widest mb-1">Monthly</div>
                  <div className="text-2xl font-bold text-text-primary font-mono">$284,720</div>
                </div>
              </div>
              <div className="space-y-4">
                {REVENUE_PIE.map(source => (
                  <div key={source.name} className="flex items-center justify-between text-xs font-bold">
                    <div className="flex items-center gap-3">
                      <div className="w-2 h-2 rounded-full" style={{ backgroundColor: source.color }} />
                      <span className="text-text-muted uppercase">{source.name}</span>
                    </div>
                    <div className="text-right">
                      <div className="text-text-primary font-mono">{source.value}%</div>
                    </div>
                  </div>
                ))}
              </div>
            </ListingCard>
          </div>

          {/* Regional Table */}
          <section className="space-y-8">
            <h3 className="text-2xl font-bold flex items-center gap-3 font-display uppercase">
              <Globe className="w-6 h-6 text-brand-green" /> Regional Performance Matrix
            </h3>
            <ListingCard className="p-0 border-brand-border bg-brand-surface overflow-hidden">
              <table className="w-full text-left">
                <thead className="bg-brand-base border-b border-brand-border">
                  <tr>
                    <th className="p-6 text-[10px] font-bold text-text-muted uppercase tracking-widest">Region</th>
                    <th className="p-6 text-[10px] font-bold text-text-muted uppercase tracking-widest text-center">Nodes</th>
                    <th className="p-6 text-[10px] font-bold text-text-muted uppercase tracking-widest text-center">Users</th>
                    <th className="p-6 text-[10px] font-bold text-text-muted uppercase tracking-widest text-right">Revenue</th>
                    <th className="p-6 text-[10px] font-bold text-text-muted uppercase tracking-widest text-center">Status</th>
                    <th className="p-6 text-[10px] font-bold text-text-muted uppercase tracking-widest text-right">Command</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-brand-border">
                  {REGION_STATS.map((row) => (
                    <tr key={row.region} className="hover:bg-brand-elevated transition-colors">
                      <td className="p-6">
                        <div className="flex items-center gap-4">
                          <div className="w-1 h-10 rounded-full" style={{ backgroundColor: row.color }} />
                          <div className="font-bold text-lg">{row.region}</div>
                        </div>
                      </td>
                      <td className="p-6 text-center font-mono text-text-muted">42</td>
                      <td className="p-6 text-center font-bold font-mono">1,240</td>
                      <td className="p-6 text-right font-bold text-text-primary font-mono">${row.val.toLocaleString()}</td>
                      <td className="p-6">
                        <div className="flex justify-center">
                          <Badge variant="success" className="px-4">Operational</Badge>
                        </div>
                      </td>
                      <td className="p-6 text-right">
                        <AppButton variant="secondary" size="sm" className="h-10 px-4">
                          Access Node <ChevronRight className="w-3.5 h-3.5 ml-2" />
                        </AppButton>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </ListingCard>
          </section>
        </main>
      </div>
    </div>
  );
}
