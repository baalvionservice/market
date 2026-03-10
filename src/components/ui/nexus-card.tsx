"use client"

import * as React from "react"
import { cn } from "@/lib/utils"

interface NexusCardProps {
  children: React.ReactNode;
  className?: string;
  variant?: 'base' | 'stats' | 'flat';
}

export const NexusCard = ({ children, className, variant = 'base' }: NexusCardProps) => {
  const styles = {
    base: "premium-card p-10",
    stats: "premium-card p-8 flex flex-col gap-1",
    flat: "bg-gray-50 border border-gray-100 p-8 rounded-[2rem]",
  };

  return (
    <div className={cn(styles[variant], className)}>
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
  variant?: 'default' | 'success' | 'warning' | 'info' | 'live';
  className?: string;
}) => {
  const styles = {
    default: "bg-gray-100 text-gray-600",
    success: "bg-emerald-50 text-emerald-600",
    warning: "bg-amber-50 text-amber-600",
    info: "bg-blue-50 text-blue-600",
    live: "bg-red-50 text-red-600",
  };

  return (
    <span className={cn(
      "inline-flex items-center px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider",
      styles[variant],
      className
    )}>
      {variant === 'live' && <span className="w-1.5 h-1.5 bg-red-500 rounded-full mr-1.5 animate-pulse" />}
      {children}
    </span>
  );
};
