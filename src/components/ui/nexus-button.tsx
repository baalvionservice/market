"use client"

import * as React from "react"
import { motion } from "framer-motion"
import { cn } from "@/lib/utils"
import { Loader2 } from "lucide-react"

interface NexusButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'danger' | 'vip' | 'icon' | 'ghost';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  isLoading?: boolean;
}

export const NexusButton = React.forwardRef<HTMLButtonElement, NexusButtonProps>(
  ({ className, variant = 'primary', size = 'md', isLoading, children, ...props }, ref) => {
    
    const baseStyles = "relative inline-flex items-center justify-center font-code font-bold uppercase tracking-[0.15em] transition-all focus:outline-none disabled:opacity-50 disabled:pointer-events-none active:scale-[0.98] border";
    
    const variants = {
      primary: "bg-primary/5 border-primary text-primary hover:bg-primary/20 shadow-[0_0_15px_rgba(34,197,94,0.1)] hover:shadow-[0_0_20px_rgba(34,197,94,0.3)] neon-border-green",
      secondary: "bg-secondary/5 border-secondary text-secondary hover:bg-secondary/20 shadow-[0_0_15px_rgba(34,211,238,0.1)] hover:shadow-[0_0_20px_rgba(34,211,238,0.3)] neon-border-cyan",
      danger: "bg-destructive/5 border-destructive text-destructive hover:bg-destructive/20 shadow-[0_0_15px_rgba(239,68,68,0.1)]",
      vip: "bg-tertiary/5 border-tertiary text-tertiary hover:bg-tertiary/20 shadow-[0_0_15px_rgba(225,29,72,0.1)]",
      icon: "rounded-none p-2 hover:bg-white/5 text-white border-white/10",
      ghost: "bg-transparent text-white/60 hover:text-white hover:bg-white/5 border-transparent",
    };

    const sizes = {
      sm: "px-3 py-1.5 text-[9px]",
      md: "px-5 py-2.5 text-[10px]",
      lg: "px-7 py-3.5 text-xs",
      xl: "px-9 py-4.5 text-sm",
    };

    return (
      <motion.button
        ref={ref}
        whileHover={{ y: -1 }}
        className={cn(baseStyles, variants[variant], sizes[size], className)}
        disabled={isLoading}
        {...props}
      >
        {/* Corner Accents */}
        <div className="absolute -top-[1px] -left-[1px] w-1.5 h-1.5 border-t border-l border-current opacity-80" />
        <div className="absolute -bottom-[1px] -right-[1px] w-1.5 h-1.5 border-b border-r border-current opacity-80" />
        
        {isLoading && <Loader2 className="mr-2 h-3 w-3 animate-spin" />}
        <span className="relative z-10">{children}</span>
        
        {/* Subtle hover pulse background */}
        <div className="absolute inset-0 bg-current opacity-0 hover:opacity-[0.03] transition-opacity pointer-events-none" />
      </motion.button>
    );
  }
);
NexusButton.displayName = "NexusButton";