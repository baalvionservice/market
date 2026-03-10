"use client"

import * as React from "react"
import { motion } from "framer-motion"
import { cn } from "@/lib/utils"
import { Loader2 } from "lucide-react"

interface NexusButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost' | 'outline';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  isLoading?: boolean;
}

export const NexusButton = React.forwardRef<HTMLButtonElement, NexusButtonProps>(
  ({ className, variant = 'primary', size = 'md', isLoading, children, ...props }, ref) => {
    
    const baseStyles = "relative inline-flex items-center justify-center font-code font-semibold uppercase tracking-wider transition-all focus:outline-none disabled:opacity-50 disabled:pointer-events-none active:scale-[0.98] rounded-md";
    
    const variants = {
      primary: "bg-primary text-primary-foreground hover:bg-primary/90 shadow-sm",
      secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80",
      danger: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
      outline: "bg-transparent border border-border text-foreground hover:bg-white/5",
      ghost: "bg-transparent text-muted-foreground hover:text-foreground hover:bg-white/5",
    };

    const sizes = {
      sm: "px-3 py-1.5 text-[10px]",
      md: "px-4 py-2 text-[11px]",
      lg: "px-6 py-3 text-xs",
      xl: "px-8 py-4 text-sm",
    };

    return (
      <button
        ref={ref}
        className={cn(baseStyles, variants[variant as keyof typeof variants] || variants.primary, sizes[size], className)}
        disabled={isLoading}
        {...props}
      >
        {isLoading && <Loader2 className="mr-2 h-3.5 w-3.5 animate-spin" />}
        <span className="relative z-10">{children}</span>
      </button>
    );
  }
);
NexusButton.displayName = "NexusButton";