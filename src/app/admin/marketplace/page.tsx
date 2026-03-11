"use client"

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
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
  Plus,
  Settings,
  LayoutDashboard,
  Box,
  Scale,
  MoreVertical,
  PlusCircle,
  Trash2,
  Eye,
  Check
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { ALL_CATEGORIES, COUNTRY_MARKETPLACE_CONFIGS } from '@/data/mockData';

export default function AdminMarketplace() {
  const [hasMounted, setHasMounted] = useState(false);
  const [activeTab, setActiveTab] = useState<'hubs' | 'categories' | 'disputes'>('hubs');
  const [showAddCategory, setShowAddCategory] = useState(false);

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
          {['hubs', 'categories', 'disputes'].map((tab) => (
            <button 
              key={tab}
              onClick={() => setActiveTab(tab as any)}
              className={cn(
                "px-6 py-2 rounded-md text-[10px] font-bold uppercase transition-all", 
                activeTab === tab ? "bg-brand-green text-black" : "text-text-muted hover:text-white"
              )}
            >
              {tab}
            </button>
          ))}
        </div>
      </header>

      {activeTab === 'hubs' && (
        <div className="space-y-8">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold uppercase font-mono tracking-widest text-text-muted flex items-center gap-2">
              <Globe className="w-4 h-4 text-brand-green" /> Country Hub Registry
            </h3>
            <AppButton size="sm" className="h-9 font-mono text-[9px] uppercase"><Plus className="w-3 h-3 mr-2" /> Provision New Node</AppButton>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Object.entries(COUNTRY_MARKETPLACE_CONFIGS).map(([id, config]) => (
              <ListingCard key={id} className="p-6 bg-brand-surface border-brand-border hover:border-brand-green transition-all group">
                <div className="flex justify-between items-start mb-6">
                  <div className="space-y-1">
                    <h4 className="font-bold text-white text-lg">{config.country}</h4>
                    <div className="text-[10px] font-mono text-text-muted">{config.payoutKey}</div>
                  </div>
                  <Badge variant="success">{config.status}</Badge>
                </div>
                <div className="space-y-4 mb-8">
                  <div className="text-[9px] font-bold text-text-muted uppercase">Active Categories ({config.categories.length})</div>
                  <div className="flex flex-wrap gap-1.5">
                    {config.categories.slice(0, 4).map(catId => {
                      const cat = ALL_CATEGORIES.find(c => c.id === catId);
                      return (
                        <span key={catId} className="text-[8px] px-2 py-0.5 rounded bg-brand-void border border-white/5 text-text-secondary">
                          {cat?.name || catId}
                        </span>
                      );
                    })}
                    {config.categories.length > 4 && (
                      <span className="text-[8px] px-2 py-0.5 rounded bg-brand-green/10 text-brand-green border border-brand-green/20">+{config.categories.length - 4} more</span>
                    )}
                  </div>
                </div>
                <div className="flex gap-2">
                  <AppButton variant="secondary" size="sm" className="flex-1 text-[9px] uppercase font-mono h-10">Configure</AppButton>
                  <AppButton variant="ghost" size="sm" className="px-3 border border-white/5"><Settings className="w-4 h-4" /></AppButton>
                </div>
              </ListingCard>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'categories' && (
        <div className="space-y-8">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold uppercase font-mono tracking-widest text-text-muted flex items-center gap-2">
              <Box className="w-4 h-4 text-brand-green" /> Global Category Master
            </h3>
            <AppButton onClick={() => setShowAddCategory(true)} size="sm" className="h-9 font-mono text-[9px] uppercase"><PlusCircle className="w-3 h-3 mr-2" /> Define New Sector</AppButton>
          </div>

          <ListingCard className="p-0 overflow-hidden border-brand-border bg-brand-surface">
            <table className="w-full text-left font-mono">
              <thead className="bg-brand-void border-b border-brand-border text-text-muted text-[10px] font-bold uppercase">
                <tr>
                  <th className="p-6">Sector Identity</th>
                  <th className="p-6">Slug/Path</th>
                  <th className="p-6">Default Node</th>
                  <th className="p-6">Status</th>
                  <th className="p-6 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-brand-border text-xs text-white">
                {ALL_CATEGORIES.map((cat) => (
                  <tr key={cat.id} className="hover:bg-brand-elevated transition-colors group">
                    <td className="p-6">
                      <div className="flex items-center gap-3">
                        <span className="text-2xl">{cat.icon}</span>
                        <div>
                          <div className="font-bold">{cat.name}</div>
                          <div className="text-[9px] text-text-muted line-clamp-1">{cat.description}</div>
                        </div>
                      </div>
                    </td>
                    <td className="p-6 text-text-muted">/{cat.slug}</td>
                    <td className="p-6 uppercase">{cat.countryId || 'Global'}</td>
                    <td className="p-6">
                      <Badge variant={cat.status === 'active' ? 'success' : 'default'}>{cat.status?.toUpperCase() || 'ACTIVE'}</Badge>
                    </td>
                    <td className="p-6 text-right">
                      <div className="flex justify-end gap-2">
                        <button className="p-2 text-text-ghost hover:text-brand-green"><Eye className="w-4 h-4" /></button>
                        <button className="p-2 text-text-ghost hover:text-semantic-warning"><Settings className="w-4 h-4" /></button>
                        <button className="p-2 text-text-ghost hover:text-semantic-error"><Trash2 className="w-4 h-4" /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </ListingCard>
        </div>
      )}

      {activeTab === 'disputes' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-8 space-y-8">
            <section className="space-y-6">
              <h3 className="text-sm font-bold uppercase font-mono tracking-widest text-text-muted flex items-center gap-2">
                <Scale className="w-4 h-4 text-semantic-warning" /> Escrow Dispute Log (2)
              </h3>
              <div className="space-y-4">
                {[
                  { title: 'YouTube Channel monetisation revoked after sale', tx: 'TX-8472-DIG', val: '4,500 USDT', country: 'India' },
                  { title: 'Iron Ore shipping delay - Escrow hold request', tx: 'TX-9102-COM', val: '12,500 USDT', country: 'India' }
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
          </div>
        </div>
      )}

      {/* Add Category Modal Placeholder */}
      <AnimatePresence>
        {showAddCategory && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/80 backdrop-blur-sm">
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="w-full max-w-lg bg-brand-surface border border-brand-border rounded-[2rem] p-10 relative"
            >
              <button onClick={() => setShowAddCategory(false)} className="absolute top-8 right-8 text-text-ghost hover:text-white"><XCircle size={24} /></button>
              <h3 className="text-2xl font-bold mb-8 uppercase italic font-display">Define <span className="text-brand-green">New Sector.</span></h3>
              
              <form className="space-y-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-text-muted uppercase tracking-widest">Sector Name</label>
                  <input className="w-full bg-brand-void border border-brand-border h-12 rounded px-4 text-sm font-mono text-white outline-none focus:border-brand-green" placeholder="e.g. YouTube Marketplace" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-text-muted uppercase tracking-widest">Target Hub (Country)</label>
                  <select className="w-full bg-brand-void border border-brand-border h-12 rounded px-4 text-sm font-mono text-white outline-none focus:border-brand-green">
                    <option value="india">India Hub</option>
                    <option value="germany">Germany Hub</option>
                    <option value="usa">USA Hub</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-text-muted uppercase tracking-widest">Sector Status</label>
                  <div className="flex gap-4">
                    <button type="button" className="flex-1 h-10 rounded border border-brand-green bg-brand-green/10 text-brand-green text-[10px] font-bold uppercase">Active</button>
                    <button type="button" className="flex-1 h-10 rounded border border-brand-border bg-transparent text-text-muted text-[10px] font-bold uppercase">Disabled</button>
                  </div>
                </div>
                <AppButton className="w-full h-14 font-mono text-xs uppercase tracking-widest" onClick={() => setShowAddCategory(false)}>
                  Publish Global Identifier
                </AppButton>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}