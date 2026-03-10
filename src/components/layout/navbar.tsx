"use client"

import Link from "next/link"
import { Search, Activity } from "lucide-react"
import { NexusButton } from "../ui/nexus-button"
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar"
import { usePathname } from "next/navigation"
import { motion } from "framer-motion"

export const Navbar = () => {
  const pathname = usePathname();

  return (
    <nav className="fixed top-0 left-0 right-0 h-20 z-[60] border-b border-white/[0.03] bg-background/60 backdrop-blur-2xl flex items-center px-8">
      <div className="container mx-auto max-w-7xl flex items-center">
        <Link href="/" className="flex items-center gap-3 mr-12">
          <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center font-bold text-sm text-black">M</div>
          <span className="font-medium text-[15px] tracking-tight hidden sm:block">Market Under World</span>
        </Link>

        <div className="hidden lg:flex items-center gap-8">
          {[
            { name: 'Marketplace', path: '/marketplace' },
            { name: 'Academy', path: '/education' },
            { name: 'Intel', path: '/forums' },
          ].map((item) => (
            <Link 
              key={item.path}
              href={item.path} 
              className={`text-[13px] font-medium transition-all relative ${
                pathname === item.path ? 'text-white' : 'text-muted-foreground hover:text-white'
              }`}
            >
              {item.name}
              {pathname === item.path && (
                <motion.div 
                  layoutId="nav-active"
                  className="absolute -bottom-2 left-0 right-0 h-[1.5px] bg-white rounded-full"
                />
              )}
            </Link>
          ))}
        </div>

        <div className="ml-auto flex items-center gap-6">
          <div className="hidden md:flex items-center bg-white/5 border border-white/5 px-4 py-1.5 rounded-full gap-3 focus-within:border-white/10 transition-all">
            <Search className="w-3.5 h-3.5 text-muted-foreground" />
            <input className="bg-transparent border-none outline-none text-[12px] w-40 font-medium placeholder:text-muted-foreground/40" placeholder="Search..." />
          </div>
          
          <div className="flex items-center gap-5">
            <Link href="/admin">
              <NexusButton variant="outline" size="sm" className={pathname === '/admin' ? 'border-white/20 text-white' : ''}>
                <Activity className="w-3.5 h-3.5 mr-2" /> Dashboard
              </NexusButton>
            </Link>
            
            <div className="h-8 w-8 relative cursor-pointer border border-white/10 rounded-full overflow-hidden hover:border-white/20 transition-all">
              <Avatar className="h-full w-full">
                <AvatarImage src="https://picsum.photos/seed/operator/200/200" />
                <AvatarFallback className="bg-muted text-[10px] text-white">OP</AvatarFallback>
              </Avatar>
            </div>
          </div>
        </div>
      </div>
    </nav>
  )
}
