"use client"

import { FORUM_POSTS, REGIONS } from "@/lib/mock-data"
import { Navbar } from "@/components/layout/navbar"
import { NexusCard, NexusBadge } from "@/components/ui/nexus-card"
import { NexusButton } from "@/components/ui/nexus-button"
import { MessageSquare, ThumbsUp, Clock, User, ChevronRight } from "lucide-react"

export default function ForumsHome() {
  return (
    <div className="min-h-screen bg-background font-body">
      <Navbar />
      
      <main className="container mx-auto pt-40 pb-20 px-10">
        <header className="mb-20 flex flex-col md:flex-row md:items-end justify-between gap-10">
          <div>
            <NexusBadge variant="default" className="mb-4">Verified Network</NexusBadge>
            <h1 className="text-6xl font-headline font-bold mb-6">Intel.</h1>
            <p className="text-muted-foreground text-xl max-w-2xl font-light leading-relaxed">
              Private knowledge distribution and tactical discussions for global node operators.
            </p>
          </div>
          <NexusButton variant="primary">New Discussion</NexusButton>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Sidebar Filters */}
          <aside className="lg:col-span-3">
            <div className="sticky top-40 space-y-8">
              <h3 className="text-sm font-semibold uppercase tracking-widest text-muted-foreground">Sectors</h3>
              <div className="space-y-2">
                {REGIONS.map(region => (
                  <button key={region.id} className="w-full flex items-center justify-between p-4 rounded-xl hover:bg-white/5 transition-all group">
                    <div className="flex items-center gap-4">
                      <div className="w-2 h-2 rounded-full" style={{ backgroundColor: region.color }} />
                      <span className="text-[15px] font-medium text-muted-foreground group-hover:text-white transition-colors">{region.name}</span>
                    </div>
                    <ChevronRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-all group-hover:translate-x-1" />
                  </button>
                ))}
              </div>
            </div>
          </aside>

          {/* Main Feed */}
          <div className="lg:col-span-9 space-y-6">
            {FORUM_POSTS.map((post) => (
              <NexusCard key={post.id} className="hover:border-white/10 group cursor-pointer">
                <div className="flex flex-col md:flex-row gap-10 items-start">
                  <div className="flex-1">
                    <div className="flex items-center gap-6 mb-6">
                      <NexusBadge variant="region">{post.region}</NexusBadge>
                      <span className="text-xs text-muted-foreground flex items-center gap-2 font-medium">
                        <Clock className="w-3.5 h-3.5" /> {new Date(post.timestamp).toLocaleTimeString()}
                      </span>
                    </div>
                    <h3 className="text-2xl font-semibold mb-6 group-hover:text-primary transition-colors">{post.title}</h3>
                    <div className="flex items-center gap-10 text-muted-foreground font-medium text-sm">
                      <span className="flex items-center gap-2.5"><User className="w-4 h-4" /> {post.author}</span>
                      <span className="flex items-center gap-2.5"><MessageSquare className="w-4 h-4" /> {post.comments} Comments</span>
                      <span className="flex items-center gap-2.5"><ThumbsUp className="w-4 h-4" /> {post.likes} Likes</span>
                    </div>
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