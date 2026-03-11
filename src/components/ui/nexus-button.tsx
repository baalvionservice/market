
"use client"

import * as React from "react"
import { cn } from "@/lib/utils"
import { motion } from "framer-motion"

interface NexusButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
}

export const NexusButton = React.forwardRef<HTMLButtonElement, NexusButtonProps>(
  ({ className, variant = 'primary', size = 'md', ...props }, ref) => {
    const variants = {
      primary: "nexus-gradient-bg text-white hover:brightness-110 shadow-lg shadow-primary/20",
      secondary: "bg-secondary text-white hover:bg-secondary/80",
      outline: "bg-transparent border border-primary/50 text-primary hover:bg-primary/10",
      ghost: "bg-transparent text-muted-foreground hover:text-white hover:bg-white/5",
    };

    const sizes = {
      sm: "px-4 py-2 text-xs",
      md: "px-6 py-3 text-sm font-bold",
      lg: "px-10 py-4 text-base font-black tracking-tight",
    };

    return (
      <motion.button
        ref={ref}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className={cn(
          "inline-flex items-center justify-center rounded-full transition-all focus:outline-none disabled:opacity-50",
          variants[variant],
          sizes[size],
          className
        )}
        {...props}
      />
    );
  }
);
NexusButton.displayName = "NexusButton";
