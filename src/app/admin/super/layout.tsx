
"use client"

import { AdminSidebar } from "@/components/admin/admin-sidebar"
import { AdminNavbar } from "@/components/admin/admin-navbar"

export default function SuperAdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen bg-[#070710] text-[#e5e7eb] selection:bg-red-500/20">
      {/* Scan-line texture */}
      <div className="fixed inset-0 pointer-events-none z-[1] opacity-[0.03]" 
           style={{ backgroundImage: 'linear-gradient(rgba(18, 16, 16, 0) 50%, rgba(0, 0, 0, 0.25) 50%), linear-gradient(90deg, rgba(255, 0, 0, 0.06), rgba(0, 255, 0, 0.02), rgba(0, 255, 0, 0.06))', backgroundSize: '100% 4px, 3px 100%' }} />
      
      {/* Sidebar */}
      <AdminSidebar />

      <div className="relative z-10 pl-72">
        <AdminNavbar />
        <main className="pt-24 min-h-screen">
          {children}
        </main>
      </div>
    </div>
  )
}
