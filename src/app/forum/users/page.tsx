
"use client"

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Search, ChevronRight, User, Award, Crown, CheckCircle2, Star, Users } from 'lucide-react'
import { cn } from '@/lib/utils'

/**
 * @fileOverview Notable Members page replicating the high-density XenForo layout.
 */

const NAV_ITEMS = [
  { label: 'Overview', active: true },
  { label: 'Most messages' },
  { label: 'Most generous' },
  { label: 'Most reactions' },
  { label: "Today's birthdays" },
  { label: 'Forum Team' },
]

const MOST_MESSAGES = [
  { name: 'Soules', val: '13,686', avatar: 'https://picsum.photos/seed/u1/100/100' },
  { name: 'WWH_JUDGE', val: '10,870', avatar: 'https://picsum.photos/seed/u2/100/100' },
  { name: 'martin', val: '9,661', avatar: 'https://picsum.photos/seed/u3/100/100' },
  { name: 'WWH_STUDY', val: '7,929', avatar: 'https://picsum.photos/seed/u4/100/100' },
  { name: 'Leo', val: '7,002', avatar: 'https://picsum.photos/seed/u5/100/100', icon: '💖' },
]

const MOST_GENEROUS = [
  { name: 'Cash_Big_bro', val: '15281', avatar: 'https://picsum.photos/seed/u6/100/100', badge: '💎' },
  { name: 'Mars Exchange', val: '10536', avatar: 'https://picsum.photos/seed/u7/100/100', color: 'text-purple-500' },
  { name: 'LATINKA', val: '9717.2', avatar: 'https://picsum.photos/seed/u8/100/100', badge: '💎', color: 'text-pink-500' },
  { name: 'Felhathis', val: '6666', avatar: 'https://picsum.photos/seed/u9/100/100' },
  { name: 'Best_Scans_On_The_Market', val: '6020', avatar: 'https://picsum.photos/seed/u10/100/100', badge: '💎', color: 'text-pink-500' },
]

const MOST_REACTIONS = [
  { name: 'Soules', val: '19,048', avatar: 'https://picsum.photos/seed/u1/100/100' },
  { name: 'Spent', val: '16,355', avatar: 'https://picsum.photos/seed/u11/100/100', color: 'text-emerald-500' },
  { name: 'martin', val: '10,998', avatar: 'https://picsum.photos/seed/u3/100/100' },
  { name: 'JackJ', val: '9,128', avatar: 'https://picsum.photos/seed/u12/100/100' },
  { name: 'CARTAR', val: '9,033', avatar: 'https://picsum.photos/seed/u13/100/100' },
]

const FORUM_TEAM = [
  { name: 'AutoGarant', role: 'System', color: 'text-red-500' },
  { name: 'Cash_Big_bro', role: 'Admin', badge: '💎' },
  { name: 'Just a Designer', role: 'Staff', color: 'text-blue-400' },
  { name: 'Just Vasya', role: 'Moderator' },
  { name: 'KRAPIVA', role: 'Support' },
]

