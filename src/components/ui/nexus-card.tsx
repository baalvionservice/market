
"use client"

import * as React from "react"
import { cn } from "@/lib/utils"
import { motion } from "framer-motion"

interface NexusCardProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  variant?: 'base' | 'stats';
}

export const NexusCard = ({ children, className, delay = 0, variant = 'base' }: NexusCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      className={cn(
        "rounded-2xl border transition-all group",
        variant === 'base' ? "bg-card border-white/5 p-6 hover:border-primary/30" : "bg-white/[0.02] border-white/5 p-6 hover:border-primary/20",
        className
      )}
    >
      {children}
    </motion.div>
  );
};

interface NexusBadgeProps {
  children: React.ReactNode;
  className?: string;
  variant?: 'default' | 'info' | 'live' | 'success' | 'warning' | 'vip';
}

export const NexusBadge = ({ children, className, variant = 'default' }: NexusBadgeProps) => {
  const variants = {
    default: "bg-white/5 text-gray-400 border-white/10",
    info: "bg-blue-500/10 text-blue-400 border-blue-500/20",
    live: "bg-red-500/10 text-red-500 border-red-500/20 animate-pulse",
    success: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
    warning: "bg-amber-500/10 text-amber-500 border-amber-500/20",
    vip: "bg-amber-500 text-black border-none font-bold",
  };

  return (
    <div className={cn(
      "inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-widest border transition-all",
      variants[variant],
      className
    )}>
      {children}
    </div>
  );
};
