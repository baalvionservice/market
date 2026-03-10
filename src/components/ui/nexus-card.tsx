
"use client"

import * as React from "react"
import { motion } from "framer-motion"
import { cn } from "@/lib/utils"
import Image from "next/image"

interface NexusCardProps {
  children: React.ReactNode;
  className?: string;
  variant?: 'base' | 'glow' | 'stats' | 'teacher' | 'product' | 'course';
}

export const NexusCard = ({ children, className, variant = 'base' }: NexusCardProps) => {
  const variants = {
    base: "bg-card border border-border rounded-2xl p-6 hover:shadow-[0_20px_40px_rgba(0,0,0,0.4)] hover:-translate-y-1 transition-all duration-300",
    glow: "bg-card border border-border rounded-2xl p-6 hover:border-primary/50 hover:shadow-[0_0_30px_rgba(108,99,255,0.15)] transition-all duration-300",
    stats: "bg-card border border-border rounded-xl p-4 flex items-center gap-4",
    teacher: "bg-card border border-border rounded-2xl overflow-hidden hover:border-accent/50 transition-all",
    product: "bg-card border border-border rounded-2xl overflow-hidden group",
    course: "bg-card border border-border rounded-2xl overflow-hidden",
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className={cn(variants[variant], className)}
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
  variant?: 'region' | 'crypto' | 'vip' | 'live' | 'status';
  className?: string;
}) => {
  const styles = {
    default: "px-2.5 py-0.5 rounded-full text-xs font-semibold bg-white/10 text-white",
    region: "px-2 py-1 rounded-md text-[10px] uppercase tracking-wider font-bold",
    crypto: "bg-[#111118] border border-white/10 px-2 py-1 rounded-lg flex items-center gap-1.5 text-xs",
    vip: "shimmer-vip text-black px-3 py-1 rounded-full text-xs font-bold",
    live: "bg-destructive/10 text-destructive px-2 py-1 rounded-md flex items-center gap-1.5 text-[10px] font-bold",
    status: "px-2 py-1 rounded-full text-[10px] font-bold uppercase",
  };

  return (
    <span className={cn(styles[variant], className)}>
      {variant === 'live' && <span className="w-1.5 h-1.5 rounded-full bg-destructive animate-pulse" />}
      {children}
    </span>
  );
};
