
"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { 
  LayoutDashboard, 
  ShoppingBag, 
  BookOpen, 
  MessageSquare, 
  Menu, 
  Search,
  X,
  Wallet,
  Sparkles,
  Gift,
  Users
} from "lucide-react"
import { NexusButton } from "../ui/nexus-button"
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar"
import { NexusBadge } from "../ui/nexus-card"
import { motion, AnimatePresence } from "framer-motion"
import { useState, useEffect } from "react"
import { cn } from "@/lib/utils"

const NAV_ITEMS = [
  { name: 'Marketplace', path: '/marketplace', icon: ShoppingBag },
  { name: 'Academy', path: '/education', icon: BookOpen },
  { name: 'Intel', path: '/forums', icon: MessageSquare },
  { name: 'Premium', path: '/subscriptions', icon: Sparkles },
];

export const Navbar = ({ isForum, isMarketplace, isMatch }: { isForum?: boolean, isMarketplace?: boolean, isMatch?: boolean }) => {
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={cn(
      "fixed top-8 left-0 right-0 h-20 z-[100] px-4 transition-all duration-300",
      scrolled ? "top-4" : "top-8"
    )}>
      <div className="container mx-auto max-w-7xl h-full flex items-center justify-between gap-8 px-8 nexus-glass rounded-full border border-white/5 shadow-2xl">
        {/* Brand */}
        <Link href="/" className="flex items-center gap-3 group shrink-0">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#6C63FF] to-[#00D4FF] flex items-center justify-center text-white shadow-lg shadow-[#6C63FF]/20 group-hover:scale-105 transition-transform">
            <span className="font-bold text-[14px]">NX</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="font-bold text-[20px] tracking-tighter text-white hidden sm:block uppercase">NEXUS</span>
            {isForum && <NexusBadge variant="info" className="text-[9px] px-2 py-0.5">Intel</NexusBadge>}
            {isMarketplace && <NexusBadge variant="success" className="text-[9px] px-2 py-0.5">Market</NexusBadge>}
            {(isMatch || pathname.startsWith('/match')) && (
              <NexusBadge variant="info" className="text-[9px] px-2 py-0.5 bg-gradient-to-r from-purple-500 to-cyan-500 border-none text-white">
                AI Match ✨
              </NexusBadge>
            )}
          </div>
        </Link>

        {/* Desktop Nav Items */}
        <div className="hidden lg:flex items-center gap-1 bg-white/5 p-1 rounded-full border border-white/5">
          {NAV_ITEMS.map((item) => (
            <Link 
              key={item.name}
              href={item.path} 
              className={cn(
                "relative px-6 py-2.5 rounded-full text-[11px] font-bold uppercase tracking-widest transition-all",
                pathname === item.path 
                ? "text-white bg-[#6C63FF]/20"
                : "text-[#5A5A7A] hover:text-white"
              )}
            >
              {item.name}
              {pathname === item.path && (
                <motion.div layoutId="nav-pill" className="absolute inset-0 bg-white/5 rounded-full z-[-1]" />
              )}
            </Link>
          ))}
        </div>

        {/* User Actions */}
        <div className="flex items-center gap-4 shrink-0">
          <button 
            onClick={() => window.dispatchEvent(new CustomEvent('open-global-search'))}
            className="p-2.5 text-[#5A5A7A] hover:text-[#00D4FF] transition-colors"
          >
            <Search className="w-5 h-5" />
          </button>

          <div className="hidden md:flex items-center gap-3 bg-black/40 px-4 py-2 rounded-xl border border-white/5">
            <Wallet className="w-4 h-4 text-emerald-400" />
            <span className="text-[11px] font-mono font-bold text-white">0.842 ETH</span>
          </div>

          <div className="hidden xl:flex items-center gap-2 border-l border-white/10 pl-4">
            <Link href="/gift-cards" className="p-2.5 text-gray-500 hover:text-amber-500 transition-colors" title="Gift Cards">
              <Gift className="w-5 h-5" />
            </Link>
            <Link href="/referrals" className="p-2.5 text-gray-500 hover:text-cyan-400 transition-colors" title="Referrals">
              <Users className="w-5 h-5" />
            </Link>
          </div>

          <Link href="/student/dashboard" className="hidden lg:block">
            <NexusButton variant="ghost" size="sm" className="h-10 border border-white/5">
              Dashboard
            </NexusButton>
          </Link>
          
          <Avatar className="h-10 w-10 border border-white/10 cursor-pointer hover:border-[#6C63FF] transition-colors">
            <AvatarImage src="https://picsum.photos/seed/aryan/200/200" />
            <AvatarFallback>AM</AvatarFallback>
          </Avatar>

          <button 
            className="lg:hidden p-2 text-[#5A5A7A] hover:text-white"
            onClick={() => setIsMobileMenuOpen(true)}
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-[200] bg-[#0A0A0F]/95 backdrop-blur-xl p-8 lg:hidden"
          >
            <div className="flex justify-between items-center mb-16">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#6C63FF] to-[#00D4FF] flex items-center justify-center text-white">NX</div>
                <span className="font-bold text-white uppercase tracking-tight">NEXUS</span>
              </div>
              <button onClick={() => setIsMobileMenuOpen(false)} className="p-2 text-[#5A5A7A] hover:text-white">
                <X className="w-8 h-8" />
              </button>
            </div>

            <div className="space-y-8">
              {NAV_ITEMS.map((item) => (
                <Link 
                  key={item.name} 
                  href={item.path} 
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center gap-6 text-3xl font-bold text-white hover:text-[#00D4FF] transition-colors"
                >
                  <item.icon className="w-8 h-8 text-[#6C63FF]" />
                  {item.name}
                </Link>
              ))}
              <div className="flex gap-4 pt-8 border-t border-white/10">
                <Link href="/gift-cards" className="flex-1 p-4 rounded-2xl bg-white/5 text-center" onClick={() => setIsMobileMenuOpen(false)}>
                  <Gift className="w-6 h-6 mx-auto mb-2 text-amber-500" />
                  <span className="text-xs font-bold uppercase tracking-widest">Gifts</span>
                </Link>
                <Link href="/referrals" className="flex-1 p-4 rounded-2xl bg-white/5 text-center" onClick={() => setIsMobileMenuOpen(false)}>
                  <Users className="w-6 h-6 mx-auto mb-2 text-cyan-400" />
                  <span className="text-xs font-bold uppercase tracking-widest">Refer</span>
                </Link>
              </div>
              <div className="pt-8">
                <Link href="/student/dashboard" className="flex items-center gap-6 text-xl font-bold text-[#A0A0B8]" onClick={() => setIsMobileMenuOpen(false)}>
                  <LayoutDashboard className="w-6 h-6" /> Student Portal
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}
