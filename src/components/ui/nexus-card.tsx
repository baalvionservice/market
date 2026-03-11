
"use client"

import * as React from "react"
import { cn } from "@/lib/utils"
import { motion } from "framer-motion"

interface NexusCardProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

export const NexusCard = ({ children, className, delay = 0 }: NexusCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      className={cn(
        "bg-card border border-white/5 rounded-2xl p-6 hover:border-primary/30 transition-all group",
        className
      )}
    >
      {children}
    </motion.div>
  );
};
