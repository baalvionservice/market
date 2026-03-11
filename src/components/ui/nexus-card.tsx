"use client"

import * as React from "react"
import { cn } from "@/lib/utils"
import { motion } from "framer-motion"

interface NexusCardProps {
  children: React.ReactNode;
  className?: string;
  variant?: 'base' | 'stats' | 'flat' | 'glass';
  index?: number;
}

export const NexusCard = ({ children, className, variant = 'base', index = 0 }: NexusCardProps) => {
  const styles = {
    base: "bg-[#16161F] border border-[#2A2A3A] hover:bg-[#1C1C28] hover:border-[#3A3A4A] transition-all duration-300 shadow-elite hover:shadow-elite-hover rounded-3xl",
    stats: "bg-[#16161F] border border-[#2A2A3A] p-8 flex flex-col gap-1 rounded-3xl shadow-elite",
    flat: "bg-[#111118] border border-white/5 p-8 rounded-3xl",
    glass: "nexus-glass rounded-3xl",
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ 
        duration: 0.5, 
        delay: Math.min(index * 0.08, 0.5),
        ease: "easeOut" 
      }}
      whileHover={{ y: -4 }}
      className={cn(styles[variant], className)}
    >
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
  variant?: 'default' | 'success' | 'warning' | 'info' | 'live' | 'crypto' | 'vip';
  className?: string;
}) => {
  const styles = {
    default: "bg-white/5 text-[#A0A0B8]",
    success: "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20",
    warning: "bg-amber-500/10 text-amber-400 border border-amber-500/20",
    info: "bg-blue-500/10 text-blue-400 border border-blue-500/20",
    live: "bg-red-500/10 text-red-400 border border-red-500/20 font-bold",
    crypto: "bg-white/10 text-white font-mono",
    vip: "bg-gradient-to-r from-amber-500/20 to-orange-500/20 text-amber-500 border border-amber-500/30",
  };

  return (
    <span className={cn(
      "inline-flex items-center px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest",
      styles[variant],
      className
    )}>
      {variant === 'live' && <span className="w-1.5 h-1.5 bg-red-500 rounded-full mr-2 animate-pulse" />}
      {children}
    </span>
  );
};
