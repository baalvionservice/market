"use client"

import Link from "next/link"
import { Wallet, Bell, Search, Menu, Shield, LayoutDashboard, Terminal, Activity } from "lucide-react"
import { NexusButton } from "../ui/nexus-button"
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar"
import { usePathname } from "next/navigation"
import { motion } from "framer-motion"

export const Navbar = () => {
  const pathname = usePathname();

  return (
    <nav className="fixed top-0 left-0 right-0 h-16 z-[60] border-b border-border bg-background/80 backdrop-blur-md flex items-center px-6">
      <Link href="/" className="flex items-center gap-3 mr-12 group">
        <div className="w-8 h-8 rounded bg-primary flex items-center justify-center font-bold text-lg text-primary-foreground">M</div>
        <div className="flex flex-col leading-none hidden sm:flex">
          <span className="font-headline font-bold text-lg tracking-tight text-white">NEXUS</span>
          <span className="text-[8px] font-bold text-primary tracking-[0.2em] uppercase">Security Platform</span>
        </div>
      </Link>

      <div className="hidden lg:flex items-center gap-8 h-full">
        {[
          { name: 'Academy', path: '/education' },
          { name: 'Marketplace', path: '/marketplace' },
          { name: 'Intel Feed', path: '/forums' },
        ].map((item) => (
          <Link 
            key={item.path}
            href={item.path} 
            className={`text-[11px] font-bold uppercase tracking-wider transition-all relative h-full flex items-center px-1 ${
              pathname === item.path ? 'text-primary' : 'text-muted-foreground hover:text-white'
            }`}
          >
            {item.name}
            {pathname === item.path && (
              <motion.div 
                layoutId="nav-active"
                className="absolute bottom-0 left-0 right-0 h-[2px] bg-primary"
              />
            )}
          </Link>
        ))}
      </div>

      <div className="ml-auto flex items-center gap-6">
        <div className="hidden md:flex items-center bg-muted/50 border border-border px-3 py-1.5 rounded-md gap-2 focus-within:border-primary/50 transition-all">
          <Search className="w-3.5 h-3.5 text-muted-foreground" />
          <input className="bg-transparent border-none outline-none text-[11px] w-40 font-medium placeholder:text-muted-foreground/50 uppercase tracking-wider" placeholder="Search Infrastructure..." />
        </div>
        
        <div className="flex items-center gap-4">
          <Link href="/admin">
            <NexusButton variant="outline" size="sm" className={pathname === '/admin' ? 'border-primary text-primary' : ''}>
              <Activity className="w-3.5 h-3.5 mr-2" /> Command
            </NexusButton>
          </Link>
          
          <div className="h-8 w-8 relative cursor-pointer border border-border rounded-md overflow-hidden group hover:border-primary transition-all">
            <Avatar className="h-full w-full rounded-none">
              <AvatarImage src="https://picsum.photos/seed/operator/200/200" />
              <AvatarFallback className="rounded-none bg-muted text-[10px] text-primary">OP</AvatarFallback>
            </Avatar>
            <div className="absolute bottom-0 right-0 w-2 h-2 bg-primary border border-background rounded-full" />
          </div>
          
          <button className="lg:hidden p-2 text-muted-foreground">
            <Menu className="w-5 h-5" />
          </button>
        </div>
      </div>
    </nav>
  )
}