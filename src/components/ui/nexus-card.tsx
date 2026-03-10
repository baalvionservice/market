"use client"

import * as React from "react"
import { cn } from "@/lib/utils"

interface NexusCardProps {
  children: React.ReactNode;
  className?: string;
  variant?: 'base' | 'stats' | 'header' | 'sidebar' | 'teacher' | 'product';
}

export const NexusCard = ({ children, className, variant = 'base' }: NexusCardProps) => {
  const variants = {
    base: "bg-card border border-white/[0.04] p-8 rounded-2xl shadow-sm transition-all duration-300",
    stats: "bg-card border border-white/[0.04] p-8 rounded-2xl flex flex-col gap-1",
    header: "bg-background/80 border-b border-white/[0.04] p-4 backdrop-blur-xl sticky top-0 z-50",
    sidebar: "bg-card border border-white/[0.04] p-5 rounded-xl",
    teacher: "bg-card border border-white/[0.04] rounded-2xl overflow-hidden group hover:bg-white/[0.01] transition-all duration-500",
    product: "bg-card border border-white/[0.04] rounded-2xl overflow-hidden group hover:bg-white/[0.01] transition-all duration-500",
  };

  return (
    <div className={cn(variants[variant], className)}>
      {children}
    </div>
  );
};

export const NexusBadge = ({ 
  children, 
  variant = 'default',
  className 
}: { 
  children: React.ReactNode; 
  variant?: 'default' | 'success' | 'warning' | 'error' | 'info' | 'live' | 'vip' | 'crypto' | 'region';
  className?: string;
}) => {
  const styles = {
    default: "px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-white/5 text-muted-foreground",
    success: "px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-green-500/10 text-green-400",
    warning: "px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-orange-500/10 text-orange-400",
    error: "px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-destructive/10 text-destructive",
    info: "px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-blue-500/10 text-blue-400",
    live: "px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-red-500/10 text-red-500 flex items-center gap-1",
    vip: "px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-white text-black",
    crypto: "px-2.5 py-0.5 rounded-full text-[11px] font-medium border border-white/10 text-white/70",
    region: "px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-white/5 text-white/60",
  };

  return (
    <span className={cn("inline-flex items-center", styles[variant as keyof typeof styles], className)}>
      {variant === 'live' && <span className="w-1.5 h-1.5 bg-red-500 rounded-full animate-pulse mr-2" />}
      {children}
    </span>
  );
};