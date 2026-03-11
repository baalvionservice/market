"use client"

import React from 'react';
import { ListingCard, Badge } from '@/components/ui/ListingCard';
import { AppButton } from '@/components/ui/AppButton';
import { STATS, REGIONS } from '@/data/mockData';
import { 
  ShieldAlert, 
  Users, 
  Globe, 
  TrendingUp, 
  Activity, 
  Database,
  ArrowUpRight,
  MoreVertical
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

export default function SuperAdminDashboard() {
  return (
    <div className="p-10 space-y-12 max-w-[1600px] mx-auto">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-8">
        <div>
          <h1 className="text-4xl font-bold tracking-tight mb-2">Command Center</h1>
          <p className="text-[#6B7280] font-medium text-lg uppercase tracking-widest text-xs">Global Node Administration • Level 5 Clearance</p>
        </div>
        <div className="flex gap-4">
          <AppButton variant="secondary" className="h-12 px-8 font-mono text-xs uppercase">System Audit</AppButton>
          <AppButton className="h-12 px-8 font-bold">Update Protocols</AppButton>
        </div>
      </header>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Global Nodes', val: STATS.totalRegions, icon: Globe, color: 'text-blue-400' },
          { label: 'Active Sessions', val: STATS.activeSessions, icon: Activity, color: 'text-[#39FF14]' },
          { label: 'Total Revenue', val: STATS.totalSales, icon: TrendingUp, color: 'text-[#39FF14]' },
          { label: 'System Health', val: '99.8%', icon: ShieldAlert, color: 'text-[#39FF14]' },
        ].map((stat, i) => (
          <ListingCard key={i} variant="stats">
            <div className="flex items-center justify-between mb-6">
              <div className="p-3 rounded-lg bg-[#0B0C0F] border border-[#252A33]">
                <stat.icon className={cn("w-5 h-5", stat.color)} />
              </div>
              <div className="text-xs font-bold text-[#39FF14]">+$12.4%</div>
            </div>
            <div className="text-[10px] font-bold text-[#6B7280] uppercase tracking-widest">{stat.label}</div>
            <div className="text-3xl font-bold text-white mt-1 font-mono">{stat.val}</div>
          </ListingCard>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Performance Matrix */}
        <ListingCard className="lg:col-span-8 p-10">
          <h3 className="text-xl font-bold mb-12 uppercase tracking-widest text-sm text-[#6B7280]">Regional Performance Matrix</h3>
          <div className="h-[400px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={REGIONS}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1F232B" vertical={false} />
                <XAxis dataKey="name" stroke="#6B7280" fontSize={11} axisLine={false} tickLine={false} />
                <YAxis stroke="#6B7280" fontSize={11} axisLine={false} tickLine={false} />
                <Tooltip 
                  cursor={{ fill: '#181B21' }}
                  contentStyle={{ backgroundColor: '#111318', border: '1px solid #252A33' }}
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
        <ListingCard className="lg:col-span-4 p-10 space-y-10">
          <h3 className="text-xl font-bold uppercase tracking-widest text-sm text-[#6B7280]">Global Alerts</h3>
          <div className="space-y-6">
            {[
              { title: 'New Teacher Node', msg: 'Operator "Emily Chen" established connection in East Asia.', type: 'info' },
              { title: 'High Volume Trade', msg: 'Significant commodity exchange detected in South Asia.', type: 'trade' },
              { title: 'Security Scan', msg: 'Automatic protocol verification completed with 0 incidents.', type: 'security' },
            ].map((alert, i) => (
              <div key={i} className="p-5 bg-[#0B0C0F] rounded border border-[#252A33] space-y-2 relative overflow-hidden group hover:border-[#39FF14] transition-all">
                <div className="flex justify-between items-start">
                  <span className="text-[10px] font-bold text-[#39FF14] uppercase tracking-widest">{alert.title}</span>
                  <span className="text-[9px] text-[#6B7280] font-mono">14:32:10</span>
                </div>
                <p className="text-xs text-[#C8CDD8] leading-relaxed">{alert.msg}</p>
              </div>
            ))}
          </div>
          <AppButton variant="secondary" className="w-full">View All System Logs</AppButton>
        </ListingCard>
      </div>
    </div>
  );
}