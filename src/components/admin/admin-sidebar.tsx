"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { 
  LayoutDashboard, 
  Users, 
  GraduationCap, 
  Globe, 
  ShoppingBag, 
  CreditCard, 
  MessageSquare, 
  ShieldCheck, 
  Settings, 
  Activity, 
  AlertOctagon,
  ChevronRight,
  Database,
  Lock,
  BarChart3,
  LogOut
} from "lucide-react"
import { cn } from "@/lib/utils"

const ADMIN_NAV = [
  {
    group: "OVERVIEW",
    items: [
      { name: "Global Dashboard", path: "/admin", icon: LayoutDashboard },
      { name: "Regional Analytics", path: "/admin/analytics", icon: Globe },
      { name: "Finance Overview", path: "/admin/financial", icon: CreditCard },
    ]
  },
  {
    group: "MANAGEMENT",
    items: [
      { name: "User Management", path: "/admin/users", icon: Users },
      { name: "Teacher Network", path: "/admin/teachers", icon: GraduationCap },
      { name: "Seller Marketplace", path: "/admin/sellers", icon: ShieldCheck },
      { name: "Marketplace Listings", path: "/admin/marketplace", icon: ShoppingBag },
    ]
  },
  {
    group: "MONITORING",
    items: [
      { name: "Live Sessions", path: "/admin/sessions", icon: Activity },
      { name: "Security & Logs", path: "/admin/security", icon: Lock },
      { name: "System Logs", path: "/admin/logs", icon: Database },
    ]
  },
  {
    group: "SYSTEM",
    items: [
      { name: "Settings", path: "/admin/settings", icon: Settings },
    ]
  }
];

export const AdminSidebar = () => {
  const pathname = usePathname();

  return (
    <div className="flex flex-col h-full bg-[#050508] border-r border-white/5 w-72 fixed left-0 top-0 z-50">
      <div className="p-8 border-b border-white/5">
        <Link href="/admin" className="flex items-center gap-3 mb-8">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-red-600 to-rose-600 flex items-center justify-center text-white shadow-lg">
            <span className="font-bold text-[14px]">NX</span>
          </div>
          <div>
            <span className="font-bold text-xl tracking-tight text-white block leading-none">NEXUS</span>
            <span className="text-[10px] font-bold text-red-500 uppercase tracking-widest">Super Admin</span>
          </div>
        </Link>

        <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/5">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full border-2 border-red-500/20 overflow-hidden">
              <img src="https://picsum.photos/seed/admin/100/100" alt="Admin" />
            </div>
            <div>
              <div className="text-xs font-bold text-white">Super_Admin_01</div>
              <div className="text-[9px] text-gray-500 font-bold uppercase tracking-widest flex items-center gap-1">
                <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" /> Global Node
              </div>
            </div>
          </div>
        </div>
      </div>

      <nav className="flex-1 overflow-y-auto p-6 space-y-10 no-scrollbar">
        {ADMIN_NAV.map((group) => (
          <div key={group.group}>
            <h4 className="text-[10px] font-bold text-gray-600 uppercase tracking-widest mb-4 px-4">{group.group}</h4>
            <div className="space-y-1">
              {group.items.map((item) => (
                <Link
                  key={item.name}
                  href={item.path}
                  className={cn(
                    "flex items-center justify-between p-3 rounded-xl transition-all group",
                    pathname === item.path 
                      ? "bg-red-600/10 text-red-400 border border-red-500/20" 
                      : "text-gray-500 hover:text-white hover:bg-white/5"
                  )}
                >
                  <div className="flex items-center gap-3">
                    <item.icon className={cn("w-4 h-4", pathname === item.path ? "text-red-400" : "text-gray-500 group-hover:text-white")} />
                    <span className="text-sm font-bold">{item.name}</span>
                  </div>
                  <ChevronRight className={cn("w-3 h-3 opacity-0 transition-all", pathname === item.path ? "opacity-100" : "group-hover:opacity-40")} />
                </Link>
              ))}
            </div>
          </div>
        ))}
      </nav>

      <div className="p-6 mt-auto border-t border-white/5">
        <Link href="/">
          <button className="w-full flex items-center gap-3 p-3 rounded-xl text-gray-500 hover:text-white hover:bg-white/5 transition-all">
            <LogOut className="w-4 h-4" />
            <span className="text-sm font-bold">Terminate Session</span>
          </button>
        </Link>
      </div>
    </div>
  )
}
