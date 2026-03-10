"use client"

import { useState, useEffect } from "react"
import { FORUM_POSTS, REGIONS } from "@/lib/mock-data"
import { Navbar } from "@/components/layout/navbar"
import { NexusCard, NexusBadge } from "@/components/ui/nexus-card"
import { NexusButton } from "@/components/ui/nexus-button"
import { MessageSquare, ThumbsUp, Clock, User, ChevronRight, Hash } from "lucide-react"

export default function ForumsHome() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div className="min-h-screen bg-background font-body">
      <Navbar />
      
      <main className="container mx-auto pt-44 pb-32 px-8 max-w-7xl">
        <header className="mb-20 flex flex-col md:flex-row md:items-end justify-between gap-10">
          <div>
            <NexusBadge variant="default" className="mb-6">Global Communications</NexusBadge>
            <h1 className="text-5xl font-bold mb-6 text-gray-900">Intel Feed</h1>
            <p className="text-gray-500 text-xl max-w-2xl font-medium leading-relaxed">
              Real-time intelligence distribution for the global operator network.
            </p>
          </div>
          <NexusButton variant="primary" className="shadow-lg shadow-blue-500/25">New Discussion</NexusButton>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          {/* Sidebar */}
          <aside className="lg:col-span-3">
            <div className="sticky top-40 space-y-12">
              <div>
                <h3 className="text-[11px] font-bold uppercase tracking-widest text-gray-400 mb-8 px-4">Sectors</h3>
                <div className="space-y-2">
                  {REGIONS.map(region => (
                    <button key={region.id} className="w-full flex items-center justify-between p-4 rounded-2xl hover:bg-white hover:shadow-sm transition-all group text-left">
                      <div className="flex items-center gap-4">
                        <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: region.color }} />
                        <span className="text-[14px] font-semibold text-gray-500 group-hover:text-gray-900 transition-colors">{region.name}</span>
                      </div>
                      <ChevronRight className="w-4 h-4 text-gray-300 opacity-0 group-hover:opacity-100 transition-all" />
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-[11px] font-bold uppercase tracking-widest text-gray-400 mb-8 px-4">Quick Tags</h3>
                <div className="flex flex-wrap gap-2 px-4">
                  {['#privacy', '#quantum', '#arbitrage', '#security'].map(tag => (
                    <NexusBadge key={tag} variant="default" className="bg-gray-50 border border-gray-100">{tag}</NexusBadge>
                  ))}
                </div>
              </div>
            </div>
          </aside>

          {/* Feed */}
          <div className="lg:col-span-9 space-y-6">
            {FORUM_POSTS.map((post) => (
              <NexusCard key={post.id} className="apple-card-hover cursor-pointer border-none shadow-sm p-10 group">
                <div className="flex flex-col gap-8">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <NexusBadge variant="region">{post.region}</NexusBadge>
                      <span className="text-[12px] text-gray-400 flex items-center gap-2 font-semibold">
                        <Clock className="w-3.5 h-3.5" /> 
                        {mounted ? new Date(post.timestamp).toLocaleDateString() : "..."}
                      </span>
                    </div>
                    <Hash className="w-4 h-4 text-gray-100" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors leading-tight">{post.title}</h3>
                  <div className="flex items-center gap-10 text-gray-400 font-bold text-[13px]">
                    <span className="flex items-center gap-2.5"><User className="w-4 h-4" /> {post.author}</span>
                    <span className="flex items-center gap-2.5"><MessageSquare className="w-4 h-4" /> {post.comments}</span>
                    <span className="flex items-center gap-2.5"><ThumbsUp className="w-4 h-4" /> {post.likes}</span>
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