"use client"

import Link from "next/link"
import { Wallet, Bell, Search, Menu, Shield, LayoutDashboard, Terminal, Activity } from "lucide-react"
import { NexusButton } from "../ui/nexus-button"
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar"
import { usePathname } from "next/navigation"

export const Navbar = () => {
  const pathname = usePathname();

  return (
    <nav className="fixed top-8 left-6 right-6 h-20 z-[60] flex items-center px-10 border border-white/10 bg-black/80 backdrop-blur-3xl font-code overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
      <div className="absolute top-0 left-0 w-full h-[1px] bg-primary/30" />
      <div className="absolute inset-0 grid-bg-dense opacity-[0.05] pointer-events-none" />
      
      <Link href="/" className="flex items-center gap-4 group">
        <div className="w-10 h-10 border-2 border-primary flex items-center justify-center font-bold text-xl text-primary shadow-[0_0_15px_rgba(34,197,94,0.3)] group-hover:bg-primary group-hover:text-black transition-all">M</div>
        <div className="flex flex-col leading-none hidden sm:flex">
          <span className="font-headline text-2xl font-bold tracking-tighter uppercase italic text-white">Market</span>
          <span className="text-[9px] font-bold text-primary tracking-[0.5em] uppercase">Under_World</span>
        </div>
      </Link>

      <div className="hidden lg:flex items-center gap-12 ml-16">
        {[
          { name: 'Academy.exe', path: '/education' },
          { name: 'Market.bin', path: '/marketplace' },
          { name: 'Intel.log', path: '/forums' },
        ].map((item) => (
          <Link 
            key={item.path}
            href={item.path} 
            className={`text-[10px] font-bold uppercase tracking-widest transition-all relative py-2 ${
              pathname === item.path ? 'text-primary' : 'text-white/40 hover:text-white'
            }`}
          >
            {item.name}
            {pathname === item.path && (
              <motion.div 
                layoutId="nav-active"
                className="absolute -bottom-1 left-0 right-0 h-[2px] bg-primary shadow-[0_0_10px_#22c55e]"
              />
            )}
          </Link>
        ))}
        <Link 
          href="/admin" 
          className={`text-[10px] font-bold uppercase tracking-widest flex items-center gap-2 border-l border-white/10 pl-12 transition-all ${
            pathname === '/admin' ? 'text-secondary' : 'text-secondary/60 hover:text-secondary'
          }`}
        >
          <Activity className="w-3.5 h-3.5" /> Terminal_SOC
        </Link>
      </div>

      <div className="ml-auto flex items-center gap-8">
        <div className="hidden md:flex items-center bg-black/40 border border-white/10 px-4 py-2 gap-4 focus-within:border-primary/50 transition-all">
          <Search className="w-3.5 h-3.5 text-white/30" />
          <input className="bg-transparent border-none outline-none text-[10px] w-36 font-bold placeholder:text-white/20 uppercase tracking-widest" placeholder="Scan_Node..." />
        </div>
        
        <div className="flex items-center gap-5">
          <div className="hidden sm:flex items-center gap-3 bg-primary/5 px-4 py-1.5 border border-primary/20 group cursor-pointer hover:bg-primary/10 transition-all">
            <Wallet className="w-3.5 h-3.5 text-primary" />
            <span className="text-[10px] font-bold text-primary tracking-widest">4.288 BTC</span>
          </div>
          
          <div className="h-10 w-10 relative cursor-pointer border border-white/10 group hover:border-primary transition-all">
            <Avatar className="h-full w-full rounded-none">
              <AvatarImage src="https://picsum.photos/seed/operator/200/200" className="grayscale contrast-150 saturate-0" />
              <AvatarFallback className="rounded-none bg-black text-[10px] text-primary">ADM</AvatarFallback>
            </Avatar>
            <div className="absolute -bottom-1 -right-1 w-2.5 h-2.5 bg-primary border border-black animate-pulse" />
          </div>
          
          <NexusButton variant="icon" className="lg:hidden">
            <Menu className="w-6 h-6" />
          </NexusButton>
        </div>
      </div>
    </nav>
  )
}

import { motion } from "framer-motion"