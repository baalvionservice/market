"use client"

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Menu, X, ShieldCheck, MapPin, ShieldAlert } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useIdentity } from '@/context/identity-context';

const NAV_ITEMS = [
  { name: 'Marketplace', path: '/marketplace' },
  { name: 'Live Sessions', path: '/live-sessions' },
  { name: 'Forum', path: '/forum' },
  { name: 'About', path: '/about' },
];

export const Navbar = () => {
  const pathname = usePathname();
  const { identity, isLoading } = useIdentity();
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  // Hide Navbar inside dashboards
  const isDashboard = pathname.startsWith('/admin') || 
                      pathname.startsWith('/teacher-dashboard') || 
                      pathname.startsWith('/seller-dashboard') || 
                      pathname.startsWith('/student-dashboard');

  if (isDashboard) return null;

  return (
    <nav className="fixed top-8 left-0 right-0 h-14 z-[1000] bg-[#0B0C0F] border-b border-[#252A33]">
      <div className="max-w-[1440px] mx-auto h-full flex items-center justify-between px-6">
        <Link href="/" className="flex items-center gap-3 select-none" aria-label="Market Underworld Home">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#39FF14] to-[#3B82F6] flex items-center justify-center text-black font-bold text-[14px]">MU</div>
          <div className="flex items-center text-[15px] tracking-tight leading-none font-display uppercase italic">
            <span className="text-white font-normal">Market</span>
            <span className="text-brand-green font-bold ml-1">Underworld</span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-2">
          {NAV_ITEMS.map((item) => (
            <Link 
              key={item.name}
              href={item.path} 
              className={cn(
                "relative px-4 py-2 text-[12px] font-bold uppercase tracking-widest transition-colors min-h-[44px] flex items-center",
                pathname === item.path ? "text-brand-green" : "text-text-muted hover:text-white"
              )}
            >
              {item.name}
            </Link>
          ))}
          <Link href="/demo-access" className="px-4 py-2 text-[12px] font-bold uppercase tracking-widest text-semantic-warning hover:text-white min-h-[44px] flex items-center">
            Demo Access
          </Link>
        </div>

        <div className="flex items-center gap-4">
          <div className="hidden lg:flex items-center gap-3 px-4 py-1.5 bg-brand-surface rounded border border-brand-border">
            {isLoading ? (
              <span className="text-[9px] font-bold text-brand-green uppercase tracking-widest animate-pulse">Detecting Node...</span>
            ) : (
              <div className="flex items-center gap-3">
                <MapPin className="w-3 h-3 text-brand-green" />
                <span className="text-[9px] font-bold text-white uppercase tracking-widest">{identity?.regionId}: {identity?.countryCode}</span>
              </div>
            )}
          </div>

          <Link href="/auth/signin">
            <button className="px-4 py-1.5 rounded bg-white/5 border border-white/10 text-[11px] font-bold uppercase tracking-widest hover:bg-white/10 transition-all min-h-[44px] min-w-[80px]">
              Sign In
            </button>
          </Link>
          
          <button 
            className="md:hidden p-2 text-text-muted min-h-[44px] min-w-[44px] flex items-center justify-center" 
            onClick={() => setIsMobileOpen(true)}
            aria-label="Open Menu"
          >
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
            className="fixed inset-0 z-[2000] bg-[#0B0C0F] p-8 flex flex-col"
          >
            <div className="flex justify-between items-center mb-16">
              <div className="w-10 h-10 rounded-lg bg-brand-green flex items-center justify-center text-black font-bold">MU</div>
              <button 
                onClick={() => setIsMobileOpen(false)}
                className="min-h-[44px] min-w-[44px] flex items-center justify-center"
                aria-label="Close Menu"
              >
                <X className="w-8 h-8 text-text-muted" />
              </button>
            </div>
            <div className="flex flex-col gap-8">
              {NAV_ITEMS.map((item) => (
                <Link key={item.name} href={item.path} onClick={() => setIsMobileOpen(false)} className="text-3xl font-bold uppercase italic hover:text-brand-green transition-colors py-2">
                  {item.name}
                </Link>
              ))}
              <Link href="/demo-access" onClick={() => setIsMobileOpen(false)} className="text-3xl font-bold uppercase italic text-semantic-warning py-2">
                Demo Access
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};
