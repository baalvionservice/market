"use client"

import React from 'react';
import { ListingCard, Badge } from '@/components/ui/ListingCard';
import { Database, Terminal, ShieldAlert, Activity, Search } from 'lucide-react';
import { cn } from '@/lib/utils';

const LOGS = Array.from({ length: 20 }).map((_, i) => ({
  id: `LOG-0x${Math.random().toString(16).slice(2, 10).toUpperCase()}`,
  timestamp: new Date(Date.now() - i * 1000 * 60 * 15).toISOString(),
  event: i % 5 === 0 ? "ENCRYPTION_LAYER_REKEYED" : i % 3 === 0 ? "NODE_AUTH_SUCCESS" : "DATA_PACKET_ROUTED",
  origin: "Global Master Hub",
  severity: i % 5 === 0 ? "warning" : "info"
}));

export default function SystemLogsPage() {
  return (
    <div className="p-10 space-y-10">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-8">
        <div>
          <h1 className="text-4xl font-bold tracking-tight mb-2 text-white">System Logs</h1>
          <p className="text-text-muted font-medium uppercase tracking-widest text-[10px]">Deep protocol auditing and event streaming.</p>
        </div>
        <div className="flex gap-4">
          <Badge variant="info">Sync: Real-time</Badge>
        </div>
      </header>

      <ListingCard className="p-0 overflow-hidden border-brand-border bg-brand-surface">
        <div className="p-6 border-b border-brand-border bg-brand-void/50 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Terminal className="w-5 h-5 text-brand-green" />
            <h3 className="text-sm font-bold uppercase tracking-widest text-white">Protocol Stream</h3>
          </div>
          <div className="relative w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-ghost" />
            <input 
              placeholder="Filter logs..." 
              className="w-full bg-brand-void border border-brand-border h-10 rounded-lg pl-10 pr-4 text-xs font-mono text-white outline-none focus:border-brand-green transition-all"
            />
          </div>
        </div>

        <div className="p-6 font-mono text-[11px] space-y-2 max-h-[600px] overflow-y-auto no-scrollbar">
          {LOGS.map((log) => (
            <div key={log.id} className="flex gap-6 py-2 border-b border-white/5 last:border-none group">
              <span className="text-text-ghost shrink-0">{log.timestamp}</span>
              <span className={cn(
                "font-bold shrink-0",
                log.severity === 'warning' ? "text-semantic-warning" : "text-brand-green"
              )}>[{log.severity.toUpperCase()}]</span>
              <span className="text-white font-bold">{log.id}</span>
              <span className="text-text-secondary">{log.event}</span>
              <span className="text-text-ghost ml-auto opacity-0 group-hover:opacity-100 transition-opacity uppercase">Origin: {log.origin}</span>
            </div>
          ))}
        </div>
      </ListingCard>
    </div>
  );
}