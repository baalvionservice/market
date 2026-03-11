"use client"

import React, { useState } from 'react';
import { ListingCard, Badge } from '@/components/ui/ListingCard';
import { AppButton } from '@/components/ui/AppButton';
import { STATS, REGIONS } from '@/data/mockData';
import { GlobalActivityIntelligence } from '@/components/admin/GlobalActivityIntelligence';
import { 
  ShieldAlert, 
  Users, 
  Globe, 
  TrendingUp, 
  Activity, 
  Database,
  ArrowUpRight,
  MoreVertical,
  ChevronRight,
  Zap,
  LayoutDashboard
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Cell
} from 'recharts';
import { cn } from '@/lib/utils';

const TABS = [
  { id: 'intelligence', label: 'Intelligence', icon: Activity },
  { id: 'nodes', label: 'Global Nodes', icon: Globe },
  { id: 'performance', label: 'Performance', icon: TrendingUp },
  { id: 'audit', label: 'Audit Logs', icon: Database },
];

export default function SuperAdminDashboard() {
  const [activeTab, setActiveTab] = useState('intelligence');

  return (
    <div className="p-10 pb-32 max-w-[1600px] mx-auto space-y-12">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-8">
        <div className="space-y-2">
          <div className="flex items-center gap-3">
            <LayoutDashboard className="w-5 h-5 text-brand-green" />
            <h1 className="text-4xl font-bold tracking-tight uppercase font-display italic">
              Command <span className="text-brand-green">Terminal.</span>
            </h1>
          </div>
          <p className="text-text-muted font-medium uppercase tracking-widest text-[10px]">
            Global Node Administration • Level 5 Clearance
          </p>
        </div>
        
        <div className="flex gap-2 p-1 bg-brand-surface border border-brand-border rounded-lg overflow-x-auto no-scrollbar">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                "flex items-center gap-2 px-6 py-2.5 rounded-md text-[10px] font-bold uppercase tracking-[0.1em] transition-all whitespace-nowrap",
                activeTab === tab.id 
                  ? "bg-brand-green text-brand-void shadow-lg shadow-brand-green/20" 
                  : "text-text-muted hover:text-white hover:bg-brand-elevated"
              )}
            >
              <tab.icon className="w-3.5 h-3.5" />
              {tab.label}
            </button>
          ))}
        </div>
      </header>

      {activeTab === 'intelligence' ? (
        <GlobalActivityIntelligence />
      ) : (
        <div className="space-y-12">
          {/* Default Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { label: 'Global Nodes', val: STATS.totalRegions, icon: Globe, color: 'text-semantic-info' },
              { label: 'Active Sessions', val: STATS.activeSessions, icon: Activity, color: 'text-brand-green' },
              { label: 'Total Revenue', val: STATS.totalSales, icon: TrendingUp, color: 'text-brand-green' },
              { label: 'System Health', val: '99.8%', icon: ShieldAlert, color: 'text-brand-green' },
            ].map((stat, i) => (
              <ListingCard key={i} variant="stats">
                <div className="flex items-center justify-between mb-6">
                  <div className="p-3 rounded bg-brand-void border border-brand-border">
                    <stat.icon className={cn("w-5 h-5", stat.color)} />
                  </div>
                  <div className="text-xs font-bold text-brand-green font-mono">+$12.4%</div>
                </div>
                <div className="text-[10px] font-bold text-text-muted uppercase tracking-widest">{stat.label}</div>
                <div className="text-3xl font-bold text-white mt-1 font-mono">{stat.val}</div>
              </ListingCard>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Performance Matrix */}
            <ListingCard className="lg:col-span-8 p-10 border-brand-border bg-brand-surface">
              <div className="flex items-center justify-between mb-12">
                <h3 className="text-sm font-bold uppercase tracking-widest text-text-muted">Regional Performance Matrix</h3>
                <AppButton variant="ghost" size="sm" className="text-[9px] uppercase font-mono">Export PDF</AppButton>
              </div>
              <div className="h-[400px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={REGIONS}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1F232B" vertical={false} />
                    <XAxis dataKey="name" stroke="#6B7280" fontSize={11} axisLine={false} tickLine={false} />
                    <YAxis stroke="#6B7280" fontSize={11} axisLine={false} tickLine={false} />
                    <Tooltip 
                      cursor={{ fill: '#181B21' }}
                      contentStyle={{ backgroundColor: '#111318', border: '1px solid #252A33', borderRadius: '4px' }}
                    />
                    <Bar dataKey="teachers" radius={[2, 2, 0, 0]}>
                      {REGIONS.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} opacity={0.8} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </ListingCard>

            {/* System Logs */}
            <ListingCard className="lg:col-span-4 p-10 space-y-10 border-brand-border bg-brand-surface">
              <h3 className="text-sm font-bold uppercase tracking-widest text-text-muted">Global Alerts</h3>
              <div className="space-y-6">
                {[
                  { title: 'New Teacher Node', msg: 'Operator "Emily Chen" established connection in East Asia.', type: 'info' },
                  { title: 'High Volume Trade', msg: 'Significant commodity exchange detected in South Asia.', type: 'trade' },
                  { title: 'Security Scan', msg: 'Automatic protocol verification completed with 0 incidents.', type: 'security' },
                ].map((alert, i) => (
                  <div key={i} className="p-5 bg-brand-void rounded border border-brand-border space-y-2 relative overflow-hidden group hover:border-brand-green transition-all">
                    <div className="flex justify-between items-start">
                      <span className="text-[10px] font-bold text-brand-green uppercase tracking-widest">{alert.title}</span>
                      <span className="text-[9px] text-text-muted font-mono">14:32:10</span>
                    </div>
                    <p className="text-xs text-text-secondary leading-relaxed font-medium">{alert.msg}</p>
                  </div>
                ))}
              </div>
              <AppButton variant="secondary" className="w-full font-mono text-[10px] uppercase">
                View All System Logs <ChevronRight className="w-3 h-3 ml-2" />
              </AppButton>
            </ListingCard>
          </div>
        </div>
      )}
    </div>
  );
}
