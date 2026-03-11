/**
 * @fileOverview Super Admin Command Center - Prototype.
 */

"use client"

import React, { useState, useEffect } from 'react';
import { Navbar } from '@/components/layout/navbar';
import { ListingCard } from '@/components/ui/ListingCard';
import { AppButton } from '@/components/ui/AppButton';
import { ShieldAlert, Globe, Activity, CreditCard, ArrowUpRight, TrendingUp } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

export default function AdminDashboard() {
  const [stats, setStats] = useState<any>(null);
  const [regions, setRegions] = useState<any[]>([]);

  useEffect(() => {
    fetch('/api/stats').then(res => res.json()).then(setStats);
    fetch('/api/regions').then(res => res.json()).then(setRegions);
  }, []);

  return (
    <div className="min-h-screen bg-brand-base">
      <Navbar />
      
      <main className="container max-w-[1440px] mx-auto px-6 pt-44 pb-32 space-y-12">
        <header className="flex justify-between items-end border-b border-brand-border pb-8">
          <div>
            <h1 className="text-5xl font-bold text-white font-display uppercase italic tracking-tighter">Command <span className="text-brand-green">Center.</span></h1>
            <p className="text-text-muted mt-2 font-mono text-xs uppercase tracking-widest">Global Node Administration • Clearance Level 5</p>
          </div>
          <div className="flex gap-4">
            <AppButton variant="secondary" className="h-12 px-8 font-mono text-xs uppercase">
              System Audit
            </AppButton>
            <AppButton className="bg-brand-green text-brand-void font-bold h-12 px-8">
              Update Protocols
            </AppButton>
          </div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { label: 'Global Nodes', val: stats?.totalRegions || '7', icon: Globe, color: 'text-blue-400' },
            { label: 'Active Sessions', val: stats?.activeSessions || '247', icon: Activity, color: 'text-brand-green' },
            { label: 'Total Revenue', val: stats?.totalSales || '847.32 ETH', icon: CreditCard, color: 'text-brand-green' },
            { label: 'System Health', val: '99.8%', icon: ShieldAlert, color: 'text-brand-green' },
          ].map((stat, i) => (
            <ListingCard key={i} className="border-brand-border">
              <div className="flex items-center justify-between mb-6">
                <div className="p-3 rounded-lg bg-brand-void border border-brand-border">
                  <stat.icon className={cn("w-5 h-5", stat.color)} />
                </div>
                <div className="text-xs font-bold text-brand-green">+12.4%</div>
              </div>
              <div className="text-[10px] font-bold text-text-muted uppercase tracking-widest">{stat.label}</div>
              <div className="text-3xl font-bold text-white mt-1 font-mono">{stat.val}</div>
            </ListingCard>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <ListingCard className="lg:col-span-8 p-10 border-brand-border">
            <h3 className="text-xl font-bold mb-12 uppercase font-display">Regional Performance Matrix</h3>
            <div className="h-[400px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={regions}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#252A33" vertical={false} />
                  <XAxis dataKey="name" stroke="#6B7280" fontSize={11} axisLine={false} tickLine={false} />
                  <YAxis stroke="#6B7280" fontSize={11} axisLine={false} tickLine={false} />
                  <Tooltip 
                    cursor={{ fill: '#181B21' }}
                    contentStyle={{ backgroundColor: '#111318', border: '1px solid #252A33' }}
                  />
                  <Bar dataKey="teachers" radius={[4, 4, 0, 0]}>
                    {regions.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} opacity={0.8} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </ListingCard>

          <ListingCard className="lg:col-span-4 p-10 border-brand-border space-y-10">
            <h3 className="text-xl font-bold uppercase font-display">Global Alerts</h3>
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
                  <p className="text-xs text-text-secondary leading-relaxed">{alert.msg}</p>
                </div>
              ))}
            </div>
            <AppButton variant="secondary" className="w-full">View All System Logs</AppButton>
          </ListingCard>
        </div>
      </main>
    </div>
  );
}

function cn(...inputs: any[]) {
  return inputs.filter(Boolean).join(' ')
}
