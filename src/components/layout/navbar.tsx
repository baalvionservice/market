"use client"

import Link from "next/link"
import { Activity } from "lucide-react"
import { NexusButton } from "../ui/nexus-button"
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar"
import { usePathname } from "next/navigation"
import { motion } from "framer-motion"

export const Navbar = () => {
  const pathname = usePathname();

  return (
    <nav className="fixed top-0 left-0 right-0 h-16 z-[60] border-b border-white/[0.04] bg-background/80 backdrop-blur-xl flex items-center px-8">
      <div className="container mx-auto max-w-7xl flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3">
          <div className="w-6 h-6 rounded bg-primary flex items-center justify-center font-bold text-[10px] text-white">MW</div>
          <span className="font-medium text-[15px] tracking-tight hidden sm:block text-white/90">Market Under World</span>
        </Link>

        <div className="hidden lg:flex items-center gap-10">
          {[
            { name: 'Marketplace', path: '/marketplace' },
            { name: 'Academy', path: '/education' },
            { name: 'Intel', path: '/forums' },
          ].map((item) => (
            <Link 
              key={item.path}
              href={item.path} 
              className={`text-[13px] font-medium transition-colors relative ${
                pathname === item.path ? 'text-white' : 'text-muted-foreground hover:text-white'
              }`}
            >
              {item.name}
              {pathname === item.path && (
                <motion.div 
                  layoutId="nav-active"
                  className="absolute -bottom-1.5 left-0 right-0 h-[2px] bg-primary rounded-full"
                />
              )}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-6">
          <Link href="/admin">
            <NexusButton variant="ghost" size="sm" className={`hidden md:flex text-xs ${pathname === '/admin' ? 'text-white' : ''}`}>
              <Activity className="w-3.5 h-3.5 mr-2" /> Dashboard
            </NexusButton>
          </Link>
          
          <div className="h-8 w-8 rounded-full overflow-hidden border border-white/10 cursor-pointer hover:border-white/20 transition-colors">
            <Avatar className="h-full w-full">
              <AvatarImage src="https://picsum.photos/seed/operator/200/200" />
              <AvatarFallback className="bg-muted text-[10px] text-white">OP</AvatarFallback>
            </Avatar>
          </div>
        </div>
      </div>
    </nav>
  )
}