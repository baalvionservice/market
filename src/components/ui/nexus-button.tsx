"use client"

import * as React from "react"
import { cn } from "@/lib/utils"
import { Loader2, Check } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"

interface NexusButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger' | 'vip';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
  isSuccess?: boolean;
}

export const NexusButton = React.forwardRef<HTMLButtonElement, NexusButtonProps>(
  ({ className, variant = 'primary', size = 'md', isLoading, isSuccess, children, ...props }, ref) => {
    
    const baseStyles = "relative inline-flex items-center justify-center font-bold transition-all focus:outline-none disabled:opacity-50 disabled:pointer-events-none active:scale-[0.96] rounded-full tracking-tight whitespace-nowrap overflow-hidden group";
    
    const variants = {
      primary: "bg-gradient-to-br from-[#6C63FF] to-[#00D4FF] text-white hover:brightness-110 shadow-lg hover:shadow-[#6C63FF]/30",
      secondary: "bg-[#1C1C28] text-white border border-[#2A2A3A] hover:bg-[#2A2A3A] hover:border-[#3A3A4A]",
      outline: "bg-transparent border border-[#2A2A3A] text-[#A0A0B8] hover:text-white hover:border-[#6C63FF]",
      ghost: "bg-transparent text-[#5A5A7A] hover:text-white hover:bg-white/5",
      danger: "bg-[#FF3D57]/10 border border-[#FF3D57]/20 text-[#FF3D57] hover:bg-[#FF3D57] hover:text-white hover:shake",
      vip: "bg-gradient-to-br from-[#FFD600] to-[#FF9500] text-black hover:brightness-110 shadow-lg hover:shadow-[#FFD600]/30 shimmer-sweep",
    };

    const sizes = {
      sm: "px-5 py-2 text-[12px] uppercase tracking-widest",
      md: "px-8 py-3.5 text-[14px]",
      lg: "px-12 py-5 text-base uppercase tracking-[0.05em]",
    };

    return (
      <motion.button
        ref={ref}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className={cn(baseStyles, variants[variant], sizes[size], className)}
        disabled={isLoading || isSuccess}
        {...props}
      >
        <AnimatePresence mode="wait">
          {isLoading ? (
            <motion.div
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <Loader2 className="h-5 w-5 animate-spin" />
            </motion.div>
          ) : isSuccess ? (
            <motion.div
              key="success"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="flex items-center gap-2"
            >
              <Check className="h-5 w-5 text-white" />
            </motion.div>
          ) : (
            <motion.span
              key="content"
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-center gap-2"
            >
              {children}
            </motion.span>
          )}
        </AnimatePresence>
      </motion.button>
    );
  }
);
NexusButton.displayName = "NexusButton";
