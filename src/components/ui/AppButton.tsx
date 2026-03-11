/**
 * @fileOverview Rebranded primary and secondary buttons for Market Underworld.
 */

"use client"

import * as React from "react"
import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

interface AppButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger' | 'vip';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  isLoading?: boolean;
}

const VARIANT_CLASSES = {
  primary: "btn-primary",
  secondary: "btn-secondary",
  ghost: "bg-transparent text-text-muted hover:text-text-primary",
  danger: "bg-transparent border border-semantic-error text-semantic-error hover:bg-semantic-error/10",
  vip: "bg-semantic-warning text-brand-void font-bold shadow-lg shadow-semantic-warning/20",
};

const SIZE_CLASSES = {
  sm: "h-8 px-4 text-[13px]",
  md: "h-11 px-6 text-[14px]",
  lg: "h-[52px] px-8 text-[15px]",
  xl: "h-[60px] px-10 text-[16px]",
};

export const AppButton = React.forwardRef<HTMLButtonElement, AppButtonProps>(
  ({ className, variant = 'primary', size = 'md', isLoading, children, ...props }, ref) => {
    return (
      <motion.button
        ref={ref}
        whileTap={{ scale: 0.98 }}
        className={cn(
          "inline-flex items-center justify-center rounded-md font-medium outline-none disabled:opacity-50",
          VARIANT_CLASSES[variant],
          SIZE_CLASSES[size],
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

AppButton.displayName = "AppButton";
