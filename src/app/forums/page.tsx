
"use client"

import { FORUM_POSTS, REGIONS } from "@/lib/mock-data"
import { Navbar } from "@/components/layout/navbar"
import { CryptoTicker } from "@/components/layout/ticker"
import { NexusCard, NexusBadge } from "@/components/ui/nexus-card"
import { NexusButton } from "@/components/ui/nexus-button"
import { MessageSquare, ThumbsUp, Clock, User, ArrowRight } from "lucide-react"

export default function ForumsHome() {
  return (
    <div className="min-h-screen">
      <CryptoTicker />
      <Navbar />
      
      <main className="container mx-auto pt-40 pb-20 px-6">
        <header className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <NexusBadge variant="live" className="mb-4">2.4k ACTIVE USERS</NexusBadge>
            <h1 className="text-5xl font-headline font-bold">Nexus Forums</h1>
            <p className="text-muted-foreground mt-2">Regional knowledge sharing and community trade signals.</p>
          </div>
          <NexusButton variant="primary">Create Discussion</NexusButton>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Side Nav / Categories */}
          <aside className="lg:col-span-3">
            <div className="bg-card border border-white/5 rounded-2xl p-6 sticky top-48">
              <h3 className="text-sm font-bold uppercase tracking-widest text-muted-foreground mb-6">Global Regions</h3>
              <div className="space-y-2">
                {REGIONS.map(region => (
                  <button key={region.id} className="w-full flex items-center justify-between p-3 rounded-xl hover:bg-white/5 transition-all group">
                    <span className="flex items-center gap-3">
                      <span className="w-2 h-2 rounded-full" style={{ backgroundColor: region.color }} />
                      <span className="text-sm font-medium">{region.name}</span>
                    </span>
                    <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </button>
                ))}
              </div>
            </div>
          </aside>

          {/* Feed */}
          <div className="lg:col-span-9 space-y-6">
            {FORUM_POSTS.map((post) => (
              <NexusCard key={post.id} variant="base" className="hover:border-primary/20 cursor-pointer">
                <div className="flex flex-col md:flex-row gap-6">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-4">
                      <NexusBadge className="bg-white/5 text-muted-foreground">{post.region}</NexusBadge>
                      <span className="text-xs text-muted-foreground flex items-center gap-1">
                        <Clock className="w-3 h-3" /> {new Date(post.timestamp).toLocaleDateString()}
                      </span>
                    </div>
                    <h3 className="text-2xl font-headline font-bold mb-4">{post.title}</h3>
                    <div className="flex items-center gap-6">
                      <span className="flex items-center gap-2 text-xs text-muted-foreground">
                        <User className="w-4 h-4" /> {post.author}
                      </span>
                      <span className="flex items-center gap-2 text-xs text-muted-foreground">
                        <MessageSquare className="w-4 h-4" /> {post.comments} Comments
                      </span>
                      <span className="flex items-center gap-2 text-xs text-muted-foreground">
                        <ThumbsUp className="w-4 h-4" /> {post.likes} Likes
                      </span>
                    </div>
                  </div>
                  <div className="flex flex-row md:flex-col gap-2 justify-center">
                    <NexusButton variant="icon" className="bg-primary/10 text-primary">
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
