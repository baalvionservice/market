"use client"

import * as React from "react"
import { cn } from "@/lib/utils"
import { motion } from "framer-motion"

interface NexusButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  isLoading?: boolean;
}

export const NexusButton = React.forwardRef<HTMLButtonElement, NexusButtonProps>(
  ({ className, variant = 'primary', size = 'md', isLoading, children, ...props }, ref) => {
    const variants = {
      primary: "btn-primary",
      secondary: "btn-secondary",
      outline: "bg-transparent border border-[hsl(var(--bg-border))] text-white hover:border-[hsl(var(--green-neon))] hover:text-[hsl(var(--green-neon))]",
      ghost: "bg-transparent text-[hsl(var(--text-muted))] hover:text-white",
      danger: "bg-transparent border border-red-500 text-red-500 hover:bg-red-500/10",
    };

    const sizes = {
      sm: "h-8 px-4 text-[13px]",
      md: "h-11 px-6 text-[14px]",
      lg: "h-[52px] px-8 text-[15px]",
      xl: "h-[60px] px-10 text-[16px]",
    };

    return (
      <motion.button
        ref={ref}
        whileTap={{ scale: 0.98 }}
        className={cn(
          "inline-flex items-center justify-center transition-all focus:outline-none disabled:opacity-50 font-medium rounded-[6px]",
          variants[variant],
          sizes[size],
          className
        )}
        {...props}
      >
        {isLoading ? (
          <div className="w-5 h-5 border-2 border-current border-t-transparent rounded-full animate-spin" />
        ) : children}
      </motion.button>
    );
  }
);
NexusButton.displayName = "NexusButton";
