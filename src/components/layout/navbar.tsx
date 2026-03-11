"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { AppButton } from "../ui/app-button"
import { Search, Menu, Wallet } from "lucide-react"
import { useState } from "react"
import { cn } from "@/lib/utils"
import { motion, AnimatePresence } from "framer-motion"

const NAV_ITEMS = [
  { name: 'Learn', path: '/education' },
  { name: 'Trade', path: '/marketplace' },
  { name: 'Community', path: '/forums' },
  { name: 'Markets', path: '/stats' },
];

export const Navbar = () => {
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <nav className="fixed top-8 left-0 right-0 h-14 z-[1000] flex items-center justify-center bg-[hsl(var(--bg-base))] border-b border-[hsl(var(--bg-border))]">
      <div className="w-full h-full max-w-[1440px] flex items-center justify-between px-6 md:px-8">
        <Link href="/" className="flex items-center gap-3 group">
          <LogoIcon className="w-7 h-7 text-[hsl(var(--green-neon))]" />
          <div className="flex items-center text-[15px]">
            <span className="text-white font-normal">Market</span>
            <span className="text-[hsl(var(--green-neon))] font-bold ml-1">Underworld</span>
          </div>
        </Link>

        <div className="hidden md:flex items-center gap-2">
          {NAV_ITEMS.map((item) => (
            <Link 
              key={item.name}
              href={item.path} 
              className={cn(
                "relative px-4 py-2 text-sm font-medium transition-colors",
                pathname.startsWith(item.path) ? "text-[hsl(var(--green-neon))]" : "text-[hsl(var(--text-muted))] hover:text-white"
              )}
            >
              {item.name}
              {pathname.startsWith(item.path) && (
                <motion.div 
                  layoutId="nav-dot"
                  className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-[hsl(var(--green-neon))]"
                />
              )}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <button className="p-2 text-[hsl(var(--text-muted))] hover:text-white transition-colors">
            <Search className="w-5 h-5" />
          </button>
          
          <div className="hidden md:flex items-center gap-2 bg-[hsl(var(--bg-surface))] border border-[hsl(var(--bg-border))] rounded-full px-3 py-1.5 hover:border-[hsl(var(--green-neon))] transition-all cursor-pointer">
            <div className="w-2 h-2 rounded-full bg-[hsl(var(--green-neon))] shadow-[0_0_8px_rgba(57,255,20,0.5)]" />
            <span className="font-mono text-[13px] text-white">0.842 ETH</span>
          </div>

          <div className="w-8 h-8 rounded-[6px] bg-[hsl(var(--bg-elevated))] border border-[hsl(var(--bg-border))] overflow-hidden cursor-pointer hover:border-[hsl(var(--green-neon))] transition-all">
            <img src="https://picsum.photos/seed/aryan/100/100" className="w-full h-full object-cover" alt="Profile" />
          </div>

          <button 
            className="md:hidden p-2 text-[hsl(var(--text-muted))] hover:text-white"
            onClick={() => setIsMobileMenuOpen(true)}
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.3 }}
            className="fixed inset-0 z-[2000] bg-[hsl(var(--bg-base))] p-8 flex flex-col"
          >
            <div className="flex justify-between items-center mb-12">
              <Link href="/" onClick={() => setIsMobileMenuOpen(false)}>
                <LogoIcon className="w-8 h-8 text-[hsl(var(--green-neon))]" />
              </Link>
              <button onClick={() => setIsMobileMenuOpen(false)} className="text-white text-3xl">&times;</button>
            </div>

            <div className="flex flex-col gap-8">
              {NAV_ITEMS.map((item) => (
                <Link 
                  key={item.name} 
                  href={item.path} 
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-4xl font-bold text-white hover:text-[hsl(var(--green-neon))] transition-colors"
                >
                  {item.name}
                </Link>
              ))}
              <div className="h-px bg-[hsl(var(--bg-border))] my-4" />
              <Link href="/student/dashboard" onClick={() => setIsMobileMenuOpen(false)} className="text-xl font-bold text-[hsl(var(--text-secondary))]">My Account</Link>
              <Link href="/onboarding" onClick={() => setIsMobileMenuOpen(false)} className="text-xl font-bold text-[hsl(var(--green-neon))]">Sign Out</Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}

function LogoIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M50 10L70 35H30L50 10Z" fill="currentColor" />
      <path d="M20 40H80L75 75H25L20 40Z" fill="currentColor" />
      <rect x="25" y="75" width="10" height="15" rx="2" fill="#A0A0A0" />
      <rect x="65" y="75" width="10" height="15" rx="2" fill="#A0A0A0" />
    </svg>
  )
}
