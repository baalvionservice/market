/**
 * @fileOverview Teacher Command Center - Prototype.
 */

"use client"

import React, { useState, useEffect } from 'react';
import { Navbar } from '@/components/layout/navbar';
import { ListingCard } from '@/components/ui/ListingCard';
import { AppButton } from '@/components/ui/AppButton';
import { Zap, Users, CreditCard, MessageSquare, Plus, ArrowUpRight } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export default function TeacherDashboard() {
  const [stats, setStats] = useState<any>(null);

  useEffect(() => {
    fetch('/api/stats').then(res => res.json()).then(setStats);
  }, []);

  return (
    <div className="min-h-screen bg-brand-base">
      <Navbar />
      
      <main className="container max-w-[1440px] mx-auto px-6 pt-44 pb-32 space-y-12">
        <header className="flex justify-between items-end">
          <div>
            <h1 className="text-4xl font-bold text-white font-display uppercase italic">Teacher <span className="text-brand-green">Terminal.</span></h1>
            <p className="text-text-muted mt-2 uppercase text-xs font-mono">Operator: Priya Sharma • Access Level 3</p>
          </div>
          <div className="flex gap-4">
            <AppButton className="bg-brand-green text-brand-void font-bold h-12">
              <Zap className="w-4 h-4 mr-2" /> Start Live Session
            </AppButton>
          </div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { label: 'My Students', val: '1,240', icon: Users, color: 'text-blue-400' },
            { label: 'Total Revenue', val: '12.4 ETH', icon: CreditCard, color: 'text-brand-green' },
            { label: 'Marketplace Sales', val: '842', icon: Zap, color: 'text-amber-400' },
            { label: 'Unread Messages', val: '18', icon: MessageSquare, color: 'text-purple-400' },
          ].map((stat, i) => (
            <ListingCard key={i} variant="stat">
              <div className="flex items-center justify-between mb-4">
                <stat.icon className={cn("w-5 h-5", stat.color)} />
                <ArrowUpRight className="w-4 h-4 text-text-muted" />
              </div>
              <div className="text-[10px] font-bold text-text-muted uppercase tracking-widest">{stat.label}</div>
              <div className="text-2xl font-bold text-white mt-1 font-mono">{stat.val}</div>
            </ListingCard>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <ListingCard className="lg:col-span-8 p-10">
            <h3 className="text-xl font-bold mb-10 uppercase font-display">Revenue Growth</h3>
            <div className="h-[350px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={stats?.revenueData || []}>
                  <defs>
                    <linearGradient id="colorVal" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#39FF14" stopOpacity={0.2}/>
                      <stop offset="95%" stopColor="#39FF14" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#252A33" vertical={false} />
                  <XAxis dataKey="name" stroke="#6B7280" fontSize={11} tickLine={false} axisLine={false} />
                  <YAxis stroke="#6B7280" fontSize={11} tickLine={false} axisLine={false} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#111318', border: '1px solid #252A33', color: '#fff' }}
                  />
                  <Area type="monotone" dataKey="value" stroke="#39FF14" strokeWidth={3} fill="url(#colorVal)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </ListingCard>

          <ListingCard className="lg:col-span-4 p-10 space-y-8">
            <h3 className="text-xl font-bold uppercase font-display">Secret Codes</h3>
            <div className="space-y-4">
              {[
                { code: 'SECRET70', discount: '70%', status: 'Active' },
                { code: 'MU10', discount: '10%', status: 'Active' },
              ].map(code => (
                <div key={code.code} className="p-4 bg-brand-void rounded border border-brand-border flex justify-between items-center group hover:border-brand-green transition-all">
                  <div>
                    <div className="font-mono font-bold text-white">{code.code}</div>
                    <div className="text-[10px] text-text-muted uppercase">{code.discount} OFF</div>
                  </div>
                  <Badge variant="success">{code.status}</Badge>
                </div>
              ))}
              <AppButton variant="secondary" className="w-full border-dashed border-brand-border">
                <Plus className="w-4 h-4 mr-2" /> New Secret Code
              </AppButton>
            </div>
          </ListingCard>
        </div>
      </main>
    </div>
  );
}

function cn(...inputs: any[]) {
  return inputs.filter(Boolean).join(' ')
}
