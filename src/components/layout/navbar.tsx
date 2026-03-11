"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { AppButton } from "../ui/app-button"
import { Menu, Search } from "lucide-react"
import { useState } from "react"
import { cn } from "@/lib/utils"

export const Navbar = () => {
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = [
    { name: 'Marketplace', path: '/marketplace' },
    { name: 'Forums', path: '/forums' },
    { name: 'Premium', path: '/premium' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 h-16 z-50 flex items-center justify-center">
      <div className="w-full h-full bg-white/80 backdrop-blur-xl border-b border-black/[0.05] flex items-center justify-between px-6 md:px-12">
        <Link href="/" className="flex items-center gap-2 group">
          <span className="font-bold text-lg tracking-tighter text-black uppercase">Market Underworld</span>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <Link 
              key={item.name}
              href={item.path} 
              className={cn(
                "text-xs font-semibold uppercase tracking-widest transition-all",
                pathname === item.path ? "text-blue-600" : "text-gray-500 hover:text-black"
              )}
            >
              {item.name}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <button className="p-2 text-gray-400 hover:text-black transition-colors">
            <Search className="w-4 h-4" />
          </button>
          <Link href="/onboarding" className="hidden sm:block">
            <AppButton size="sm" variant="secondary">Join Network</AppButton>
          </Link>
          <button 
            className="md:hidden p-2 text-gray-500 hover:text-black"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            <Menu className="w-5 h-5" />
          </button>
        </div>
      </div>
    </nav>
  )
}
