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
  Crosshair,
  Server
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
  { name: 'NA-CORE', value: 45, color: '#22c55e' },
  { name: 'EU-SEC', value: 30, color: '#22d3ee' },
  { name: 'ASIA-HUB', value: 15, color: '#f97316' },
  { name: 'EXT-SAT', value: 10, color: '#e11d48' },
];

export default function AdminDashboard() {
  return (
    <div className="min-h-screen bg-background font-code selection:bg-primary/30">
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(34,197,94,0.05),transparent)] pointer-events-none" />
      <CryptoTicker />
      <Navbar />
      
      <main className="container mx-auto pt-44 pb-20 px-6 relative z-10">
        <header className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/5 pb-8">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <NexusBadge variant="critical">Threat_Level: High</NexusBadge>
              <NexusBadge variant="live">System_Encrypted</NexusBadge>
              <span className="text-[10px] text-muted-foreground uppercase tracking-[0.4em]">Node_Protocol v9.4.2</span>
            </div>
            <h1 className="text-5xl font-headline font-bold italic tracking-tighter">
              Command_<span className="gradient-text">Terminal</span>
            </h1>
            <p className="text-muted-foreground mt-3 max-w-xl text-[11px] leading-relaxed uppercase tracking-wider">
              Centralized orchestration for global market nodes. monitoring encrypted traffic, regional settlement clusters, and security integrity.
            </p>
          </div>
          <div className="flex gap-3">
            <NexusButton variant="ghost" size="sm" className="border border-white/10">Flush_Cache</NexusButton>
            <NexusButton variant="primary" size="sm">Emergency_Lock</NexusButton>
          </div>
        </header>

        {/* SOC KPIs */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {[
            { label: 'Ingest Rate', value: '1.24 TB/s', status: 'Optimal', icon: Cpu, color: 'text-primary' },
            { label: 'Active Sessions', value: '42,891', status: 'Escalating', icon: Zap, color: 'text-secondary' },
            { label: 'Settlement Vol', value: '942.8 BTC', status: 'Stable', icon: Database, color: 'text-primary' },
            { label: 'Node Health', value: '99.98%', status: 'Nominal', icon: Shield, color: 'text-secondary' },
          ].map((stat, i) => (
            <NexusCard key={i} variant="stats" className="border-white/5 bg-black/40">
              <div className={`p-2 border border-current bg-current/5 ${stat.color}`}>
                <stat.icon className="w-4 h-4" />
              </div>
              <div className="flex-1">
                <div className="text-[9px] text-muted-foreground uppercase tracking-widest">{stat.label}</div>
                <div className="text-xl font-bold font-code mt-0.5 tracking-tighter">{stat.value}</div>
              </div>
              <div className="flex flex-col items-end">
                <span className={`text-[8px] font-bold uppercase tracking-tighter ${stat.status === 'Optimal' ? 'text-primary' : stat.status === 'Escalating' ? 'text-secondary' : 'text-muted-foreground'}`}>
                  {stat.status}
                </span>
              </div>
            </NexusCard>
          ))}
        </div>

        {/* Data Matrix Layer */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-8">
          <NexusCard variant="glow" className="lg:col-span-8 p-0 overflow-hidden">
            <div className="bg-white/5 px-4 py-2 border-b border-white/5 flex items-center justify-between">
              <span className="text-[9px] text-primary uppercase font-bold tracking-[0.2em] flex items-center gap-2">
                <Activity className="w-3 h-3" /> Core_Network_Load.bin
              </span>
              <div className="flex gap-1.5">
                <div className="w-1.5 h-1.5 bg-primary/40" />
                <div className="w-1.5 h-1.5 bg-secondary/40" />
                <div className="w-1.5 h-1.5 bg-tertiary/40" />
              </div>
            </div>
            <div className="p-8">
              <div className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={NETWORK_LOAD}>
                    <defs>
                      <linearGradient id="colorLoad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#22c55e" stopOpacity={0.2}/>
                        <stop offset="95%" stopColor="#22c55e" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#ffffff05" vertical={false} />
                    <XAxis dataKey="name" stroke="#ffffff20" fontSize={9} tickLine={false} axisLine={false} />
                    <YAxis stroke="#ffffff20" fontSize={9} tickLine={false} axisLine={false} />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#020617', border: '1px solid rgba(34,197,94,0.2)', borderRadius: '0px', fontClassName: 'font-code' }}
                      itemStyle={{ color: '#22c55e', fontSize: '9px', textTransform: 'uppercase' }}
                    />
                    <Area type="monotone" dataKey="load" stroke="#22c55e" strokeWidth={1} fillOpacity={1} fill="url(#colorLoad)" />
                    <Area type="monotone" dataKey="threads" stroke="#22d3ee" strokeWidth={1} fill="transparent" strokeDasharray="4 4" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
              <div className="mt-6 grid grid-cols-3 gap-8 pt-6 border-t border-white/5">
                <div>
                  <div className="text-[8px] text-muted-foreground uppercase font-bold tracking-widest mb-1">Peak_Throughput</div>
                  <div className="text-sm font-bold text-primary tracking-tighter">9.2 GB/S</div>
                </div>
                <div>
                  <div className="text-[8px] text-muted-foreground uppercase font-bold tracking-widest mb-1">Dropped_Packets</div>
                  <div className="text-sm font-bold text-tertiary tracking-tighter">0.002%</div>
                </div>
                <div>
                  <div className="text-[8px] text-muted-foreground uppercase font-bold tracking-widest mb-1">Encryption_Entropy</div>
                  <div className="text-sm font-bold text-secondary tracking-tighter">99.4%</div>
                </div>
              </div>
            </div>
          </NexusCard>

          <NexusCard variant="base" className="lg:col-span-4 flex flex-col p-0 overflow-hidden border-secondary/10">
            <div className="bg-secondary/5 px-4 py-2 border-b border-white/5 text-[9px] uppercase font-bold text-secondary tracking-widest flex items-center gap-2">
              <Globe className="w-3 h-3" /> Regional_Clusters
            </div>
            <div className="p-6 flex-1 flex flex-col">
              <div className="h-[180px] w-full relative">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={REGIONAL_NODES} innerRadius={50} outerRadius={70} paddingAngle={8} dataKey="value" stroke="none">
                      {REGIONAL_NODES.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>
                <div className="absolute inset-0 flex items-center justify-center flex-col pointer-events-none">
                  <span className="text-[10px] text-muted-foreground uppercase font-bold">Total_Nodes</span>
                  <span className="text-2xl font-bold font-code">343</span>
                </div>
              </div>
              
              <div className="space-y-2 mt-4">
                {REGIONAL_NODES.map((node, i) => (
                  <div key={i} className="flex items-center justify-between p-2.5 bg-white/5 border border-white/5 hover:border-secondary/20 transition-all">
                    <div className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: node.color }} />
                      <span className="text-[9px] uppercase font-bold tracking-tighter text-white/70">{node.name}</span>
                    </div>
                    <span className="text-[9px] font-bold text-white font-mono">{node.value}%</span>
                  </div>
                ))}
              </div>
              
              <div className="mt-auto pt-8">
                <div className="p-3 border border-warning/20 bg-warning/5 relative">
                  <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-warning/40" />
                  <div className="flex items-center gap-2 mb-2 text-warning">
                    <AlertTriangle className="w-3 h-3" />
                    <span className="text-[9px] font-bold uppercase tracking-widest">System Advisory</span>
                  </div>
                  <p className="text-[10px] text-muted-foreground leading-snug uppercase tracking-tight">
                    High-latency detected in Asia-Hub segment. rerouting traffic via na-core cluster...
                  </p>
                </div>
              </div>
            </div>
          </NexusCard>
        </div>

        {/* Dense Event Logs */}
        <NexusCard variant="terminal" className="border-white/5">
          <div className="flex items-center justify-between mb-6 border-b border-white/5 pb-3">
            <div className="flex items-center gap-4">
              <h3 className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/50">Activity_Stream_Monitor</h3>
              <div className="flex items-center gap-2 text-primary">
                <span className="w-1.5 h-1.5 bg-primary animate-pulse rounded-full" />
                <span className="text-[8px] uppercase font-bold tracking-widest">Listening...</span>
              </div>
            </div>
            <div className="flex gap-4">
              <span className="text-[8px] text-muted-foreground uppercase tracking-widest">Filter: Critical_Events</span>
              <span className="text-[8px] text-muted-foreground uppercase tracking-widest">Sort: Latest</span>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-[10px]">
              <thead>
                <tr className="text-muted-foreground border-b border-white/5 uppercase font-bold tracking-widest bg-white/5">
                  <th className="p-3">Timestamp</th>
                  <th className="p-3">Entity_ID</th>
                  <th className="p-3">Protocol_Action</th>
                  <th className="p-3">Integrity_Status</th>
                  <th className="p-3 text-right">Payload_Load</th>
                </tr>
              </thead>
              <tbody className="font-code">
                {[
                  { time: '14:42:01', id: 'NODE_X92', op: 'SETTLE_ORDER', status: 'CONFIRMED', load: '0.450 BTC', color: 'text-primary' },
                  { time: '14:41:58', id: 'USER_ELITE_0', op: 'AUTH_ENCRYPT', status: 'VALIDATED', load: 'AES-256', color: 'text-secondary' },
                  { time: '14:41:52', id: 'HUB_SA_12', op: 'NODE_HANDSHAKE', status: 'SYNCING', load: '12.4 MB/S', color: 'text-warning' },
                  { time: '14:41:45', id: 'BOT_SCANNER', op: 'THREAT_DEFLECT', status: 'BLOCKED', load: 'DENIAL_ATTACK', color: 'text-tertiary' },
                  { time: '14:41:30', id: 'NODE_X93', op: 'SETTLE_ORDER', status: 'CONFIRMED', load: '1.200 ETH', color: 'text-primary' },
                ].map((row, i) => (
                  <tr key={i} className="hover:bg-white/5 border-b border-white/5 transition-colors group cursor-crosshair">
                    <td className="p-3 text-white/40">{row.time}</td>
                    <td className="p-3 font-bold group-hover:text-primary transition-colors">{row.id}</td>
                    <td className="p-3 text-white/70 tracking-widest uppercase">{row.op}</td>
                    <td className="p-3">
                      <span className={`px-2 py-0.5 border text-[8px] font-bold tracking-widest ${
                        row.status === 'CONFIRMED' || row.status === 'VALIDATED' ? 'border-primary/50 text-primary' : 
                        row.status === 'SYNCING' ? 'border-warning/50 text-warning animate-pulse' : 
                        'border-tertiary/50 text-tertiary'
                      }`}>
                        {row.status}
                      </span>
                    </td>
                    <td className={`p-3 text-right font-bold ${row.color}`}>{row.load}</td>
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