"use client"

import * as React from "react"
import { cn } from "@/lib/utils"
import { Loader2 } from "lucide-react"

interface NexusButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost' | 'outline';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  isLoading?: boolean;
}

export const NexusButton = React.forwardRef<HTMLButtonElement, NexusButtonProps>(
  ({ className, variant = 'primary', size = 'md', isLoading, children, ...props }, ref) => {
    
    const baseStyles = "relative inline-flex items-center justify-center font-body font-medium transition-all focus:outline-none disabled:opacity-50 disabled:pointer-events-none active:scale-[0.98] rounded-full tracking-tight";
    
    const variants = {
      primary: "bg-white text-black hover:bg-white/90 shadow-sm",
      secondary: "bg-primary text-primary-foreground hover:bg-primary/90",
      danger: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
      outline: "bg-transparent border border-white/10 text-white hover:bg-white/5",
      ghost: "bg-transparent text-muted-foreground hover:text-white hover:bg-white/5",
    };

    const sizes = {
      sm: "px-4 py-1.5 text-xs",
      md: "px-5 py-2.5 text-[13px]",
      lg: "px-8 py-3.5 text-base",
      xl: "px-10 py-4.5 text-lg",
    };

    return (
      <button
        ref={ref}
        className={cn(baseStyles, variants[variant as keyof typeof variants] || variants.primary, sizes[size], className)}
        disabled={isLoading}
        {...props}
      >
        {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
        <span className="relative z-10">{children}</span>
      </button>
    );
  }
);
NexusButton.displayName = "NexusButton";
