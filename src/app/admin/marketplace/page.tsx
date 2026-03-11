
"use client"

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Sidebar } from '@/components/dashboard/sidebar';
import { Navbar } from '@/components/layout/navbar';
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
  Scale
} from 'lucide-react';
import { cn } from '@/lib/utils';

export default function AdminMarketplace() {
  const [hasMounted, setHasMounted] = useState(false);

  useEffect(() => {
    setHasMounted(true);
  }, []);

  if (!hasMounted) return null;

  return (
    <div className="min-h-screen bg-brand-base text-text-primary">
      <Navbar />
      <div className="flex pt-20">
        <aside className="hidden lg:block w-72 h-[calc(100vh-80px)] fixed left-0 border-r border-brand-border bg-brand-base z-40 overflow-y-auto no-scrollbar">
          <Sidebar />
        </aside>
        <main className="flex-1 lg:ml-72 min-h-[calc(100vh-80px)] p-10 pb-32 max-w-7xl mx-auto space-y-12">
          
          <header className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-12">
            <div className="space-y-2">
              <h1 className="text-4xl font-bold tracking-tight uppercase font-display">Marketplace <span className="text-brand-green">Oversight.</span></h1>
              <p className="text-text-muted font-mono text-xs uppercase tracking-widest">Global Node Administration • Level 4 Clearance</p>
            </div>
            <div className="flex gap-3">
              <AppButton variant="secondary" size="sm" className="font-mono text-[10px] uppercase">Transaction Logs</AppButton>
              <AppButton size="sm" className="font-mono text-[10px] uppercase bg-semantic-error text-white">System Freeze</AppButton>
            </div>
          </header>

          {/* Critical Alerts */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-8 space-y-8">
              <section className="space-y-6">
                <h3 className="text-sm font-bold uppercase font-mono tracking-widest text-text-muted flex items-center gap-2">
                  <Scale className="w-4 h-4 text-semantic-warning" /> Escrow Disputes (3)
                </h3>
                <div className="space-y-4">
                  {[1, 2].map((i) => (
                    <ListingCard key={i} className="bg-brand-surface border-brand-border p-6 flex flex-col md:flex-row justify-between gap-6 group">
                      <div className="flex-1 space-y-4">
                        <div className="flex items-center gap-3">
                          <Badge variant="warning" className="text-[8px]">DISPUTE OPENED</Badge>
                          <span className="text-xs font-mono text-text-muted">TX: 0x847...2910</span>
                        </div>
                        <div>
                          <h4 className="font-bold text-white">Buyer claims digital guide mismatch</h4>
                          <p className="text-xs text-text-secondary leading-relaxed line-clamp-1">Item: European Textile Sourcing Guide • Seller: EuroThreads</p>
                        </div>
                        <div className="flex gap-6 pt-2">
                          <div className="text-center">
                            <div className="text-[9px] font-bold text-text-muted uppercase">Escrow Value</div>
                            <div className="text-sm font-bold text-brand-green font-mono">450 USDT</div>
                          </div>
                          <div className="text-center">
                            <div className="text-[9px] font-bold text-text-muted uppercase">Timer</div>
                            <div className="text-sm font-bold text-white font-mono">14:32:10</div>
                          </div>
                        </div>
                      </div>
                      <div className="flex flex-col justify-center gap-2 shrink-0">
                        <AppButton size="sm" className="font-mono text-[9px] uppercase h-9">Intervene</AppButton>
                        <AppButton variant="secondary" size="sm" className="font-mono text-[9px] uppercase h-9">Audit Comms</AppButton>
                      </div>
                    </ListingCard>
                  ))}
                </div>
              </section>

              <section className="space-y-6">
                <h3 className="text-sm font-bold uppercase font-mono tracking-widest text-text-muted flex items-center gap-2">
                  <Activity className="w-4 h-4 text-brand-green" /> Pending Listing Approvals
                </h3>
                <div className="overflow-hidden rounded-lg border border-brand-border bg-brand-surface">
                  <table className="w-full text-left">
                    <thead className="bg-brand-void border-b border-brand-border">
                      <tr>
                        <th className="p-4 text-[10px] font-bold text-text-muted uppercase font-mono">Listing</th>
                        <th className="p-4 text-[10px] font-bold text-text-muted uppercase font-mono">Region</th>
                        <th className="p-4 text-[10px] font-bold text-text-muted uppercase font-mono">Category</th>
                        <th className="p-4 text-[10px] font-bold text-text-muted uppercase font-mono text-right">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-brand-border">
                      {[1, 2, 3].map((i) => (
                        <tr key={i} className="hover:bg-brand-elevated transition-colors">
                          <td className="p-4">
                            <div className="font-bold text-sm">Industrial Copper Cathodes</div>
                            <div className="text-[9px] text-text-muted uppercase font-bold">Seller ID: S-8472</div>
                          </td>
                          <td className="p-4 text-xs">South Asia</td>
                          <td className="p-4">
                            <Badge className="text-[8px] font-mono">Commodities</Badge>
                          </td>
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
              <section className="space-y-6">
                <h3 className="text-sm font-bold uppercase font-mono tracking-widest text-text-muted">Global Metrics</h3>
                <div className="grid grid-cols-1 gap-4">
                  {[
                    { label: 'Active Escrows', val: '142', sub: '$84,720 held', icon: Lock, color: 'text-brand-green' },
                    { label: 'Market Revenue', val: '12.4 ETH', sub: 'Last 24h', icon: DollarSign, color: 'text-brand-green' },
                    { label: 'Verified Sellers', val: '343', sub: '↑ +12 today', icon: CheckCircle2, color: 'text-brand-green' }
                  ].map((stat, i) => (
                    <ListingCard key={i} className="bg-brand-surface border-brand-border p-6 group hover:border-brand-green transition-all">
                      <div className="flex items-center gap-4">
                        <div className={cn("w-10 h-10 rounded bg-brand-elevated flex items-center justify-center border border-brand-border", stat.color)}>
                          <stat.icon className="w-5 h-5" />
                        </div>
                        <div>
                          <div className="text-[9px] font-bold text-text-muted uppercase tracking-widest">{stat.label}</div>
                          <div className="text-xl font-bold text-white font-mono">{stat.val}</div>
                          <div className="text-[10px] text-brand-green font-bold font-mono">{stat.sub}</div>
                        </div>
                      </div>
                    </ListingCard>
                  ))}
                </div>
              </section>

              <ListingCard className="p-8 bg-semantic-error/5 border-semantic-error/20 space-y-6">
                <div className="flex items-center gap-3 text-semantic-error">
                  <ShieldAlert className="w-6 h-6" />
                  <h4 className="font-bold uppercase tracking-widest text-sm">Security Node</h4>
                </div>
                <p className="text-xs text-text-secondary leading-relaxed">
                  Detected suspicious high-volume activity in South Asia Node #847. 12 transactions flagged for manual review.
                </p>
                <AppButton className="w-full bg-semantic-error text-white h-10 text-[9px] font-mono uppercase tracking-widest">Initiate Audit</AppButton>
              </ListingCard>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
