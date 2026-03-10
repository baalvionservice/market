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
    
    const baseStyles = "relative inline-flex items-center justify-center font-code font-bold uppercase tracking-widest transition-all focus:outline-none disabled:opacity-50 disabled:pointer-events-none active:scale-95 border";
    
    const variants = {
      primary: "bg-primary/10 border-primary text-primary hover:bg-primary hover:text-black shadow-[0_0_15px_rgba(34,211,238,0.3)] hover:shadow-[0_0_25px_rgba(34,211,238,0.6)]",
      secondary: "bg-secondary/10 border-secondary text-secondary hover:bg-secondary hover:text-black shadow-[0_0_15px_rgba(34,197,94,0.3)]",
      danger: "bg-destructive/10 border-destructive text-destructive hover:bg-destructive hover:text-white",
      vip: "bg-tertiary/10 border-tertiary text-tertiary hover:bg-tertiary hover:text-white shadow-[0_0_15px_rgba(225,29,72,0.3)]",
      icon: "rounded-none p-2 hover:bg-white/10 text-white border-white/10",
      ghost: "bg-transparent text-white hover:bg-white/5 border-transparent",
    };

    const sizes = {
      sm: "px-3 py-1.5 text-[10px]",
      md: "px-6 py-3 text-xs",
      lg: "px-8 py-4 text-sm",
      xl: "px-10 py-5 text-base",
    };

    return (
      <motion.button
        ref={ref}
        whileHover={{ x: 2 }}
        className={cn(baseStyles, variants[variant], sizes[size], className)}
        disabled={isLoading}
        {...props}
      >
        <div className="absolute top-0 left-0 w-1 h-1 bg-current opacity-50" />
        <div className="absolute bottom-0 right-0 w-1 h-1 bg-current opacity-50" />
        {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
        {children}
      </motion.button>
    );
  }
);
NexusButton.displayName = "NexusButton";