"use client"

import * as React from "react"
import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

interface NexusCardProps {
  children: React.ReactNode;
  className?: string;
  variant?: 'base' | 'glow' | 'stats' | 'teacher' | 'product' | 'course' | 'terminal';
}

export const NexusCard = ({ children, className, variant = 'base' }: NexusCardProps) => {
  const variants = {
    base: "bg-black/60 border border-white/5 p-6 backdrop-blur-xl relative terminal-box",
    glow: "bg-black/80 border border-primary/20 p-6 shadow-[0_0_30px_rgba(34,197,94,0.03)] relative terminal-box",
    stats: "bg-black/90 border border-white/5 p-5 flex items-center gap-4 border-l-2 border-l-primary relative",
    teacher: "bg-black/60 border border-white/5 overflow-hidden hover:border-primary/40 transition-all relative group",
    product: "bg-black/60 border border-white/5 overflow-hidden group relative hover:border-secondary/40",
    course: "bg-black/60 border border-white/5 overflow-hidden relative",
    terminal: "bg-black/95 border border-primary/10 p-4 font-code terminal-box",
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className={cn(variants[variant], className)}
    >
      {/* Grid Overlay for Terminal feel */}
      <div className="absolute inset-0 grid-bg-dense pointer-events-none opacity-[0.15]" />
      
      {/* Decorative System Markers */}
      <div className="absolute top-0 right-0 w-3 h-3 border-t border-r border-white/10" />
      <div className="absolute bottom-0 left-0 w-3 h-3 border-b border-l border-white/10" />
      
      <div className="relative z-10">
        {children}
      </div>
    </motion.div>
  );
};

export const NexusBadge = ({ 
  children, 
  variant = 'default',
  className 
}: { 
  children: React.ReactNode; 
  variant?: 'region' | 'crypto' | 'vip' | 'live' | 'status' | 'warning' | 'critical';
  className?: string;
}) => {
  const styles = {
    default: "px-2 py-0.5 font-code text-[9px] bg-white/5 border border-white/10 text-white/50 uppercase tracking-widest",
    region: "px-2 py-0.5 font-code text-[9px] uppercase tracking-wider border border-secondary/30 bg-secondary/5 text-secondary",
    crypto: "bg-black/40 border border-primary/30 px-2 py-0.5 flex items-center gap-1.5 text-[9px] text-primary font-code",
    vip: "bg-tertiary/10 border border-tertiary/40 text-tertiary px-2 py-1 text-[9px] font-bold uppercase tracking-widest italic",
    live: "bg-primary/10 text-primary border border-primary/20 px-2 py-0.5 flex items-center gap-1.5 text-[8px] font-bold uppercase",
    status: "px-2 py-0.5 border border-current text-[9px] font-bold uppercase",
    warning: "bg-warning/10 text-warning border border-warning/30 px-2 py-0.5 text-[9px] font-bold uppercase",
    critical: "bg-destructive/10 text-destructive border border-destructive/30 px-2 py-0.5 text-[9px] font-bold uppercase animate-pulse",
  };

  return (
    <span className={cn(styles[variant], className)}>
      {variant === 'live' && <span className="w-1 h-1 bg-primary animate-pulse rounded-full" />}
      {variant === 'critical' && <span className="w-1 h-1 bg-destructive rounded-full mr-1.5" />}
      {children}
    </span>
  );
};