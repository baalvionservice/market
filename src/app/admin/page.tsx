"use client"

import React from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { 
  ShieldAlert, 
  Globe, 
  MapPin, 
  GraduationCap, 
  ShoppingBag, 
  MessageSquare, 
  User,
  ChevronRight,
  Activity,
  Lock,
  Terminal as TerminalIcon
} from 'lucide-react'
import { Navbar } from "@/components/layout/navbar"
import { ListingCard, Badge } from "@/components/ui/ListingCard"
import { AppButton } from "@/components/ui/AppButton"
import { cn } from "@/lib/utils"

const ADMIN_NODES = [
  {
    level: 5,
    title: "Super Admin",
    desc: "Global platform infrastructure, financial protocols, and core system oversight.",
    path: "/admin/super",
    icon: ShieldAlert,
    color: "text-semantic-error",
    clearance: "Level 5 - Universal",
    stats: "Total Nodes: 42,891"
  },
  {
    level: 4,
    title: "Regional Admin",
    desc: "Management of regional clusters, macro-analytics, and multi-country logistics.",
    path: "/admin/region",
    icon: Globe,
    color: "text-brand-green",
    clearance: "Level 4 - Regional",
    stats: "7 Global Clusters"
  },
  {
    level: 3,
    title: "Country Admin",
    desc: "Localized node oversight, local teacher vetting, and regional revenue auditing.",
    path: "/admin/country",
    icon: MapPin,
    color: "text-semantic-info",
    clearance: "Level 3 - Localized",
    stats: "Node: India (Active)"
  },
  {
    level: 3,
    title: "Teacher Terminal",
    desc: "Live session management, student mentorship, and education material sales.",
    path: "/admin/teacher",
    icon: GraduationCap,
    color: "text-semantic-crypto",
    clearance: "Level 3 - Operator",
    stats: "1,240 Students"
  },
  {
    level: 2,
    title: "Seller Command",
    desc: "Marketplace inventory, order processing, and trade reputation management.",
    path: "/admin/seller",
    icon: ShoppingBag,
    color: "text-brand-green",
    clearance: "Level 2 - Merchant",
    stats: "47 Active Products"
  },
  {
    level: 2,
    title: "Forum Moderator",
    desc: "Community integrity oversight, content auditing, and user dispute resolution.",
    path: "/admin/forum",
    icon: MessageSquare,
    color: "text-semantic-info",
    clearance: "Level 2 - Integrity",
    stats: "18 Pending Reports"
  },
  {
    level: 1,
    title: "Student Dashboard",
    desc: "Personal learning progress, crypto wallet management, and trade history.",
    path: "/admin/student",
    icon: User,
    color: "text-white",
    clearance: "Level 1 - Member",
    stats: "Level 7 Learner"
  }
];

export default function AdminHub() {
  return (
    <div className="min-h-screen bg-brand-base text-text-primary">
      <Navbar />
      
      <main className="container max-w-7xl mx-auto pt-44 pb-32 px-6">
        <header className="mb-20 space-y-6">
          <Badge variant="success" className="px-4 py-1">ADMINISTRATIVE HUB</Badge>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight font-display uppercase italic">
            Command <span className="text-brand-green">Nodes.</span>
          </h1>
          <p className="text-text-secondary text-xl max-w-2xl leading-relaxed">
            Select an operational node to access specialized administrative controls. 
            All actions within these terminals are encrypted and logged.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {ADMIN_NODES.map((node, idx) => (
            <Link key={node.path} href={node.path}>
              <ListingCard 
                className="group h-full flex flex-col p-8 border-brand-border bg-brand-surface hover:border-brand-green transition-all relative overflow-hidden"
                index={idx}
              >
                <div className="flex justify-between items-start mb-8">
                  <div className={cn("p-3 rounded bg-brand-void border border-brand-border group-hover:border-brand-green transition-colors", node.color)}>
                    <node.icon className="w-6 h-6" />
                  </div>
                  <div className="text-right">
                    <div className="text-[10px] font-bold text-text-muted uppercase tracking-widest">Clearance</div>
                    <div className="text-[11px] font-bold text-white font-mono">{node.clearance}</div>
                  </div>
                </div>

                <div className="flex-1 space-y-3 mb-8">
                  <h3 className="text-2xl font-bold text-white group-hover:text-brand-green transition-colors font-display">
                    {node.title}
                  </h3>
                  <p className="text-sm text-text-secondary leading-relaxed font-medium">
                    {node.desc}
                  </p>
                </div>

                <div className="pt-6 border-t border-brand-border flex items-center justify-between mt-auto">
                  <div className="flex flex-col">
                    <span className="text-[9px] font-bold text-text-muted uppercase tracking-widest">Active Metric</span>
                    <span className="text-xs font-bold text-white font-mono">{node.stats}</span>
                  </div>
                  <div className="w-8 h-8 rounded bg-brand-void border border-brand-border flex items-center justify-center group-hover:bg-brand-green group-hover:text-brand-void transition-all">
                    <ChevronRight className="w-4 h-4" />
                  </div>
                </div>
              </ListingCard>
            </Link>
          ))}

          {/* System Status Tile */}
          <ListingCard className="p-8 bg-brand-green/5 border-brand-green/20 flex flex-col justify-center items-center text-center space-y-6">
            <div className="w-16 h-16 rounded-full bg-brand-green/10 flex items-center justify-center text-brand-green">
              <Activity className="w-8 h-8 animate-pulse" />
            </div>
            <div>
              <h4 className="font-bold text-brand-green uppercase tracking-[0.2em] text-sm">System Status</h4>
              <p className="text-text-muted text-xs font-mono mt-2 uppercase tracking-widest">All nodes operational</p>
            </div>
            <div className="flex gap-2">
              <div className="w-1 h-1 rounded-full bg-brand-green" />
              <div className="w-1 h-1 rounded-full bg-brand-green" />
              <div className="w-1 h-1 rounded-full bg-brand-green" />
            </div>
          </ListingCard>
        </div>

        {/* Access Warning */}
        <footer className="mt-20 pt-12 border-t border-brand-border">
          <div className="flex items-start gap-4 p-6 bg-semantic-error/5 border border-semantic-error/20 rounded-lg">
            <Lock className="w-5 h-5 text-semantic-error shrink-0" />
            <p className="text-xs text-text-secondary leading-relaxed font-medium uppercase tracking-tight">
              Unauthorized access to command nodes level 3 and above is strictly prohibited. 
              By entering these terminals, you acknowledge the usage of encrypted protocol tracking. 
              Logout of all nodes when session is concluded.
            </p>
          </div>
        </footer>
      </main>
    </div>
  )
}
