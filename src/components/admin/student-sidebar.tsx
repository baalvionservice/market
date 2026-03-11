
"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { 
  Home, 
  BookOpen, 
  Trophy, 
  Calendar, 
  Wallet, 
  ShoppingBag, 
  MessageSquare, 
  BarChart3, 
  Settings, 
  User, 
  Shield, 
  ChevronRight,
  Zap,
  Target
} from "lucide-react"
import { cn } from "@/lib/utils"
import { STUDENT_PROFILE } from "@/lib/mock-student-data"
import { NexusBadge } from "@/components/ui/nexus-card"
import { Progress } from "@/components/ui/progress"

const STUDENT_NAV = [
  {
    group: "MY LEARNING",
    items: [
      { name: "Overview", path: "/admin/student", icon: Home },
      { name: "Progress Tracker", path: "/admin/student/progress", icon: BarChart3 },
      { name: "Achievements", path: "/admin/student/achievements", icon: Trophy },
      { name: "My Schedule", path: "/admin/student/schedule", icon: Calendar },
    ]
  },
  {
    group: "FINANCIAL",
    items: [
      { name: "Wallet Overview", path: "/student/dashboard/wallet", icon: Wallet },
      { name: "Active Orders", path: "/admin/student/orders", icon: ShoppingBag },
    ]
  },
  {
    group: "ACCOUNT",
    items: [
      { name: "Edit Profile", path: "/admin/student/profile", icon: User },
      { name: "Privacy & Security", path: "/admin/student/security", icon: Shield },
      { name: "Settings", path: "/admin/student/settings", icon: Settings },
    ]
  }
];

export const StudentSidebar = () => {
  const pathname = usePathname();

  return (
    <div className="flex flex-col h-full bg-[#050508] border-r border-white/5 w-72 fixed left-0 top-0 z-50">
      <div className="p-8 border-b border-white/5">
        <div className="flex flex-col items-center text-center gap-4 mb-8">
          <div className="relative">
            <div className="w-20 h-20 rounded-full border-2 border-cyan-500/30 p-1">
              <img src={STUDENT_PROFILE.avatar} className="w-full h-full object-cover rounded-full" alt="Aryan" />
            </div>
            <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-cyan-500 rounded-full border-4 border-[#050508] flex items-center justify-center text-[10px] font-bold text-black shadow-lg">7</div>
          </div>
          <div>
            <h3 className="font-bold text-white text-lg leading-none mb-1">{STUDENT_PROFILE.name}</h3>
            <span className="text-[10px] font-bold text-cyan-500 uppercase tracking-widest">Level 7 Advanced Learner</span>
          </div>
        </div>
        
        <div className="space-y-2">
          <div className="flex justify-between text-[10px] font-bold text-gray-500 uppercase">
            <span>XP: 1,240 / 2,000</span>
            <span className="text-cyan-400">62%</span>
          </div>
          <Progress value={62} className="h-1.5 bg-white/5" />
        </div>
      </div>

      <nav className="flex-1 overflow-y-auto p-6 space-y-8 no-scrollbar">
        {STUDENT_NAV.map((group) => (
          <div key={group.group}>
            <h4 className="text-[10px] font-bold text-gray-600 uppercase tracking-widest mb-4 px-4">{group.group}</h4>
            <div className="space-y-1">
              {group.items.map((item) => (
                <Link
                  key={item.name}
                  href={item.path}
                  className={cn(
                    "flex items-center justify-between p-3 rounded-xl transition-all group",
                    pathname === item.path ? "bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 shadow-lg shadow-cyan-500/5" : "text-gray-500 hover:text-white hover:bg-white/5"
                  )}
                >
                  <div className="flex items-center gap-3">
                    <item.icon className={cn("w-4 h-4", pathname === item.path ? "text-cyan-400" : "text-gray-500 group-hover:text-white")} />
                    <span className="text-sm font-bold">{item.name}</span>
                  </div>
                  <ChevronRight className={cn("w-3 h-3 opacity-0 transition-all", pathname === item.path ? "opacity-100" : "group-hover:opacity-40")} />
                </Link>
              ))}
            </div>
          </div>
        ))}
      </nav>

      <div className="p-6 border-t border-white/5 space-y-3">
        <Link href="/education/teacher/priya-sharma">
          <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/5 hover:bg-white/5 transition-all group">
            <div className="flex items-center gap-3">
              <img src="https://picsum.photos/seed/priya/100/100" className="w-8 h-8 rounded-lg object-cover" alt="teacher" />
              <div>
                <div className="text-[9px] font-bold text-gray-500 uppercase">My Teacher</div>
                <div className="text-xs font-bold text-white group-hover:text-cyan-400 transition-colors">Priya Sharma</div>
              </div>
            </div>
          </div>
        </Link>
      </div>
    </div>
  )
}
