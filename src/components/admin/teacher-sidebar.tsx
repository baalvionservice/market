"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { 
  LayoutDashboard, 
  Users, 
  Calendar, 
  CreditCard, 
  Store, 
  MessageSquare, 
  Settings, 
  ArrowUpRight,
  ChevronRight,
  TrendingUp,
  Plus
} from "lucide-react"
import { cn } from "@/lib/utils"

const STUDENTS_LIST = ["Aryan Mehta", "Riya Patel", "Rohan Kumar", "Aisha Sharma", "Neha Gupta"];

export const TeacherSidebar = () => {
  const pathname = usePathname();

  return (
    <div className="flex flex-col h-full bg-[#0A0A0F] border-r border-white/5 w-72 fixed left-0 top-0 z-50">
      <div className="p-8 border-b border-white/5">
        <div className="flex items-center gap-4 mb-8">
          <div className="w-16 h-16 rounded-2xl overflow-hidden border-2 border-orange-500/20 p-1">
            <img src="https://picsum.photos/seed/priya/100/100" className="w-full h-full object-cover rounded-xl" alt="Priya" />
          </div>
          <div>
            <h3 className="font-bold text-white leading-none">Priya Sharma</h3>
            <span className="text-[10px] font-bold text-orange-500 uppercase tracking-widest">Teacher Portal</span>
          </div>
        </div>
        
        <div className="p-4 rounded-2xl bg-orange-500/5 border border-orange-500/10">
          <div className="text-[9px] font-bold text-orange-400 uppercase mb-1">Total Earned</div>
          <div className="font-bold text-lg text-white">1.24 ETH</div>
        </div>
      </div>

      <nav className="flex-1 overflow-y-auto p-6 space-y-8 no-scrollbar">
        <div>
          <h4 className="text-[10px] font-bold text-gray-600 uppercase tracking-widest mb-4 px-4">COMMAND</h4>
          <div className="space-y-1">
            <Link href="/admin/teacher" className={cn("flex items-center gap-3 p-3 rounded-xl transition-all", pathname === "/admin/teacher" ? "bg-orange-500/10 text-orange-400 border border-orange-500/20" : "text-gray-500 hover:text-white hover:bg-white/5")}>
              <LayoutDashboard className="w-4 h-4" />
              <span className="text-sm font-bold">Overview</span>
            </Link>
            <button className="flex items-center gap-3 p-3 w-full rounded-xl text-gray-500 hover:text-white hover:bg-white/5 transition-all text-left">
              <TrendingUp className="w-4 h-4" />
              <span className="text-sm font-bold">My Analytics</span>
            </button>
          </div>
        </div>

        <div>
          <h4 className="text-[10px] font-bold text-gray-600 uppercase tracking-widest mb-4 px-4">MY STUDENTS</h4>
          <div className="space-y-1">
            {STUDENTS_LIST.map((s) => (
              <button key={s} className="flex items-center justify-between p-3 w-full rounded-xl text-gray-500 hover:text-white hover:bg-white/5 transition-all group text-left">
                <span className="text-sm font-bold">{s}</span>
                <ChevronRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-all" />
              </button>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-[10px] font-bold text-gray-600 uppercase tracking-widest mb-4 px-4">STOREFRONT</h4>
          <div className="space-y-1">
            <button className="flex items-center gap-3 p-3 w-full rounded-xl text-gray-500 hover:text-white hover:bg-white/5 transition-all text-left">
              <Store className="w-4 h-4" />
              <span className="text-sm font-bold">Manage Packages</span>
            </button>
            <button className="flex items-center gap-3 p-3 w-full rounded-xl text-gray-500 hover:text-white hover:bg-white/5 transition-all text-left">
              <CreditCard className="w-4 h-4" />
              <span className="text-sm font-bold">Withdrawals</span>
            </button>
          </div>
        </div>
      </nav>

      <div className="p-6 border-t border-white/5">
        <Link href="/admin/country" className="flex items-center justify-between p-4 rounded-2xl bg-white/5 hover:bg-white/10 transition-all group">
          <span className="text-[10px] font-bold text-gray-400 uppercase">Contact Admin</span>
          <ArrowUpRight className="w-4 h-4 text-gray-500 group-hover:text-white transition-colors" />
        </Link>
      </div>
    </div>
  )
}