export default function NotableMembersPage() {
  return (
    <div className="min-h-screen bg-[#edf2f7] pb-20">
      <div className="container mx-auto px-4 pt-10">
        <h1 className="text-xl font-medium text-gray-700 mb-6">Notable members</h1>

        <div className="flex flex-col lg:flex-row gap-6">
          {/* Sidebar */}
          <aside className="lg:w-64 space-y-6">
            {/* Users Nav */}
            <div className="bg-white rounded border border-gray-200 shadow-sm overflow-hidden">
              <div className="px-4 py-2.5 bg-gray-50/50 border-b border-gray-100">
                <h2 className="text-sm font-bold text-[#1a2634] uppercase tracking-widest">Users</h2>
              </div>
              <nav className="p-1">
                {NAV_ITEMS.map((item) => (
                  <button
                    key={item.label}
                    className={cn(
                      "w-full text-left px-4 py-2 text-[13px] font-medium transition-colors border-l-2",
                      item.active 
                        ? "bg-gray-100 border-[#1a2634] text-black font-bold" 
                        : "border-transparent text-gray-500 hover:bg-gray-50"
                    )}
                  >
                    {item.label}
                  </button>
                ))}
              </nav>
            </div>

            {/* Find Member */}
            <div className="bg-white rounded border border-gray-200 shadow-sm overflow-hidden">
              <div className="px-4 py-2 bg-gray-50 flex justify-center border-b border-gray-100">
                <span className="text-xs font-bold text-gray-500 uppercase">Find member</span>
              </div>
              <div className="p-4 space-y-3">
                <input 
                  type="text" 
                  placeholder="Name..." 
                  className="w-full h-9 bg-gray-50 border border-gray-200 rounded px-3 text-xs outline-none focus:border-blue-400 transition-all"
                />
              </div>
            </div>

            {/* New Members */}
            <div className="bg-white rounded border border-gray-200 shadow-sm overflow-hidden">
              <div className="px-4 py-2 bg-gray-50 flex justify-center border-b border-gray-100">
                <span className="text-xs font-bold text-gray-500 uppercase">New members</span>
              </div>
              <div className="p-4 grid grid-cols-4 gap-2">
                {Array.from({ length: 12 }).map((_, i) => (
                  <div key={i} className="aspect-square bg-gray-100 rounded border border-gray-200 flex items-center justify-center text-gray-400">
                    <User size={16} />
                  </div>
                ))}
              </div>
            </div>
          </aside>

          {/* Main Grid */}
          <main className="flex-1 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <LeaderboardCard title="Most messages" data={MOST_MESSAGES} />
              <LeaderboardCard title="Most generous" data={MOST_GENEROUS} />
              <LeaderboardCard title="Most reactions" data={MOST_REACTIONS} />
            </div>

            <div className="bg-white rounded border border-gray-200 shadow-sm overflow-hidden">
              <div className="px-4 py-2 bg-gray-50 border-b border-gray-100">
                <h2 className="text-sm font-bold text-gray-600 uppercase">Forum Team</h2>
              </div>
              <div className="p-4 space-y-4">
                {FORUM_TEAM.map((user, i) => (
                  <div key={i} className="flex items-center gap-3 group cursor-pointer">
                    <div className="w-10 h-10 rounded bg-gray-100 border border-gray-200 overflow-hidden">
                      <img src={`https://picsum.photos/seed/team${i}/100/100`} alt="" />
                    </div>
                    <div className="flex items-center gap-1.5 font-bold text-sm">
                      <span className={cn(user.color || "text-blue-500")}>{user.name}</span>
                      {user.badge && <span className="text-pink-500">{user.badge}</span>}
                    </div>
                  </div>
                ))}
              </div>
              <button className="w-full py-2 bg-gray-50/50 border-t border-gray-100 text-[11px] font-bold text-gray-400 hover:text-gray-600 transition-colors uppercase">
                See more...
              </button>
            </div>
          </main>
        </div>
      </div>
    </div>
  )
}

function LeaderboardCard({ title, data }: { title: string, data: any[] }) {
  return (
    <div className="bg-white rounded border border-gray-200 shadow-sm flex flex-col h-fit">
      <div className="px-4 py-2 border-b border-gray-100 bg-gray-50/50">
        <h3 className="text-[11px] font-bold text-gray-500 uppercase tracking-widest">{title}</h3>
      </div>
      <div className="divide-y divide-gray-50">
        {data.map((user, i) => (
          <div key={i} className="p-3 flex items-center justify-between group cursor-pointer hover:bg-gray-50 transition-colors">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded border border-gray-200 overflow-hidden bg-gray-50">
                <img src={user.avatar} alt="" className="w-full h-full object-cover" />
              </div>
              <div className="flex items-center gap-1">
                <span className={cn("text-xs font-bold transition-colors group-hover:text-blue-500", user.color || "text-blue-600")}>{user.name}</span>
                {user.badge && <span className="text-xs">{user.badge}</span>}
                {user.icon && <span className="text-[10px]">{user.icon}</span>}
              </div>
            </div>
            <span className="text-xs font-mono text-gray-500">{user.val}</span>
          </div>
        ))}
      </div>
      <button className="w-full py-2 bg-gray-50/50 border-t border-gray-100 text-[11px] font-bold text-gray-400 hover:text-gray-600 transition-colors uppercase">
        See more...
      </button>
    </div>
  )
}
