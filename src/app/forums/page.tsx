"use client"

import { useState, useEffect } from "react"
import { FORUM_POSTS, REGIONS_DATA } from "@/lib/mock-data"
import { Navbar } from "@/components/layout/navbar"
import { Footer } from "@/components/layout/footer"
import { NexusCard, NexusBadge } from "@/components/ui/nexus-card"
import { NexusButton } from "@/components/ui/nexus-button"
import { MessageSquare, ThumbsUp, Clock, User, ChevronRight, Hash } from "lucide-react"
import { motion } from "framer-motion"

export default function ForumsHome() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div className="min-h-screen bg-[#0A0A0F] text-white selection:bg-blue-500/20">
      <Navbar />
      
      <main className="container mx-auto pt-44 pb-32 px-8 max-w-7xl">
        <header className="mb-20 flex flex-col md:flex-row md:items-end justify-between gap-10">
          <div>
            <NexusBadge variant="info" className="mb-6 bg-white/5 border border-white/10">Global Intelligence Feed</NexusBadge>
            <h1 className="text-5xl font-bold mb-6 tracking-tight">System <span className="nexus-gradient-text">Intel</span></h1>
            <p className="text-gray-400 text-xl max-w-2xl font-medium leading-relaxed">
              Real-time intelligence distribution for the global operator network. Encrypted and borderless.
            </p>
          </div>
          <NexusButton className="nexus-gradient-bg shadow-lg shadow-blue-500/20 px-10 h-14 font-bold">New Discussion</NexusButton>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          {/* Sidebar */}
          <aside className="lg:col-span-3">
            <div className="sticky top-40 space-y-12">
              <div>
                <h3 className="text-[11px] font-bold uppercase tracking-widest text-gray-500 mb-8 px-4">Sectors</h3>
                <div className="space-y-2">
                  {REGIONS_DATA.map(region => (
                    <button key={region.id} className="w-full flex items-center justify-between p-4 rounded-2xl hover:bg-white/5 transition-all group text-left border border-transparent hover:border-white/5">
                      <div className="flex items-center gap-4">
                        <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: region.color }} />
                        <span className="text-[14px] font-bold text-gray-500 group-hover:text-white transition-colors">{region.name}</span>
                      </div>
                      <ChevronRight className="w-4 h-4 text-gray-600 opacity-0 group-hover:opacity-100 transition-all" />
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-[11px] font-bold uppercase tracking-widest text-gray-500 mb-8 px-4">Active Tags</h3>
                <div className="flex flex-wrap gap-2 px-4">
                  {['#privacy', '#quantum', '#arbitrage', '#security'].map(tag => (
                    <span key={tag} className="text-[11px] font-bold px-3 py-1 rounded-full bg-white/5 border border-white/10 text-gray-500 hover:text-blue-400 hover:border-blue-500/30 transition-all cursor-pointer">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </aside>

          {/* Feed */}
          <div className="lg:col-span-9 space-y-6">
            {FORUM_POSTS.map((post, idx) => (
              <motion.div
                key={post.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05 }}
              >
                <NexusCard className="cursor-pointer border-white/5 bg-white/[0.02] hover:bg-white/[0.04] hover:border-blue-500/20 p-10 group transition-all duration-300">
                  <div className="flex flex-col gap-8">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <NexusBadge className="bg-blue-500/10 border border-blue-500/20 text-blue-400">{post.region}</NexusBadge>
                        <span className="text-[12px] text-gray-500 flex items-center gap-2 font-bold uppercase tracking-widest">
                          <Clock className="w-3.5 h-3.5" /> 
                          {mounted ? new Date(post.timestamp).toLocaleDateString() : "..."}
                        </span>
                      </div>
                      <Hash className="w-4 h-4 text-white/5" />
                    </div>
                    <h3 className="text-2xl font-bold text-white group-hover:text-blue-400 transition-colors leading-tight">{post.title}</h3>
                    <div className="flex items-center gap-10 text-gray-500 font-bold text-[13px] uppercase tracking-wider">
                      <span className="flex items-center gap-2.5 hover:text-white transition-colors"><User className="w-4 h-4" /> {post.author}</span>
                      <span className="flex items-center gap-2.5 hover:text-white transition-colors"><MessageSquare className="w-4 h-4" /> {post.comments}</span>
                      <span className="flex items-center gap-2.5 hover:text-white transition-colors"><ThumbsUp className="w-4 h-4" /> {post.likes}</span>
                    </div>
                  </div>
                </NexusCard>
              </motion.div>
            ))}
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
}
