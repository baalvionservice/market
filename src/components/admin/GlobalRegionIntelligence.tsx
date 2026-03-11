"use client"

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ListingCard, Badge } from '@/components/ui/ListingCard';
import { REGIONS } from '@/data/mockData';
import { Globe, Users, Zap, ShoppingBag, Map as MapIcon, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';

export const GlobalRegionIntelligence = () => {
  const [hoveredRegion, setHoveredRegion] = useState<string | null>(null);

  return (
    <div className="space-y-12">
      <header>
        <h2 className="text-3xl font-bold uppercase font-display italic">Global <span className="text-brand-green">Region Intelligence.</span></h2>
        <p className="text-text-muted font-mono text-xs uppercase tracking-widest mt-1">Cross-Node Analytics & Geographic Load</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Interactive Map Block */}
        <ListingCard className="lg:col-span-8 p-0 overflow-hidden bg-brand-surface relative border-brand-border h-[500px]">
          <div className="p-6 border-b border-brand-border bg-brand-void/50 flex justify-between items-center">
            <span className="text-[10px] font-bold text-text-muted uppercase tracking-widest flex items-center gap-2">
              <MapIcon className="w-4 h-4" /> Global Node Map
            </span>
            <div className="flex gap-4">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-brand-green" />
                <span className="text-[9px] font-bold text-text-muted uppercase">Active</span>
              </div>
            </div>
          </div>

          <div className="relative w-full h-full bg-brand-void p-12 overflow-hidden">
            {/* SVG Background Map */}
            <svg viewBox="0 0 800 400" className="w-full h-full opacity-10 fill-white">
              <path d="M150,150 Q200,100 250,150 T350,150" stroke="currentColor" fill="none" />
              <rect x="100" y="80" width="120" height="150" rx="40" />
              <rect x="350" y="60" width="200" height="180" rx="60" />
              <rect x="250" y="220" width="100" height="120" rx="30" />
            </svg>

            {REGIONS.map((region, i) => (
              <motion.div
                key={region.id}
                className="absolute"
                style={{ 
                  top: `${25 + (i * 10)}%`, 
                  left: `${15 + (i * 12)}%` 
                }}
                onMouseEnter={() => setHoveredRegion(region.id)}
                onMouseLeave={() => setHoveredRegion(null)}
              >
                <div className="relative group cursor-crosshair">
                  <div className="w-4 h-4 rounded-full bg-brand-green animate-ping absolute inset-0 opacity-20" />
                  <div className="w-4 h-4 rounded-full bg-brand-green border-4 border-brand-void relative z-10" />
                  
                  {hoveredRegion === region.id && (
                    <motion.div 
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="absolute bottom-full left-1/2 -translate-x-1/2 mb-4 z-50"
                    >
                      <div className="bg-brand-surface border border-brand-border p-5 rounded shadow-2xl min-w-[220px]">
                        <div className="text-[10px] font-bold text-brand-green uppercase mb-3 flex items-center justify-between">
                          {region.name}
                          <Badge variant="info">{region.countries.length} Countries</Badge>
                        </div>
                        <div className="space-y-3">
                          <div className="flex justify-between text-[9px] font-bold">
                            <span className="text-text-muted uppercase">Total Users</span>
                            <span className="text-white font-mono">1,247</span>
                          </div>
                          <div className="flex justify-between text-[9px] font-bold">
                            <span className="text-text-muted uppercase">Active Teachers</span>
                            <span className="text-white font-mono">{region.teachers}</span>
                          </div>
                          <div className="flex justify-between text-[9px] font-bold">
                            <span className="text-text-muted uppercase">Market Sales</span>
                            <span className="text-brand-green font-mono">14.2 ETH</span>
                          </div>
                        </div>
                        <div className="mt-4 pt-3 border-t border-brand-border">
                          <div className="text-[8px] font-bold text-text-ghost uppercase mb-1">Key Countries</div>
                          <div className="text-[9px] text-white flex flex-wrap gap-1">
                            {region.countries.slice(0, 3).map(c => <span key={c}>{c} • </span>)}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </ListingCard>

        {/* Region Breakdown List */}
        <div className="lg:col-span-4 space-y-6">
          <h3 className="text-sm font-bold uppercase tracking-widest text-text-muted flex items-center gap-2 px-2">
            <Users className="w-4 h-4 text-brand-green" /> Regional Nodes
          </h3>
          <div className="space-y-3 max-h-[440px] overflow-y-auto no-scrollbar">
            {REGIONS.map((region) => (
              <div 
                key={region.id}
                className="p-4 bg-brand-surface border border-brand-border rounded hover:border-brand-green transition-all group"
              >
                <div className="flex justify-between items-center mb-3">
                  <div className="flex items-center gap-3">
                    <span className="text-xl">{region.icon}</span>
                    <span className="text-sm font-bold text-white group-hover:text-brand-green transition-colors">{region.name}</span>
                  </div>
                  <Badge variant="info" className="font-mono text-[8px]">{region.id.toUpperCase()}</Badge>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <div className="text-[8px] text-text-muted uppercase font-bold">Operators</div>
                    <div className="text-xs font-bold text-white font-mono">{region.teachers}</div>
                  </div>
                  <div>
                    <div className="text-[8px] text-text-muted uppercase font-bold">Sessions</div>
                    <div className="text-xs font-bold text-white font-mono">{region.sessions}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
