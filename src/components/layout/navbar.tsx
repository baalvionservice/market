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
    <nav className="fixed top-0 left-0 right-0 h-20 z-[60] border-b border-white/5 bg-background/60 backdrop-blur-xl flex items-center px-10">
      <Link href="/" className="flex items-center gap-3 mr-16">
        <div className="w-9 h-9 rounded-xl bg-white flex items-center justify-center font-bold text-lg text-black">M</div>
        <div className="flex flex-col leading-tight hidden sm:flex">
          <span className="font-headline font-bold text-lg tracking-tight">Market Under World</span>
        </div>
      </Link>

      <div className="hidden lg:flex items-center gap-10 h-full">
        {[
          { name: 'Marketplace', path: '/marketplace' },
          { name: 'Academy', path: '/education' },
          { name: 'Intel', path: '/forums' },
        ].map((item) => (
          <Link 
            key={item.path}
            href={item.path} 
            className={`text-[13px] font-medium transition-all relative h-full flex items-center ${
              pathname === item.path ? 'text-white' : 'text-muted-foreground hover:text-white'
            }`}
          >
            {item.name}
            {pathname === item.path && (
              <motion.div 
                layoutId="nav-active"
                className="absolute bottom-0 left-0 right-0 h-[2px] bg-white rounded-full"
              />
            )}
          </Link>
        ))}
      </div>

      <div className="ml-auto flex items-center gap-8">
        <div className="hidden md:flex items-center bg-white/5 border border-white/5 px-4 py-2 rounded-full gap-3 focus-within:border-white/20 transition-all">
          <Search className="w-4 h-4 text-muted-foreground" />
          <input className="bg-transparent border-none outline-none text-[13px] w-48 font-medium placeholder:text-muted-foreground/50" placeholder="Search..." />
        </div>
        
        <div className="flex items-center gap-6">
          <Link href="/admin">
            <NexusButton variant="outline" size="sm" className={pathname === '/admin' ? 'border-primary text-primary' : ''}>
              <Activity className="w-4 h-4 mr-2" /> Dashboard
            </NexusButton>
          </Link>
          
          <div className="h-10 w-10 relative cursor-pointer border border-white/5 rounded-full overflow-hidden hover:border-white/20 transition-all">
            <Avatar className="h-full w-full">
              <AvatarImage src="https://picsum.photos/seed/operator/200/200" />
              <AvatarFallback className="bg-muted text-[10px] text-primary">OP</AvatarFallback>
            </Avatar>
          </div>
        </div>
      </div>
    </nav>
  )
}