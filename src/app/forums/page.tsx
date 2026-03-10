"use client"

import { useState, useEffect } from "react"
import { FORUM_POSTS, REGIONS } from "@/lib/mock-data"
import { Navbar } from "@/components/layout/navbar"
import { NexusCard, NexusBadge } from "@/components/ui/nexus-card"
import { NexusButton } from "@/components/ui/nexus-button"
import { MessageSquare, ThumbsUp, Clock, User, ChevronRight } from "lucide-react"

export default function ForumsHome() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div className="min-h-screen bg-background font-body">
      <Navbar />
      
      <main className="container mx-auto pt-32 pb-20 px-8 max-w-7xl">
        <header className="mb-16 flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div>
            <NexusBadge variant="default" className="mb-4">Verified Network</NexusBadge>
            <h1 className="text-4xl font-medium mb-4">Intel</h1>
            <p className="text-muted-foreground text-lg max-w-xl font-light leading-relaxed">
              Private knowledge distribution and discussions for global node operators.
            </p>
          </div>
          <NexusButton variant="primary">New Discussion</NexusButton>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Sidebar Filters */}
          <aside className="lg:col-span-3">
            <div className="sticky top-32 space-y-8">
              <h3 className="text-[10px] font-medium uppercase tracking-widest text-muted-foreground/60">Sectors</h3>
              <div className="space-y-1">
                {REGIONS.map(region => (
                  <button key={region.id} className="w-full flex items-center justify-between p-3 rounded-xl hover:bg-white/5 transition-colors group text-left">
                    <div className="flex items-center gap-4">
                      <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: region.color }} />
                      <span className="text-[13px] font-light text-muted-foreground group-hover:text-white transition-colors">{region.name}</span>
                    </div>
                    <ChevronRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-all" />
                  </button>
                ))}
              </div>
            </div>
          </aside>

          {/* Main Feed */}
          <div className="lg:col-span-9 space-y-4">
            {FORUM_POSTS.map((post) => (
              <NexusCard key={post.id} className="apple-card-hover cursor-pointer border-white/[0.03] p-8">
                <div className="flex flex-col gap-6">
                  <div className="flex items-center gap-4">
                    <NexusBadge variant="region">{post.region}</NexusBadge>
                    <span className="text-[11px] text-muted-foreground flex items-center gap-1.5 font-light">
                      <Clock className="w-3 h-3" /> 
                      {mounted ? new Date(post.timestamp).toLocaleDateString() : "..."}
                    </span>
                  </div>
                  <h3 className="text-xl font-medium text-white/90 group-hover:text-primary transition-colors">{post.title}</h3>
                  <div className="flex items-center gap-8 text-muted-foreground font-light text-[12px]">
                    <span className="flex items-center gap-2"><User className="w-3.5 h-3.5" /> {post.author}</span>
                    <span className="flex items-center gap-2"><MessageSquare className="w-3.5 h-3.5" /> {post.comments}</span>
                    <span className="flex items-center gap-2"><ThumbsUp className="w-3.5 h-3.5" /> {post.likes}</span>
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