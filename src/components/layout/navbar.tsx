
"use client"

import Link from "next/link"
import { Wallet, Bell, Search, Menu, User, Shield } from "lucide-react"
import { NexusButton } from "../ui/nexus-button"
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar"

export const Navbar = () => {
  return (
    <nav className="fixed top-12 left-0 right-0 h-20 glass z-40 flex items-center px-6 md:px-12">
      <div className="flex items-center gap-2">
        <div className="w-10 h-10 bg-gradient-primary rounded-xl flex items-center justify-center font-bold text-xl">N</div>
        <span className="font-headline text-2xl font-bold tracking-tighter hidden sm:block">NEXUS</span>
      </div>

      <div className="hidden lg:flex items-center gap-8 ml-16">
        <Link href="/education" className="text-sm font-medium hover:text-primary transition-colors">Education</Link>
        <Link href="/marketplace" className="text-sm font-medium hover:text-primary transition-colors">Marketplace</Link>
        <Link href="/forums" className="text-sm font-medium hover:text-primary transition-colors">Forums</Link>
        <Link href="/admin" className="text-sm font-medium text-success hover:opacity-80 transition-all flex items-center gap-1.5">
          <Shield className="w-3.5 h-3.5" /> Command
        </Link>
        <Link href="/design-system" className="text-sm font-medium text-tertiary hover:opacity-80 transition-colors">System</Link>
      </div>

      <div className="ml-auto flex items-center gap-4">
        <div className="hidden md:flex items-center bg-white/5 border border-white/10 rounded-full px-4 py-2 gap-2 focus-within:border-primary/50 transition-all">
          <Search className="w-4 h-4 text-muted-foreground" />
          <input className="bg-transparent border-none outline-none text-sm w-48" placeholder="Search the Nexus..." />
        </div>
        
        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center gap-2 bg-white/5 px-3 py-1.5 rounded-lg border border-white/10">
            <Wallet className="w-4 h-4 text-secondary" />
            <span className="font-mono text-xs font-bold">4.28 BTC</span>
          </div>
          <NexusButton variant="icon" size="sm" className="hidden sm:flex">
            <Bell className="w-5 h-5" />
          </NexusButton>
          <div className="h-10 w-10 relative">
            <Avatar className="h-full w-full ring-2 ring-primary/20">
              <AvatarImage src="https://picsum.photos/seed/user/100/100" />
              <AvatarFallback>UN</AvatarFallback>
            </Avatar>
            <span className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 border-2 border-background rounded-full" />
          </div>
          <NexusButton variant="icon" className="lg:hidden">
            <Menu className="w-6 h-6" />
          </NexusButton>
        </div>
      </div>
    </nav>
  )
}
