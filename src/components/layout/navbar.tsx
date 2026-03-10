"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { 
  LayoutDashboard, 
  ShoppingBag, 
  BookOpen, 
  MessageSquare, 
  Menu, 
  ShoppingCart,
  Search,
  ChevronDown
} from "lucide-react"
import { NexusButton } from "../ui/nexus-button"
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar"
import { NexusBadge } from "../ui/nexus-card"
import { motion, AnimatePresence } from "framer-motion"
import { useState } from "react"

const NAV_ITEMS = [
  { name: 'Marketplace', path: '/marketplace', icon: ShoppingBag },
  { name: 'Academy', path: '/education', icon: BookOpen },
  { name: 'Intel', path: '/forums', icon: MessageSquare },
];

export const Navbar = ({ isForum, isMarketplace }: { isForum?: boolean, isMarketplace?: boolean }) => {
  const pathname = usePathname();
  const isStudentDashboard = pathname.startsWith('/student/dashboard');
  const [cartCount, setCartCount] = useState(3);

  return (
    <nav className="fixed top-0 left-0 right-0 h-20 bg-[#0A0A0F]/80 backdrop-blur-2xl z-[100] px-8 border-b border-white/5">
      <div className="container mx-auto max-w-7xl h-full flex items-center justify-between gap-8">
        {/* Brand */}
        <Link href="/" className="flex items-center gap-3 group shrink-0">
          <div className="w-10 h-10 rounded-xl nexus-gradient-bg flex items-center justify-center text-white shadow-lg shadow-blue-500/20 group-hover:scale-105 transition-transform">
            <span className="font-bold text-[14px]">NX</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="font-bold text-[20px] tracking-tight text-white hidden sm:block uppercase">NEXUS</span>
            {isForum && (
              <NexusBadge variant="info" className="bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 text-[9px] px-2 py-0.5 uppercase">
                Intel
              </NexusBadge>
            )}
            {isMarketplace && (
              <NexusBadge variant="success" className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-[9px] px-2 py-0.5 uppercase">
                Market
              </NexusBadge>
            )}
          </div>
        </Link>

        {/* Search Bar - Marketplace exclusive */}
        {isMarketplace && (
          <div className="hidden md:flex flex-1 max-w-xl relative group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 group-focus-within:text-emerald-400 transition-colors" />
            <input 
              type="text"
              placeholder="Search products, stores, flights..."
              className="w-full bg-white/5 border border-white/10 h-11 rounded-xl pl-11 pr-4 text-sm text-white placeholder:text-gray-600 outline-none focus:border-emerald-500/50 transition-all"
            />
          </div>
        )}

        {/* Nav Items */}
        <div className="hidden lg:flex items-center gap-2">
          {NAV_ITEMS.map((item) => (
            <Link 
              key={item.name}
              href={item.path} 
              className={`px-5 py-2 rounded-full text-[12px] font-bold uppercase tracking-widest transition-all ${
                pathname === item.path 
                ? (isMarketplace ? 'text-emerald-400 bg-emerald-500/10' : 'text-blue-400 bg-blue-500/10')
                : 'text-gray-500 hover:text-white hover:bg-white/5'
              }`}
            >
              {item.name}
            </Link>
          ))}
        </div>

        {/* User Actions */}
        <div className="flex items-center gap-4 shrink-0">
          {isMarketplace && (
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="relative p-2.5 text-gray-400 hover:text-emerald-400 transition-colors"
            >
              <ShoppingCart className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-5 h-5 bg-emerald-500 text-[#0A0A0F] text-[10px] font-bold flex items-center justify-center rounded-full border-2 border-[#0A0A0F]">
                  {cartCount}
                </span>
              )}
            </motion.button>
          )}

          <Link href="/student/dashboard">
            <NexusButton variant="ghost" size="sm" className={`font-bold hidden md:flex h-10 px-6 border border-white/5 ${isStudentDashboard ? 'text-blue-400 bg-blue-500/10' : 'text-gray-500'}`}>
              <LayoutDashboard className="w-4 h-4 mr-2" /> {isStudentDashboard ? 'Dashboard' : 'Portal'}
            </NexusButton>
          </Link>
          
          <div className="h-10 w-10 rounded-full overflow-hidden border border-white/10 cursor-pointer hover:border-blue-500 transition-colors">
            <Link href="/student/dashboard">
              <Avatar className="h-full w-full">
                <AvatarImage src="https://picsum.photos/seed/aryan/200/200" />
                <AvatarFallback>AM</AvatarFallback>
              </Avatar>
            </Link>
          </div>

          <button className="lg:hidden p-2 text-gray-500">
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </div>
    </nav>
  )
}
