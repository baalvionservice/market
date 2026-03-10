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
    base: "bg-card/40 border border-white/5 p-8 rounded-2xl shadow-sm backdrop-blur-md hover:border-white/10 transition-all duration-300",
    stats: "bg-card/40 border border-white/5 p-6 rounded-2xl flex items-center gap-5 backdrop-blur-md",
    header: "bg-background/80 border-b border-white/5 p-4 backdrop-blur-xl sticky top-0 z-50",
    sidebar: "bg-card/30 border border-white/5 p-5 rounded-xl backdrop-blur-md",
    teacher: "bg-card/40 border border-white/5 rounded-2xl overflow-hidden backdrop-blur-md group hover:border-primary/20 transition-all duration-500",
    product: "bg-card/40 border border-white/5 rounded-2xl overflow-hidden backdrop-blur-md group hover:border-primary/20 transition-all duration-500",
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
    default: "px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-muted text-muted-foreground",
    success: "px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-primary/10 text-primary",
    warning: "px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-orange-500/10 text-orange-400",
    error: "px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-destructive/10 text-destructive",
    info: "px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-blue-500/10 text-blue-400",
    live: "px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-red-500/10 text-red-500 flex items-center gap-1",
    vip: "px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-white text-black",
    crypto: "px-2.5 py-0.5 rounded-full text-[11px] font-medium border border-white/10 text-white/80",
    region: "px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-white/5 text-white/70",
  };

  return (
    <span className={cn("inline-flex items-center", styles[variant as keyof typeof styles], className)}>
      {variant === 'live' && <span className="w-1 h-1 bg-red-500 rounded-full animate-pulse mr-1.5" />}
      {children}
    </span>
  );
};