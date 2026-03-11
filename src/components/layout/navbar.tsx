"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { NexusButton } from "../ui/nexus-button"
import { LayoutDashboard, ShoppingBag, BookOpen, MessageSquare, Menu } from "lucide-react"
import { useState } from "react"
import { cn } from "@/lib/utils"

export const Navbar = () => {
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = [
    { name: 'Marketplace', path: '/marketplace', icon: ShoppingBag },
    { name: 'Forums', path: '/forums', icon: BookOpen },
    { name: 'Premium', path: '/premium', icon: LayoutDashboard },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 h-20 z-50 px-6 flex items-center justify-center pointer-events-none">
      <div className="container max-w-7xl h-14 nexus-glass rounded-full px-6 flex items-center justify-between pointer-events-auto shadow-2xl">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 rounded-lg nexus-gradient-bg flex items-center justify-center text-white font-bold">MU</div>
          <span className="font-bold text-lg tracking-tight nexus-gradient-text uppercase hidden sm:block text-white">Market Underworld</span>
        </Link>

        <div className="hidden md:flex items-center gap-1">
          {navItems.map((item) => (
            <Link 
              key={item.name}
              href={item.path} 
              className={cn(
                "px-4 py-2 rounded-full text-xs font-bold uppercase tracking-widest transition-all",
                pathname === item.path ? "text-white nexus-gradient-bg" : "text-muted-foreground hover:text-white"
              )}
            >
              {item.name}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <Link href="/onboarding" className="hidden sm:block">
            <NexusButton size="sm" variant="ghost">Join Network</NexusButton>
          </Link>
          <button 
            className="md:hidden p-2 text-muted-foreground hover:text-white"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </div>
    </nav>
  )
}
