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
    base: "bg-white border border-gray-200/60 p-10 rounded-3xl shadow-sm transition-all duration-500",
    stats: "bg-white border border-gray-200/60 p-8 rounded-3xl flex flex-col gap-1 shadow-sm",
    header: "bg-white/80 border-b border-gray-200/60 p-4 backdrop-blur-xl sticky top-0 z-50",
    sidebar: "bg-white border border-gray-200/60 p-6 rounded-2xl shadow-sm",
    teacher: "bg-white border border-gray-200/60 rounded-3xl overflow-hidden group hover:bg-gray-50/50 transition-all duration-500 shadow-sm",
    product: "bg-white border border-gray-200/60 rounded-3xl overflow-hidden group hover:bg-gray-50/50 transition-all duration-500 shadow-sm",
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
    default: "px-3 py-1 rounded-full text-[11px] font-semibold bg-gray-100 text-gray-600 tracking-tight",
    success: "px-3 py-1 rounded-full text-[11px] font-semibold bg-green-50 text-green-600 tracking-tight",
    warning: "px-3 py-1 rounded-full text-[11px] font-semibold bg-orange-50 text-orange-600 tracking-tight",
    error: "px-3 py-1 rounded-full text-[11px] font-semibold bg-red-50 text-red-600 tracking-tight",
    info: "px-3 py-1 rounded-full text-[11px] font-semibold bg-blue-50 text-blue-600 tracking-tight",
    live: "px-3 py-1 rounded-full text-[11px] font-semibold bg-red-50 text-red-600 flex items-center gap-1.5 tracking-tight",
    vip: "px-3 py-1 rounded-full text-[11px] font-semibold bg-gray-900 text-white tracking-tight",
    crypto: "px-3 py-1 rounded-full text-[11px] font-semibold border border-gray-200 text-gray-500 tracking-tight",
    region: "px-3 py-1 rounded-full text-[11px] font-semibold bg-blue-50/50 text-blue-600 tracking-tight",
  };

  return (
    <span className={cn("inline-flex items-center uppercase", styles[variant as keyof typeof styles], className)}>
      {variant === 'live' && <span className="w-1.5 h-1.5 bg-red-500 rounded-full animate-pulse" />}
      {children}
    </span>
  );
};