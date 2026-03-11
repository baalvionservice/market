"use client"

import React, { useState } from 'react';
import { ListingCard } from '@/components/ui/ListingCard';
import { AppButton } from '@/components/ui/AppButton';
import { Badge } from '@/components/ui/ListingCard';
import { Zap, Users, CreditCard, MessageSquare, Plus, ArrowUpRight } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { STATS } from '@/data/mockData';

export default function TeacherDashboard() {
  return (
    <div className="p-10 space-y-12 max-w-[1600px] mx-auto">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-8">
        <div>
          <h1 className="text-4xl font-bold tracking-tight mb-2">Teacher Terminal</h1>
          <p className="text-[#6B7280] font-medium text-lg uppercase tracking-widest text-xs">Operator: Priya Sharma • Access Level 3</p>
        </div>
        <div className="flex gap-4">
          <AppButton className="h-12 px-8 font-bold">
            <Zap className="w-4 h-4 mr-2" /> Start Live Session
          </AppButton>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'My Students', val: '1,240', icon: Users, color: 'text-blue-400' },
          { label: 'Total Revenue', val: '12.4 ETH', icon: CreditCard, color: 'text-[#39FF14]' },
          { label: 'Marketplace Sales', val: '842', icon: Zap, color: 'text-amber-400' },
          { label: 'Unread Messages', val: '18', icon: MessageSquare, color: 'text-purple-400' },
        ].map((stat, i) => (
          <ListingCard key={i} variant="stats">
            <div className="flex items-center justify-between mb-4">
              <stat.icon className={cn("w-5 h-5", stat.color)} />
              <ArrowUpRight className="w-4 h-4 text-[#6B7280]" />
            </div>
            <div className="text-[10px] font-bold text-[#6B7280] uppercase tracking-widest">{stat.label}</div>
            <div className="text-2xl font-bold text-white mt-1 font-mono">{stat.val}</div>
          </ListingCard>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <ListingCard className="lg:col-span-8 p-10">
          <h3 className="text-xl font-bold mb-10 uppercase tracking-widest text-sm text-[#6B7280]">Revenue Growth</h3>
          <div className="h-[350px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={STATS.revenueData}>
                <defs>
                  <linearGradient id="colorVal" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#39FF14" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#39FF14" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1F232B" vertical={false} />
                <XAxis dataKey="name" stroke="#6B7280" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="#6B7280" fontSize={11} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#111318', border: '1px solid #252A33' }}
                />
                <Area type="monotone" dataKey="value" stroke="#39FF14" strokeWidth={3} fill="url(#colorVal)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </ListingCard>

        <ListingCard className="lg:col-span-4 p-10 space-y-8">
          <h3 className="text-xl font-bold uppercase tracking-widest text-sm text-[#6B7280]">Secret Codes</h3>
          <div className="space-y-4">
            {[
              { code: 'SECRET70', discount: '70%', status: 'Active' },
              { code: 'MU10', discount: '10%', status: 'Active' },
            ].map(code => (
              <div key={code.code} className="p-4 bg-[#0B0C0F] rounded border border-[#252A33] flex justify-between items-center group hover:border-[#39FF14] transition-all">
                <div>
                  <div className="font-mono font-bold text-white">{code.code}</div>
                  <div className="text-[10px] text-[#6B7280] uppercase">{code.discount} OFF</div>
                </div>
                <Badge variant="success">{code.status}</Badge>
              </div>
            ))}
            <AppButton variant="secondary" className="w-full border-dashed border-[#252A33]">
              <Plus className="w-4 h-4 mr-2" /> New Secret Code
            </AppButton>
          </div>
        </ListingCard>
      </div>
    </div>
  );
}