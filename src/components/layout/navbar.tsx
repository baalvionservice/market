"use client"

import Link from "next/link"
import { Wallet, Bell, Search, Menu, Shield, LayoutDashboard } from "lucide-react"
import { NexusButton } from "../ui/nexus-button"
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar"

export const Navbar = () => {
  return (
    <nav className="fixed top-12 left-0 right-0 h-20 glass z-40 flex items-center px-6 md:px-12 border-white/5 backdrop-blur-2xl">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-gradient-primary rounded-xl flex items-center justify-center font-bold text-xl shadow-[0_0_20px_rgba(108,99,255,0.3)]">M</div>
        <div className="flex flex-col leading-none hidden sm:flex">
          <span className="font-headline text-xl font-bold tracking-tighter uppercase italic">Market</span>
          <span className="text-[10px] font-mono text-primary font-bold tracking-[0.3em] uppercase">Under World</span>
        </div>
      </div>

      <div className="hidden lg:flex items-center gap-10 ml-16">
        <Link href="/education" className="text-xs font-bold uppercase tracking-widest hover:text-primary transition-all">Academy</Link>
        <Link href="/marketplace" className="text-xs font-bold uppercase tracking-widest hover:text-primary transition-all">Market</Link>
        <Link href="/forums" className="text-xs font-bold uppercase tracking-widest hover:text-primary transition-all">Intel</Link>
        <Link href="/admin" className="text-xs font-bold uppercase tracking-widest text-success hover:opacity-80 transition-all flex items-center gap-2">
          <div className="w-1.5 h-1.5 rounded-full bg-success animate-pulse" />
          Terminal
        </Link>
      </div>

      <div className="ml-auto flex items-center gap-6">
        <div className="hidden md:flex items-center bg-white/[0.03] border border-white/10 rounded-full px-4 py-2 gap-3 focus-within:border-primary/50 transition-all group">
          <Search className="w-4 h-4 text-muted-foreground group-focus-within:text-primary" />
          <input className="bg-transparent border-none outline-none text-xs w-48 font-medium" placeholder="Search protocol..." />
        </div>
        
        <div className="flex items-center gap-4">
          <div className="hidden sm:flex items-center gap-2 bg-white/5 px-4 py-1.5 rounded-xl border border-white/10 group cursor-pointer hover:border-primary/30 transition-all">
            <Wallet className="w-4 h-4 text-secondary" />
            <span className="font-mono text-[10px] font-bold">4.28 BTC</span>
          </div>
          
          <div className="h-10 w-10 relative cursor-pointer hover:scale-105 transition-transform">
            <Avatar className="h-full w-full ring-2 ring-primary/20">
              <AvatarImage src="https://picsum.photos/seed/user/100/100" />
              <AvatarFallback>MUW</AvatarFallback>
            </Avatar>
            <span className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 border-2 border-[#0A0A0F] rounded-full" />
          </div>
          
          <NexusButton variant="icon" className="lg:hidden">
            <Menu className="w-6 h-6" />
          </NexusButton>
        </div>
      </div>
    </nav>
  )
}
