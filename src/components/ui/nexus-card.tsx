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
    base: "premium-card p-8",
    stats: "premium-card p-6 flex flex-col gap-1",
    flat: "bg-gray-50/50 border border-gray-100/50 p-6 rounded-2xl",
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
    success: "bg-green-50 text-green-600",
    warning: "bg-orange-50 text-orange-600",
    info: "bg-blue-50 text-blue-600",
    live: "bg-red-50 text-red-600",
  };

  return (
    <span className={cn(
      "inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wider",
      styles[variant],
      className
    )}>
      {variant === 'live' && <span className="w-1.5 h-1.5 bg-red-500 rounded-full mr-1.5 animate-pulse" />}
      {children}
    </span>
  );
};