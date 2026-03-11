"use client"

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ListingCard, Badge } from '@/components/ui/ListingCard';
import { AppButton } from '@/components/ui/AppButton';
import { 
  Activity, 
  Users, 
  Zap, 
  Globe, 
  ShoppingBag, 
  ArrowUpRight, 
  AlertCircle,
  Play,
  Clock,
  TrendingUp,
  Map as MapIcon,
  Search
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { LIVE_ACTIVITY_MOCK, REGIONS } from '@/data/mockData';

export const GlobalActivityIntelligence = () => {
  const [onlineUsers, setOnlineUsers] = useState(247);
  const [events, setEvents] = useState(LIVE_ACTIVITY_MOCK.events);
  const [transactions, setTransactions] = useState(LIVE_ACTIVITY_MOCK.transactions);

  // Simulate real-time data ticks
  useEffect(() => {
    const interval = setInterval(() => {
      setOnlineUsers(prev => prev + Math.floor(Math.random() * 5) - 2);
      
      if (Math.random() > 0.7) {
        const newEvent = {
          id: Date.now().toString(),
          type: ['purchase', 'session', 'seller', 'product'][Math.floor(Math.random() * 4)],
          text: `Real-time activity detected in ${REGIONS[Math.floor(Math.random() * REGIONS.length)].name}`,
          time: 'now'
        };
        setEvents(prev => [newEvent, ...prev.slice(0, 5)]);
      }
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="space-y-12">
      <header className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight uppercase font-display italic">
            Global Activity <span className="text-brand-green">Intelligence.</span>
          </h2>
          <p className="text-text-muted font-mono text-xs uppercase tracking-widest mt-1">
            Real-time Operational Load • All Systems Active
          </p>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 bg-brand-green/10 px-4 py-2 rounded border border-brand-green/20">
            <Activity className="w-4 h-4 text-brand-green animate-pulse" />
            <span className="text-xs font-mono font-bold text-brand-green uppercase">Sync: Operational</span>
          </div>
        </div>
      </header>

      {/* Real-time Summary Widgets */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Online Users', val: onlineUsers, icon: Users, color: 'text-brand-green' },
          { label: 'Market Traffic', val: '1.2k', sub: 'Browsing now', icon: ShoppingBag, color: 'text-semantic-info' },
          { label: 'Active Sessions', val: '12', sub: 'Live operators', icon: Zap, color: 'text-semantic-warning' },
          { label: 'System Load', val: '42%', sub: 'Global Node Avg', icon: Activity, color: 'text-white' },
        ].map((stat, i) => (
          <ListingCard key={i} variant="stats" className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="p-2.5 rounded bg-brand-void border border-brand-border">
                <stat.icon className={cn("w-5 h-5", stat.color)} />
              </div>
              <TrendingUp className="w-4 h-4 text-text-muted" />
            </div>
            <div className="text-[10px] font-bold text-text-muted uppercase tracking-widest mb-1">{stat.label}</div>
            <div className="text-2xl font-bold text-white font-mono">{stat.val}</div>
            {stat.sub && <div className="text-[9px] font-bold text-text-ghost uppercase mt-1">{stat.sub}</div>}
          </ListingCard>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Region Heatmap Visualization */}
        <ListingCard className="lg:col-span-8 p-0 overflow-hidden border-brand-border bg-brand-surface relative">
          <div className="p-8 border-b border-brand-border flex items-center justify-between bg-brand-void/50 backdrop-blur-md">
            <h3 className="text-sm font-bold uppercase tracking-widest text-text-muted flex items-center gap-2">
              <MapIcon className="w-4 h-4" /> Regional Load Matrix
            </h3>
            <div className="flex gap-4">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-brand-green" />
                <span className="text-[9px] font-bold text-text-muted uppercase">High</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-brand-green/40" />
                <span className="text-[9px] font-bold text-text-muted uppercase">Low</span>
              </div>
            </div>
          </div>
          
          <div className="h-[400px] relative bg-brand-void p-12">
            {/* Mock SVG Map Visualization */}
            <div className="absolute inset-0 opacity-10 pointer-events-none">
              <svg viewBox="0 0 800 400" className="w-full h-full fill-white">
                <path d="M150,150 Q200,100 250,150 T350,150" stroke="currentColor" fill="none" />
                {/* Simplified continents */}
                <rect x="100" y="80" width="120" height="150" rx="40" />
                <rect x="350" y="60" width="200" height="180" rx="60" />
                <rect x="250" y="220" width="100" height="120" rx="30" />
              </svg>
            </div>

            {/* Hotspots */}
            <div className="relative w-full h-full">
              {REGIONS.map((region, i) => (
                <motion.div
                  key={region.id}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: i * 0.1 }}
                  className="absolute"
                  style={{ 
                    top: `${20 + (i * 12)}%`, 
                    left: `${15 + (i * 10)}%` 
                  }}
                >
                  <div className="relative group cursor-pointer">
                    <div className="w-4 h-4 rounded-full bg-brand-green animate-ping absolute inset-0 opacity-20" />
                    <div className="w-4 h-4 rounded-full bg-brand-green border-4 border-brand-void relative z-10" />
                    
                    {/* Tooltip */}
                    <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-4 opacity-0 group-hover:opacity-100 transition-all pointer-events-none z-50">
                      <div className="bg-brand-surface border border-brand-border p-4 rounded shadow-2xl min-w-[180px]">
                        <div className="text-[10px] font-bold text-brand-green uppercase mb-2">{region.name}</div>
                        <div className="space-y-2">
                          <div className="flex justify-between text-[9px] font-bold">
                            <span className="text-text-muted">OPERATORS</span>
                            <span className="text-white">{region.teachers}</span>
                          </div>
                          <div className="flex justify-between text-[9px] font-bold">
                            <span className="text-text-muted">ACTIVE SESSIONS</span>
                            <span className="text-white">{region.sessions}</span>
                          </div>
                          <div className="flex justify-between text-[9px] font-bold">
                            <span className="text-text-muted">DAILY REVENUE</span>
                            <span className="text-brand-green font-mono">14.2 ETH</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </ListingCard>

        {/* Activity Feed */}
        <ListingCard className="lg:col-span-4 p-0 overflow-hidden border-brand-border bg-brand-surface flex flex-col">
          <div className="p-6 border-b border-brand-border bg-brand-void/50">
            <h3 className="text-sm font-bold uppercase tracking-widest text-text-muted flex items-center gap-2">
              <Zap className="w-4 h-4 text-brand-green" /> Activity Feed
            </h3>
          </div>
          <div className="flex-1 p-6 space-y-4 overflow-y-auto no-scrollbar max-h-[400px]">
            <AnimatePresence initial={false}>
              {events.map((event) => (
                <motion.div
                  key={event.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="p-4 rounded bg-brand-void border border-brand-border relative overflow-hidden group"
                >
                  <div className="flex justify-between items-start mb-1">
                    <Badge variant="info" className="text-[8px] font-mono">NODE_{event.id.slice(-4)}</Badge>
                    <span className="text-[9px] font-mono text-text-muted">{event.time}</span>
                  </div>
                  <p className="text-xs text-text-secondary leading-relaxed font-medium">{event.text}</p>
                  <div className="absolute left-0 top-0 bottom-0 w-1 bg-brand-green opacity-40" />
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </ListingCard>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Live Session Monitor */}
        <div className="lg:col-span-8 space-y-6">
          <h3 className="text-sm font-bold uppercase tracking-widest text-text-muted flex items-center gap-2">
            <Play className="w-4 h-4 text-semantic-error" /> Active Broadcast Monitor
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {LIVE_ACTIVITY_MOCK.activeSessions.map((session) => (
              <ListingCard key={session.id} className="p-6 border-brand-border hover:border-brand-green group">
                <div className="flex justify-between items-start mb-6">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded bg-brand-void border border-brand-border flex items-center justify-center text-brand-green font-bold">
                      {session.teacher.charAt(0)}
                    </div>
                    <div>
                      <div className="font-bold text-sm text-white">{session.teacher}</div>
                      <div className="text-[9px] text-text-muted font-bold uppercase">{session.region}</div>
                    </div>
                  </div>
                  <Badge variant="live">LIVE</Badge>
                </div>
                <div className="space-y-4">
                  <h4 className="font-bold text-xs line-clamp-1">{session.title}</h4>
                  <div className="flex items-center gap-6 py-4 border-y border-brand-border">
                    <div className="text-center">
                      <div className="text-[9px] font-bold text-text-muted uppercase">Viewers</div>
                      <div className="text-sm font-bold font-mono text-brand-green">{session.viewers}</div>
                    </div>
                    <div className="text-center">
                      <div className="text-[9px] font-bold text-text-muted uppercase">Duration</div>
                      <div className="text-sm font-bold font-mono text-white">{session.duration}</div>
                    </div>
                  </div>
                  <div className="flex items-center justify-between text-[10px] font-bold">
                    <span className="text-text-muted uppercase">Promoting:</span>
                    <span className="text-brand-green italic">{session.product}</span>
                  </div>
                  <AppButton variant="secondary" className="w-full h-9 font-mono text-[9px] uppercase">
                    Connect Intelligence Stream
                  </AppButton>
                </div>
              </ListingCard>
            ))}
          </div>
        </div>

        {/* Transaction Stream */}
        <div className="lg:col-span-4 space-y-6">
          <h3 className="text-sm font-bold uppercase tracking-widest text-text-muted flex items-center gap-2">
            <ShoppingBag className="w-4 h-4 text-brand-green" /> Marketplace Stream
          </h3>
          <ListingCard className="p-0 border-brand-border overflow-hidden bg-brand-surface h-[480px] flex flex-col">
            <div className="p-4 bg-brand-void border-b border-brand-border">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-text-ghost" />
                <input placeholder="Filter transactions..." className="w-full bg-brand-surface border-none h-8 pl-9 pr-4 text-[10px] font-bold text-white focus:ring-0" />
              </div>
            </div>
            <div className="flex-1 overflow-y-auto no-scrollbar p-4 space-y-3">
              {transactions.map((tx) => (
                <div key={tx.id} className="p-4 rounded border border-brand-border bg-brand-void/30 group hover:border-brand-green transition-all">
                  <div className="flex justify-between items-start mb-2">
                    <span className="text-[10px] font-bold text-white truncate max-w-[140px]">{tx.product}</span>
                    <span className="text-[9px] font-bold text-brand-green font-mono">{tx.price}</span>
                  </div>
                  <div className="flex justify-between items-end">
                    <div>
                      <div className="text-[8px] text-text-muted font-bold uppercase">{tx.region}</div>
                      <div className="text-[8px] text-brand-green font-mono mt-1">CODE: {tx.code}</div>
                    </div>
                    <span className="text-[8px] text-text-ghost font-bold uppercase">{tx.time}</span>
                  </div>
                </div>
              ))}
              <div className="text-center py-4">
                <AppButton variant="ghost" size="sm" className="font-mono text-[9px] uppercase text-text-muted">
                  View Full Audit Log
                </AppButton>
              </div>
            </div>
          </ListingCard>
        </div>
      </div>

      {/* Performance Matrix Leaderboards */}
      <section className="space-y-8">
        <h3 className="text-sm font-bold uppercase tracking-widest text-text-muted flex items-center gap-2">
          <TrendingUp className="w-4 h-4 text-brand-green" /> Performance Matrix
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { label: 'Top Operators', items: ['Priya Sharma', 'Yuki Tanaka', 'Emily Chen'], metric: '98% Match' },
            { label: 'Volume Nodes', items: ['South Asia', 'East Asia', 'North America'], metric: '+42% Growth' },
            { label: 'Hot Assets', items: ['Lithium Conc.', 'Textile Guide', 'Copper Cath.'], metric: 'High Demand' },
          ].map((board, i) => (
            <ListingCard key={i} className="p-6 border-brand-border bg-brand-surface">
              <h4 className="text-[10px] font-bold text-text-muted uppercase tracking-widest mb-6 pb-2 border-b border-brand-border">
                {board.label}
              </h4>
              <div className="space-y-4">
                {board.items.map((item, idx) => (
                  <div key={idx} className="flex items-center justify-between group">
                    <div className="flex items-center gap-3">
                      <span className="text-[10px] font-mono text-text-ghost">0{idx + 1}</span>
                      <span className="text-xs font-bold text-white group-hover:text-brand-green transition-colors">{item}</span>
                    </div>
                    <Badge variant="info" className="text-[8px] px-1.5">{board.metric}</Badge>
                  </div>
                ))}
              </div>
            </ListingCard>
          ))}
        </div>
      </section>

      {/* System Critical Alerts */}
      <ListingCard className="p-8 bg-semantic-error/5 border-semantic-error/20 flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="flex items-center gap-6">
          <div className="w-12 h-12 rounded-full bg-semantic-error/10 flex items-center justify-center text-semantic-error">
            <AlertCircle className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <h4 className="font-bold text-semantic-error uppercase tracking-widest text-sm">System Priority Alerts</h4>
            <p className="text-xs text-text-secondary mt-1">3 Pending teacher applications in East Asia Node #412</p>
          </div>
        </div>
        <div className="flex gap-4 w-full md:w-auto">
          <AppButton className="bg-semantic-error text-white h-10 px-8 text-[10px] uppercase font-mono w-full md:w-auto">Open Review Terminal</AppButton>
          <AppButton variant="secondary" className="h-10 px-8 text-[10px] uppercase font-mono w-full md:w-auto">Dismiss All</AppButton>
        </div>
      </ListingCard>
    </div>
  );
};
