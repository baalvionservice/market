"use client"

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ListingCard, Badge } from '@/components/ui/ListingCard';
import { AppButton } from '@/components/ui/AppButton';
import { 
  ShieldAlert, 
  Activity, 
  DollarSign, 
  Globe, 
  AlertCircle,
  CheckCircle2,
  XCircle,
  MoreVertical,
  Scale,
  Zap,
  Box,
  LayoutDashboard,
  Settings,
  Plus,
  MapPin
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { ALL_CATEGORIES, REGIONS } from '@/data/mockData';

export default function AdminMarketplace() {
  const [hasMounted, setHasMounted] = useState(false);
  const [activeTab, setActiveTab] = useState<'disputes' | 'config'>('disputes');

  useEffect(() => {
    setHasMounted(true);
  }, []);

  if (!hasMounted) return null;

  return (
    <div className="p-10 pb-32 max-w-7xl mx-auto space-y-12">
      
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-12">
        <div className="space-y-2">
          <div className="flex items-center gap-3">
            <LayoutDashboard className="w-5 h-5 text-brand-green" />
            <h1 className="text-4xl font-bold tracking-tight uppercase font-display italic leading-none text-white">
              Marketplace <span className="text-brand-green">Oversight.</span>
            </h1>
          </div>
          <p className="text-text-muted font-mono text-xs uppercase tracking-widest">Global Node Administration • Level 4 Clearance</p>
        </div>
        <div className="flex gap-2 p-1 bg-brand-surface border border-brand-border rounded-lg">
          <button 
            onClick={() => setActiveTab('disputes')}
            className={cn("px-6 py-2 rounded-md text-[10px] font-bold uppercase transition-all", activeTab === 'disputes' ? "bg-brand-green text-black" : "text-text-muted hover:text-white")}
          >
            Disputes
          </button>
          <button 
            onClick={() => setActiveTab('config')}
            className={cn("px-6 py-2 rounded-md text-[10px] font-bold uppercase transition-all", activeTab === 'config' ? "bg-brand-green text-black" : "text-text-muted hover:text-white")}
          >
            Config
          </button>
        </div>
      </header>

      {activeTab === 'disputes' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-8 space-y-8">
            <section className="space-y-6">
              <h3 className="text-sm font-bold uppercase font-mono tracking-widest text-text-muted flex items-center gap-2">
                <Scale className="w-4 h-4 text-semantic-warning" /> Localized Escrow Disputes (3)
              </h3>
              <div className="space-y-4">
                {[
                  { title: 'Buyer claims coal grade mismatch', tx: 'TX-8472-IN', val: '12,500 USDT', country: 'India' },
                  { title: 'Flight cancellation refund lock', tx: 'TX-9102-AE', val: '450 USDT', country: 'UAE' }
                ].map((dispute, i) => (
                  <ListingCard key={i} className="bg-brand-surface border-brand-border p-6 flex flex-col md:flex-row justify-between gap-6 group">
                    <div className="flex-1 space-y-4">
                      <div className="flex items-center gap-3">
                        <Badge variant="warning" className="text-[8px]">DISPUTE OPENED</Badge>
                        <span className="text-xs font-mono text-text-muted">{dispute.tx} • {dispute.country}</span>
                      </div>
                      <h4 className="font-bold text-white">{dispute.title}</h4>
                      <div className="text-[9px] font-bold text-text-muted uppercase">Value: <span className="text-brand-green">{dispute.val}</span></div>
                    </div>
                    <div className="flex flex-col justify-center gap-2 shrink-0">
                      <AppButton size="sm" className="font-mono text-[9px] uppercase h-9">Intervene</AppButton>
                      <AppButton variant="secondary" size="sm" className="font-mono text-[9px] uppercase h-9">Audit Hash</AppButton>
                    </div>
                  </ListingCard>
                ))}
              </div>
            </section>

            <section className="space-y-6">
              <h3 className="text-sm font-bold uppercase font-mono tracking-widest text-text-muted flex items-center gap-2 text-white">
                <Activity className="w-4 h-4 text-brand-green" /> Pending Trade Approvals
              </h3>
              <div className="overflow-hidden rounded-lg border border-brand-border bg-brand-surface">
                <table className="w-full text-left font-mono">
                  <thead className="bg-brand-void border-b border-brand-border text-text-muted text-[10px] font-bold uppercase">
                    <tr>
                      <th className="p-4">Localized Node</th>
                      <th className="p-4">Category</th>
                      <th className="p-4">Value</th>
                      <th className="p-4 text-right">Audit</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-brand-border text-xs text-white">
                    {[
                      { node: 'Mumbai Raw Materials', cat: 'Commodities', val: '45,000 USDT' },
                      { node: 'Dubai Events Hub', cat: 'Events', val: '1,200 USDT' },
                      { node: 'Tokyo Tech Cluster', cat: 'Electronics', val: '2,400 USDT' }
                    ].map((row, i) => (
                      <tr key={i} className="hover:bg-brand-elevated transition-colors">
                        <td className="p-4 font-bold">{row.node}</td>
                        <td className="p-4 text-text-muted">{row.cat}</td>
                        <td className="p-4 text-brand-green">{row.val}</td>
                        <td className="p-4 text-right">
                          <div className="flex justify-end gap-2">
                            <button className="p-2 text-brand-green hover:bg-brand-green/10 rounded"><CheckCircle2 className="w-4 h-4" /></button>
                            <button className="p-2 text-semantic-error hover:bg-semantic-error/10 rounded"><XCircle className="w-4 h-4" /></button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          </div>

          <div className="lg:col-span-4 space-y-8">
            <ListingCard className="p-8 bg-brand-void border-brand-border space-y-6">
              <h3 className="text-sm font-bold uppercase tracking-widest text-white flex items-center gap-2">
                <Zap className="w-4 h-4 text-brand-green" /> Global Sector Health
              </h3>
              <div className="space-y-3">
                {ALL_CATEGORIES.slice(0, 6).map(cat => (
                  <div key={cat.id} className="flex justify-between items-center p-3 rounded bg-white/[0.02] border border-white/5 group hover:border-brand-green transition-all cursor-default">
                    <div className="flex items-center gap-3">
                      <span className="text-xl">{cat.icon}</span>
                      <span className="text-xs font-bold text-gray-400 group-hover:text-white">{cat.name}</span>
                    </div>
                    <Badge variant="info" className="text-[8px]">{cat.itemCount}</Badge>
                  </div>
                ))}
              </div>
            </ListingCard>
          </div>
        </div>
      ) : (
        <div className="space-y-8">
          <section className="space-y-6">
            <h3 className="text-sm font-bold uppercase font-mono tracking-widest text-text-muted flex items-center gap-2">
              <Settings className="w-4 h-4 text-brand-green" /> Country Marketplace Configuration
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {REGIONS.flatMap(r => r.countries).map(country => (
                <ListingCard key={country} className="p-6 bg-brand-surface border-brand-border hover:border-brand-green transition-all group">
                  <div className="flex justify-between items-start mb-6">
                    <div className="flex items-center gap-3">
                      <MapPin className="w-4 h-4 text-brand-green" />
                      <h4 className="font-bold text-white text-lg">{country}</h4>
                    </div>
                    <Badge variant="success">SYNCED</Badge>
                  </div>
                  <div className="space-y-2 mb-6">
                    <div className="text-[10px] font-bold text-text-muted uppercase">Active Categories</div>
                    <div className="flex flex-wrap gap-1.5">
                      {['Hotels', 'Flights', 'Events'].map(c => (
                        <span key={c} className="text-[8px] px-2 py-0.5 rounded bg-brand-void border border-white/5 text-text-secondary">{c}</span>
                      ))}
                      <span className="text-[8px] px-2 py-0.5 rounded bg-brand-green/10 text-brand-green border border-brand-green/20">+4 more</span>
                    </div>
                  </div>
                  <AppButton variant="secondary" size="sm" className="w-full text-[9px] uppercase font-mono">Reconfigure Node</AppButton>
                </ListingCard>
              ))}
              <button className="p-6 rounded border-2 border-dashed border-brand-border flex flex-col items-center justify-center gap-4 text-text-ghost hover:border-brand-green hover:text-brand-green transition-all group">
                <Plus className="w-8 h-8 group-hover:scale-110 transition-transform" />
                <span className="text-[10px] font-bold uppercase tracking-widest">Provision New Country Hub</span>
              </button>
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
