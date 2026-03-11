/**
 * @fileOverview Standardized card component for listings and reports.
 */

"use client"

import * as React from "react"
import { motion } from "framer-motion"
import { cn } from "@/lib/utils"
import { FADE_UP } from "@/lib/animations"

interface ListingCardProps {
  children: React.ReactNode;
  className?: string;
  index?: number;
  variant?: 'base' | 'stat';
}

export const ListingCard = ({ children, className, index = 0, variant = 'base' }: ListingCardProps) => {
  return (
    <motion.div
      variants={FADE_UP}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      custom={index}
      className={cn(
        "mu-card p-6 rounded-lg",
        variant === 'stat' && "border-l-[3px] border-l-brand-green rounded-tl-none",
        className
      )}
    >
      {children}
    </motion.div>
  );
};

export const Badge = ({ children, variant = 'default', className }: { children: React.ReactNode, variant?: string, className?: string }) => {
  const variants: Record<string, string> = {
    default: "bg-brand-elevated text-text-secondary",
    info: "bg-semantic-info/10 text-semantic-info border border-semantic-info/20",
    success: "bg-brand-green/10 text-brand-green border border-brand-green/20",
    warning: "bg-semantic-warning/10 text-semantic-warning border border-semantic-warning/20",
    vip: "bg-white text-black",
    live: "bg-semantic-error text-white font-bold",
  }

  return (
    <span className={cn(
      "px-2 py-0.5 rounded-sm text-[10px] font-bold uppercase tracking-widest",
      variants[variant] || variants.default,
      className
    )}>
      {children}
    </span>
  );
}
