"use client"

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Menu, X, Wallet, ShieldCheck, MapPin } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useIdentity } from '@/context/identity-context';

const NAV_ITEMS = [
  { name: 'Learn', path: '/education' },
  { name: 'Trade', path: '/marketplace' },
  { name: 'Community', path: '/forums' },
  { name: 'Markets', path: '/stats' },
];

export const Navbar = () => {
  const pathname = usePathname();
  const { identity, isLoading } = useIdentity();
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  return (
    <nav className="fixed top-8 left-0 right-0 h-14 z-[1000] bg-[#0B0C0F] border-b border-[#252A33]">
      <div className="max-w-[1440px] mx-auto h-full flex items-center justify-between px-6">
        <Link href="/" className="flex items-center gap-3 select-none">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#39FF14] to-[#3B82F6] flex items-center justify-center text-black font-bold text-[14px]">MU</div>
          <div className="flex items-center text-[15px] tracking-tight leading-none">
            <span className="text-white font-normal">Market</span>
            <span className="text-brand-green font-bold ml-1">Underworld</span>
          </div>
        </Link>

        <div className="hidden md:flex items-center gap-2">
          {NAV_ITEMS.map((item) => (
            <Link 
              key={item.name}
              href={item.path} 
              className={cn(
                "relative px-4 py-2 text-[14px] font-medium transition-colors",
                pathname.startsWith(item.path) ? "text-brand-green" : "text-text-muted hover:text-white"
              )}
            >
              {item.name}
              {pathname.startsWith(item.path) && (
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-brand-green" />
              )}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-4">
          {/* Identity Engine Monitor */}
          <div className="hidden lg:flex items-center gap-3 px-4 py-1.5 bg-brand-surface rounded border border-brand-border">
            {isLoading ? (
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-brand-green animate-pulse" />
                <span className="text-[9px] font-bold text-brand-green uppercase tracking-widest">Detecting Node...</span>
              </div>
            ) : identity ? (
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1.5">
                  <MapPin className="w-3 h-3 text-brand-green" />
                  <span className="text-[9px] font-bold text-white uppercase tracking-widest">{identity.regionId}: {identity.countryCode}</span>
                </div>
                <div className="h-3 w-px bg-brand-border" />
                <div className="flex items-center gap-1.5">
                  <ShieldCheck className="w-3 h-3 text-brand-green" />
                  <span className="text-[9px] font-bold text-text-muted uppercase tracking-widest">{identity.ip}</span>
                </div>
              </div>
            ) : null}
          </div>

          <button className="p-2 text-text-muted hover:text-white transition-colors">
            <Search className="w-5 h-5" />
          </button>
          
          <div className="hidden md:flex items-center gap-2 bg-[#111318] border border-[#252A33] rounded-full px-3 py-1.5 hover:border-brand-green transition-all cursor-pointer">
            <div className="w-2 h-2 rounded-full bg-brand-green shadow-[0_0_8px_rgba(57,255,20,0.5)]" />
            <span className="font-mono text-[13px] text-white">0.842 ETH</span>
          </div>

          <div className="w-8 h-8 rounded-sm bg-[#181B21] border border-[#252A33] overflow-hidden cursor-pointer hover:border-brand-green transition-all">
            <img src="https://picsum.photos/seed/aryan/100/100" className="w-full h-full object-cover" alt="Account" />
          </div>

          <button className="md:hidden p-2 text-text-muted hover:text-white" onClick={() => setIsMobileOpen(true)}>
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isMobileOpen && (
          <motion.div 
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.2 }}
            className="fixed inset-0 z-[2000] bg-[#0B0C0F] p-8 flex flex-col"
          >
            <div className="flex justify-between items-center mb-16">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-brand-green flex items-center justify-center text-black font-bold">MU</div>
              </div>
              <button onClick={() => setIsMobileOpen(false)}><X className="w-8 h-8 text-text-muted" /></button>
            </div>

            <div className="flex flex-col gap-10">
              {NAV_ITEMS.map((item) => (
                <Link key={item.name} href={item.path} onClick={() => setIsMobileOpen(false)} className="text-4xl font-bold hover:text-brand-green transition-colors">
                  {item.name}
                </Link>
              ))}
              <div className="h-px bg-[#252A33] my-4" />
              <button className="text-2xl font-bold text-brand-green text-left">Sign Out</button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};
