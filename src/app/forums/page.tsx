"use client"

import { FORUM_POSTS, REGIONS } from "@/lib/mock-data"
import { Navbar } from "@/components/layout/navbar"
import { CryptoTicker } from "@/components/layout/ticker"
import { NexusCard, NexusBadge } from "@/components/ui/nexus-card"
import { NexusButton } from "@/components/ui/nexus-button"
import { MessageSquare, ThumbsUp, Clock, User, ArrowRight, Shield, Terminal } from "lucide-react"

export default function ForumsHome() {
  return (
    <div className="min-h-screen bg-background font-code">
      <div className="fixed inset-0 grid-bg-dense opacity-[0.1] pointer-events-none" />
      <CryptoTicker />
      <Navbar />
      
      <main className="container mx-auto pt-44 pb-20 px-6 relative z-10">
        <header className="mb-16 flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/5 pb-10">
          <div>
            <NexusBadge variant="live" className="mb-4 tracking-[0.2em]">Active_Uplinks: 2,491</NexusBadge>
            <h1 className="text-6xl font-headline font-bold italic tracking-tighter">
              Intel_<span className="gradient-text">Layers</span>
            </h1>
            <p className="text-muted-foreground mt-4 text-[10px] uppercase tracking-[0.3em] leading-relaxed max-w-xl">
              encrypted knowledge distribution. sharing trade signals, node vulnerabilities, and regional sub-grid updates.
            </p>
          </div>
          <NexusButton variant="primary" size="sm">Broadcast_Discussion</NexusButton>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Global Node Side Nav */}
          <aside className="lg:col-span-3">
            <div className="bg-black/40 border border-white/5 p-6 sticky top-48 terminal-box">
              <h3 className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/40 mb-8 flex items-center gap-2">
                <Shield className="w-3 h-3 text-primary" /> Node_Sectors
              </h3>
              <div className="space-y-2">
                {REGIONS.map(region => (
                  <button key={region.id} className="w-full flex items-center justify-between p-3 border border-transparent hover:border-white/10 hover:bg-white/5 transition-all group">
                    <span className="flex items-center gap-3">
                      <div className="w-1.5 h-1.5" style={{ backgroundColor: region.color }} />
                      <span className="text-[10px] font-bold uppercase tracking-widest text-white/50 group-hover:text-white transition-colors">{region.id}_sector</span>
                    </span>
                    <ArrowRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-all group-hover:translate-x-1 text-primary" />
                  </button>
                ))}
              </div>
            </div>
          </aside>

          {/* Intel Feed */}
          <div className="lg:col-span-9 space-y-4">
            {FORUM_POSTS.map((post) => (
              <NexusCard key={post.id} variant="base" className="group cursor-crosshair hover:border-primary/30">
                <div className="flex flex-col md:flex-row gap-8">
                  <div className="flex-1">
                    <div className="flex items-center gap-4 mb-5">
                      <NexusBadge variant="default" className="text-primary border-primary/20 bg-primary/5">{post.region}_SEC</NexusBadge>
                      <span className="text-[9px] text-muted-foreground flex items-center gap-1.5 font-bold uppercase tracking-widest">
                        <Clock className="w-3 h-3" /> {new Date(post.timestamp).toLocaleTimeString()}
                      </span>
                    </div>
                    <h3 className="text-xl font-headline font-bold mb-6 italic uppercase group-hover:text-primary transition-colors">{post.title}</h3>
                    <div className="flex items-center gap-8 border-t border-white/5 pt-5">
                      <span className="flex items-center gap-2 text-[9px] font-bold uppercase tracking-widest text-white/40 group-hover:text-white transition-colors">
                        <Terminal className="w-3.5 h-3.5" /> {post.author}
                      </span>
                      <span className="flex items-center gap-2 text-[9px] font-bold uppercase tracking-widest text-muted-foreground">
                        <MessageSquare className="w-3.5 h-3.5" /> {post.comments} Logs
                      </span>
                      <span className="flex items-center gap-2 text-[9px] font-bold uppercase tracking-widest text-muted-foreground">
                        <ThumbsUp className="w-3.5 h-3.5" /> {post.likes} Sig_High
                      </span>
                    </div>
                  </div>
                  <div className="flex flex-row md:flex-col gap-3 justify-center">
                    <NexusButton variant="icon" className="border-primary/20 text-primary hover:bg-primary/10 transition-all">
                      <ThumbsUp className="w-5 h-5" />
                    </NexusButton>
                  </div>
                </div>
              </NexusCard>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}