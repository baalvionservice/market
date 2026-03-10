"use client"

import Link from "next/link"
import { LayoutDashboard } from "lucide-react"
import { NexusButton } from "../ui/nexus-button"
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar"
import { usePathname } from "next/navigation"
import { motion } from "framer-motion"

export const Navbar = () => {
  const pathname = usePathname();

  return (
    <nav className="fixed top-0 left-0 right-0 h-20 z-[60] border-b border-gray-200/50 bg-white/70 backdrop-blur-2xl flex items-center px-8">
      <div className="container mx-auto max-w-7xl flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center font-bold text-[12px] text-white shadow-lg shadow-blue-500/20">MW</div>
          <span className="font-semibold text-[17px] tracking-tight hidden sm:block text-gray-900">Market Under World</span>
        </Link>

        <div className="hidden lg:flex items-center gap-10">
          {[
            { name: 'Marketplace', path: '/marketplace' },
            { name: 'Education', path: '/education' },
            { name: 'Intel', path: '/forums' },
          ].map((item) => (
            <Link 
              key={item.path}
              href={item.path} 
              className={`text-[14px] font-medium transition-colors relative ${
                pathname === item.path ? 'text-blue-600' : 'text-gray-500 hover:text-gray-900'
              }`}
            >
              {item.name}
              {pathname === item.path && (
                <motion.div 
                  layoutId="nav-active"
                  className="absolute -bottom-1 left-0 right-0 h-[2px] bg-blue-600 rounded-full"
                />
              )}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-6">
          <Link href="/admin">
            <NexusButton variant="ghost" size="sm" className={`hidden md:flex text-xs font-semibold ${pathname === '/admin' ? 'text-blue-600' : ''}`}>
              <LayoutDashboard className="w-4 h-4 mr-2" /> Admin
            </NexusButton>
          </Link>
          
          <div className="h-9 w-9 rounded-full overflow-hidden border border-gray-200 cursor-pointer hover:shadow-md transition-all">
            <Avatar className="h-full w-full">
              <AvatarImage src="https://picsum.photos/seed/operator/200/200" />
              <AvatarFallback className="bg-gray-100 text-[10px] text-gray-500">OP</AvatarFallback>
            </Avatar>
          </div>
        </div>
      </div>
    </nav>
  )
}