"use client"

import * as React from "react"
import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

interface NexusCardProps {
  children: React.ReactNode;
  className?: string;
  variant?: 'base' | 'stats' | 'header' | 'sidebar';
}

export const NexusCard = ({ children, className, variant = 'base' }: NexusCardProps) => {
  const variants = {
    base: "bg-card border border-border p-6 rounded-lg shadow-lg relative overflow-hidden",
    stats: "bg-card border border-border p-5 rounded-lg flex items-center gap-4 border-l-4 border-l-primary",
    header: "bg-card/80 border-b border-border p-4 backdrop-blur-md",
    sidebar: "bg-card/50 border border-border p-4 rounded-lg",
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
  variant?: 'default' | 'success' | 'warning' | 'error' | 'info';
  className?: string;
}) => {
  const styles = {
    default: "px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-muted text-muted-foreground border border-border",
    success: "px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-primary/10 text-primary border border-primary/20",
    warning: "px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-warning/10 text-warning border border-warning/20",
    error: "px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-destructive/10 text-destructive border border-destructive/20",
    info: "px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-blue-500/10 text-blue-400 border border-blue-500/20",
  };

  return (
    <span className={cn("inline-flex items-center gap-1.5", styles[variant], className)}>
      {variant === 'success' && <span className="w-1.5 h-1.5 bg-primary rounded-full" />}
      {variant === 'error' && <span className="w-1.5 h-1.5 bg-destructive rounded-full" />}
      {children}
    </span>
  );
};