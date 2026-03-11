/**
 * @fileOverview Primary navigation for Market Underworld.
 */

"use client"

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Menu, X, Wallet } from 'lucide-react';
import { Logo } from '@/components/ui/Logo';
import { cn } from '@/lib/utils';

const NAV_ITEMS = [
  { name: 'Learn', path: '/education' },
  { name: 'Trade', path: '/marketplace' },
  { name: 'Community', path: '/forums' },
  { name: 'Markets', path: '/stats' },
];

export const Navbar = () => {
  const pathname = usePathname();
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  return (
    <nav className="fixed top-8 left-0 right-0 h-14 z-[1000] bg-brand-base border-b border-brand-border">
      <div className="max-w-[1440px] mx-auto h-full flex items-center justify-between px-6">
        {/* Left: Brand */}
        <Link href="/">
          <Logo size={28} />
        </Link>

        {/* Center: Navigation */}
        <div className="hidden md:flex items-center gap-2">
          {NAV_ITEMS.map((item) => (
            <Link 
              key={item.name}
              href={item.path} 
              className={cn(
                "relative px-4 py-2 text-[14px] font-medium transition-colors",
                pathname.startsWith(item.path) ? "text-brand-green" : "text-text-muted hover:text-text-primary"
              )}
            >
              {item.name}
              {pathname.startsWith(item.path) && (
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-brand-green" />
              )}
            </Link>
          ))}
        </div>

        {/* Right: Actions */}
        <div className="flex items-center gap-4">
          <button className="p-2 text-text-muted hover:text-text-primary transition-colors">
            <Search className="w-5 h-5" />
          </button>
          
          <div className="hidden md:flex items-center gap-2 bg-brand-surface border border-brand-border rounded-full px-3 py-1.5 hover:border-brand-green transition-all cursor-pointer">
            <div className="w-2 h-2 rounded-full bg-brand-green shadow-[0_0_8px_rgba(57,255,20,0.5)]" />
            <span className="font-mono text-[13px] text-white">0.842 ETH</span>
          </div>

          <div className="w-8 h-8 rounded-sm bg-brand-elevated border border-brand-border overflow-hidden cursor-pointer hover:border-brand-green transition-all">
            <img src="https://picsum.photos/seed/aryan/100/100" className="w-full h-full object-cover" alt="Account" />
          </div>

          <button className="md:hidden p-2 text-text-muted hover:text-text-primary" onClick={() => setIsMobileOpen(true)}>
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileOpen && (
          <motion.div 
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.2 }}
            className="fixed inset-0 z-[2000] bg-brand-base p-8 flex flex-col"
          >
            <div className="flex justify-between items-center mb-16">
              <Logo size={32} />
              <button onClick={() => setIsMobileOpen(false)}><X className="w-8 h-8 text-text-muted" /></button>
            </div>

            <div className="flex flex-col gap-10">
              {NAV_ITEMS.map((item) => (
                <Link key={item.name} href={item.path} onClick={() => setIsMobileOpen(false)} className="text-4xl font-bold font-display hover:text-brand-green transition-colors">
                  {item.name}
                </Link>
              ))}
              <div className="h-px bg-brand-border my-4" />
              <button className="text-2xl font-bold text-brand-green text-left">Sign Out</button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};
