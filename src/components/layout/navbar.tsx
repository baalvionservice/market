"use client"

import Link from "next/link"
import { Wallet, Bell, Search, Menu, Shield, LayoutDashboard, Terminal } from "lucide-react"
import { NexusButton } from "../ui/nexus-button"
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar"

export const Navbar = () => {
  return (
    <nav className="fixed top-8 left-6 right-6 h-16 z-40 flex items-center px-6 border border-white/10 bg-black/60 backdrop-blur-3xl font-code overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-[1px] bg-primary/20" />
      
      <Link href="/" className="flex items-center gap-3 group">
        <div className="w-8 h-8 border border-primary flex items-center justify-center font-bold text-lg text-primary shadow-[0_0_10px_rgba(34,211,238,0.3)] group-hover:bg-primary group-hover:text-black transition-all">M</div>
        <div className="flex flex-col leading-none hidden sm:flex">
          <span className="font-headline text-lg font-bold tracking-tighter uppercase italic text-white">Market</span>
          <span className="text-[8px] font-bold text-primary tracking-[0.4em] uppercase">Under_World</span>
        </div>
      </Link>

      <div className="hidden lg:flex items-center gap-8 ml-12">
        <Link href="/education" className="text-[10px] font-bold uppercase tracking-widest text-white/50 hover:text-primary transition-all">Academy.exe</Link>
        <Link href="/marketplace" className="text-[10px] font-bold uppercase tracking-widest text-white/50 hover:text-primary transition-all">Market.bin</Link>
        <Link href="/forums" className="text-[10px] font-bold uppercase tracking-widest text-white/50 hover:text-primary transition-all">Intel.log</Link>
        <Link href="/admin" className="text-[10px] font-bold uppercase tracking-widest text-secondary hover:opacity-80 transition-all flex items-center gap-1.5 border-l border-white/10 pl-8">
          <Terminal className="w-3 h-3" /> Terminal
        </Link>
      </div>

      <div className="ml-auto flex items-center gap-6">
        <div className="hidden md:flex items-center bg-white/5 border border-white/10 px-3 py-1.5 gap-3 focus-within:border-primary/50 transition-all">
          <Search className="w-3 h-3 text-white/40" />
          <input className="bg-transparent border-none outline-none text-[10px] w-32 font-bold placeholder:text-white/20 uppercase" placeholder="Search Node..." />
        </div>
        
        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center gap-2 bg-secondary/5 px-3 py-1 border border-secondary/20 group cursor-pointer hover:bg-secondary/10 transition-all">
            <Wallet className="w-3 h-3 text-secondary" />
            <span className="text-[10px] font-bold text-secondary">4.28 BTC</span>
          </div>
          
          <div className="h-8 w-8 relative cursor-pointer border border-white/20 group hover:border-primary transition-all">
            <Avatar className="h-full w-full rounded-none">
              <AvatarImage src="https://picsum.photos/seed/hacker/100/100" className="grayscale contrast-125" />
              <AvatarFallback className="rounded-none bg-black text-[10px]">OP</AvatarFallback>
            </Avatar>
            <div className="absolute -bottom-1 -right-1 w-2 h-2 bg-secondary border border-black" />
          </div>
          
          <NexusButton variant="icon" className="lg:hidden border-none p-0">
            <Menu className="w-5 h-5" />
          </NexusButton>
        </div>
      </div>
    </nav>
  )
}