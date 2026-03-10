"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { LayoutDashboard, ShoppingBag, BookOpen, MessageSquare, Menu, Home, Bell } from "lucide-react"
import { NexusButton } from "../ui/nexus-button"
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar"
import { NexusBadge } from "../ui/nexus-card"

const NAV_ITEMS = [
  { name: 'Marketplace', path: '/marketplace', icon: ShoppingBag },
  { name: 'Academy', path: '/education', icon: BookOpen },
  { name: 'Intel', path: '/forums', icon: MessageSquare },
];

export const Navbar = ({ isForum }: { isForum?: boolean }) => {
  const pathname = usePathname();
  const isStudentDashboard = pathname.startsWith('/student/dashboard');

  return (
    <nav className="fixed top-0 left-0 right-0 h-20 bg-[#0A0A0F]/80 backdrop-blur-2xl z-[100] px-8 border-b border-white/5">
      <div className="container mx-auto max-w-7xl h-full flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-xl nexus-gradient-bg flex items-center justify-center text-white shadow-lg shadow-blue-500/20 group-hover:scale-105 transition-transform">
            <span className="font-bold text-[14px]">NX</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="font-bold text-[20px] tracking-tight text-white hidden sm:block uppercase">NEXUS</span>
            {isForum && (
              <NexusBadge variant="info" className="bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 text-[9px] px-2 py-0.5">
                INTEL
              </NexusBadge>
            )}
          </div>
        </Link>

        <div className="hidden lg:flex items-center gap-2">
          {NAV_ITEMS.map((item) => (
            <Link 
              key={item.name}
              href={item.path} 
              className={`px-6 py-2 rounded-full text-[13px] font-bold uppercase tracking-widest transition-all ${
                pathname === item.path ? 'text-blue-400 bg-blue-500/10' : 'text-gray-500 hover:text-white hover:bg-white/5'
              }`}
            >
              {item.name}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-4">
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
