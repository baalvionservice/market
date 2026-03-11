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
  LayoutDashboard
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { COUNTRY_CATEGORIES } from '@/data/mockData';

export default function AdminMarketplace() {
  const [hasMounted, setHasMounted] = useState(false);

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
            <h1 className="text-4xl font-bold tracking-tight uppercase font-display italic leading-none">
              Marketplace <span className="text-brand-green">Oversight.</span>
            </h1>
          </div>
          <p className="text-text-muted font-mono text-xs uppercase tracking-widest">Global Node Administration • Level 4 Clearance</p>
        </div>
        <div className="flex gap-3">
          <AppButton variant="secondary" size="sm" className="font-mono text-[10px] uppercase">Category Manager</AppButton>
          <AppButton size="sm" className="font-mono text-[10px] uppercase bg-semantic-error text-white">Emergency Shutdown</AppButton>
        </div>
      </header>

      {/* Global Sector Health */}
      <section className="space-y-8">
        <h3 className="text-[10px] font-bold uppercase tracking-[0.3em] text-text-muted">Global Trade Sectors</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {COUNTRY_CATEGORIES.slice(0, 4).map((cat) => (
            <ListingCard key={cat.id} className="p-6 border-brand-border bg-brand-surface group hover:border-brand-green transition-all">
              <div className="flex justify-between items-start mb-4">
                <span className="text-3xl">{cat.icon}</span>
                <Badge variant="success" className="text-[8px]">HEALTH: OPTIMAL</Badge>
              </div>
              <div className="font-bold text-white mb-1">{cat.name}</div>
              <div className="text-[9px] text-text-ghost uppercase font-bold">{cat.itemCount} Active Nodes</div>
            </ListingCard>
          ))}
        </div>
      </section>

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
                    <div>
                      <h4 className="font-bold text-white">{dispute.title}</h4>
                    </div>
                    <div className="flex gap-6 pt-2">
                      <div>
                        <div className="text-[9px] font-bold text-text-muted uppercase">Value</div>
                        <div className="text-sm font-bold text-brand-green font-mono">{dispute.val}</div>
                      </div>
                    </div>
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
            <h3 className="text-sm font-bold uppercase font-mono tracking-widest text-text-muted flex items-center gap-2">
              <Activity className="w-4 h-4 text-brand-green" /> Pending Trade Approvals
            </h3>
            <div className="overflow-hidden rounded-lg border border-brand-border bg-brand-surface">
              <table className="w-full text-left font-mono">
                <thead className="bg-brand-void border-b border-brand-border">
                  <tr>
                    <th className="p-4 text-[10px] font-bold text-text-muted uppercase tracking-widest">Localized Node</th>
                    <th className="p-4 text-[10px] font-bold text-text-muted uppercase tracking-widest">Category</th>
                    <th className="p-4 text-[10px] font-bold text-text-muted uppercase tracking-widest">Value</th>
                    <th className="p-4 text-[10px] font-bold text-text-muted uppercase tracking-widest text-right">Audit</th>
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
              <Zap className="w-4 h-4 text-brand-green" /> Master Categories
            </h3>
            <div className="space-y-3">
              {COUNTRY_CATEGORIES.map(cat => (
                <div key={cat.id} className="flex justify-between items-center p-3 rounded bg-white/[0.02] border border-white/5 group hover:border-brand-green transition-all cursor-default">
                  <div className="flex items-center gap-3">
                    <span className="text-xl">{cat.icon}</span>
                    <span className="text-xs font-bold text-gray-400 group-hover:text-white">{cat.name}</span>
                  </div>
                  <Badge variant="info" className="text-[8px]">{cat.itemCount}</Badge>
                </div>
              ))}
            </div>
            <AppButton variant="secondary" className="w-full border-dashed border-brand-border font-mono text-[9px] uppercase">
              Add Marketplace Sector
            </AppButton>
          </ListingCard>

          <ListingCard className="p-8 border-semantic-warning/20 bg-semantic-warning/5 space-y-4">
            <div className="flex items-center gap-3 text-semantic-warning">
              <Box className="w-5 h-5" />
              <h4 className="font-bold text-xs uppercase tracking-widest">Node Settlement Audit</h4>
            </div>
            <p className="text-[10px] text-text-muted leading-relaxed font-mono uppercase">
              Cross-node trade settlements are currently 99.9% optimized. 12 transactions flagged for routine review in India node.
            </p>
            <AppButton className="w-full h-10 font-mono text-[9px] uppercase">Initiate Audit Protocol</AppButton>
          </ListingCard>
        </div>
      </div>
    </div>
  );
}
