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
    base: "bg-black/40 border border-white/10 p-6 backdrop-blur-md relative",
    glow: "bg-black/60 border border-primary/30 p-6 shadow-[0_0_20px_rgba(34,211,238,0.05)] relative",
    stats: "bg-black/80 border border-secondary/20 p-4 flex items-center gap-4 border-l-4 border-l-secondary",
    teacher: "bg-black/40 border border-white/10 overflow-hidden hover:border-accent transition-all",
    product: "bg-black/40 border border-white/10 overflow-hidden group",
    course: "bg-black/40 border border-white/10 overflow-hidden",
    terminal: "bg-black/90 border border-primary/20 p-4 font-code terminal-box",
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      className={cn(variants[variant], className)}
    >
      <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-white/20" />
      <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-white/20" />
      {children}
    </motion.div>
  );
};

export const NexusBadge = ({ 
  children, 
  variant = 'default',
  className 
}: { 
  children: React.ReactNode; 
  variant?: 'region' | 'crypto' | 'vip' | 'live' | 'status';
  className?: string;
}) => {
  const styles = {
    default: "px-2 py-0.5 font-code text-[10px] bg-white/5 border border-white/10 text-white/70",
    region: "px-2 py-1 font-code text-[10px] uppercase tracking-tighter border border-primary/20 bg-primary/5 text-primary",
    crypto: "bg-black border border-secondary/30 px-2 py-1 flex items-center gap-1.5 text-[10px] text-secondary font-code",
    vip: "bg-tertiary/10 border border-tertiary/50 text-tertiary px-3 py-1 text-[10px] font-bold uppercase tracking-widest italic",
    live: "bg-destructive/10 text-destructive border border-destructive/20 px-2 py-1 flex items-center gap-1.5 text-[9px] font-bold uppercase",
    status: "px-2 py-0.5 border border-current text-[10px] font-bold uppercase",
  };

  return (
    <span className={cn(styles[variant], className)}>
      {variant === 'live' && <span className="w-1 h-1 bg-destructive animate-pulse" />}
      {children}
    </span>
  );
};