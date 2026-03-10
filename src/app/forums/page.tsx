"use client"

import { useState, useEffect } from "react"
import { FORUM_THREADS, FORUM_CATEGORIES } from "@/lib/mock-forum-data"
import { REGIONS_DATA } from "@/lib/mock-data"
import { NexusCard, NexusBadge } from "@/components/ui/nexus-card"
import { NexusButton } from "@/components/ui/nexus-button"
import { 
  MessageSquare, 
  Eye, 
  Heart, 
  Search, 
  TrendingUp, 
  Globe, 
  Users, 
  Pin, 
  Lock, 
  Flame, 
  CheckCircle2,
  ChevronRight,
  Hash,
  Plus
} from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import Link from "next/link"

export default function ForumsHome() {
  const [mounted, setMounted] = useState(false);
  const [activeCategory, setActiveCategory] = useState("All");

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div className="pb-32">
      {/* Hero Section */}
      <section className="relative pt-44 pb-20 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[600px] h-[600px] bg-cyan-600/10 rounded-full blur-[120px]" />
          <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-[600px] h-[600px] bg-purple-600/10 rounded-full blur-[120px]" />
          <div className="absolute inset-0 opacity-[0.02]" style={{ backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
        </div>

        <div className="container mx-auto px-6 relative z-10 text-center max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center gap-8"
          >
            <NexusBadge variant="info" className="bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 px-5 py-2">
              🌍 Global Community • 7 Regions
            </NexusBadge>

            <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-[1.1]">
              The NEXUS <br />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-purple-500">Global Intel</span>
            </h1>

            <p className="text-gray-400 text-xl font-medium max-w-2xl mx-auto leading-relaxed">
              Connect with students and teachers across 7 world regions. Share knowledge, discuss methods, and join exclusive VIP sections.
            </p>

            <div className="w-full max-w-2xl mt-8">
              <div className="flex items-center gap-4 bg-white/5 backdrop-blur-xl p-2 rounded-2xl border border-white/10 shadow-2xl focus-within:border-cyan-500/50 transition-all">
                <div className="flex-1 relative">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                  <input 
                    type="text" 
                    placeholder="Search forums, threads, topics..."
                    className="w-full bg-transparent border-none focus:ring-0 pl-12 pr-4 py-3 text-white placeholder:text-gray-500 font-medium"
                  />
                </div>
                <NexusButton className="bg-gradient-to-r from-cyan-600 to-blue-600 px-8 h-12">Search</NexusButton>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-12 mt-12">
              {[
                { label: 'Posts', val: '12,847', icon: MessageSquare },
                { label: 'Members', val: '3,430', icon: Users },
                { label: 'Online', val: '247', icon: Globe },
                { label: 'Threads', val: '1,240', icon: Hash },
              ].map((stat, i) => (
                <div key={i} className="text-center">
                  <div className="text-2xl font-bold mb-1">{stat.val}</div>
                  <div className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">{stat.label}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      <main className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-16">
          {/* Main Content */}
          <div className="flex-1 space-y-20">
            
            {/* Trending Section */}
            <section>
              <h2 className="text-2xl font-bold mb-10 flex items-center gap-3">
                <TrendingUp className="w-6 h-6 text-cyan-400" /> Trending Intel
              </h2>
              <div className="flex gap-6 overflow-x-auto no-scrollbar pb-6 -mx-6 px-6">
                {FORUM_THREADS.slice(1, 5).map((thread, idx) => (
                  <motion.div 
                    key={thread.id}
                    whileHover={{ y: -5 }}
                    className="min-w-[320px] max-w-[320px]"
                  >
                    <NexusCard className="p-8 h-full border-white/5 bg-white/[0.02] hover:bg-white/[0.04] hover:border-cyan-500/20 transition-all flex flex-col">
                      <div className="flex justify-between items-start mb-6">
                        <div className="text-4xl font-bold text-white/5 italic">#{idx + 1}</div>
                        <NexusBadge className="bg-cyan-500/10 text-cyan-400 border-none text-[9px]">
                          {thread.isHot ? '🔥 HOT' : 'NEW'}
                        </NexusBadge>
                      </div>
                      <h3 className="text-lg font-bold mb-4 line-clamp-2 hover:text-cyan-400 transition-colors cursor-pointer">
                        {thread.title}
                      </h3>
                      <div className="mt-auto pt-6 border-t border-white/5 flex items-center justify-between text-gray-500">
                        <div className="text-[10px] font-bold uppercase tracking-widest">{thread.replies} Replies</div>
                        <div className="flex -space-x-2">
                          {[1, 2, 3].map(i => (
                            <div key={i} className="w-6 h-6 rounded-full border border-[#0A0A0F] overflow-hidden bg-gray-800">
                              <img src={`https://picsum.photos/seed/user-${i}/50/50`} alt="user" />
                            </div>
                          ))}
                        </div>
                      </div>
                    </NexusCard>
                  </motion.div>
                ))}
              </div>
            </section>

            {/* Regional Boards */}
            <section>
              <h2 className="text-2xl font-bold mb-10 flex items-center gap-3">
                <Globe className="w-6 h-6 text-cyan-400" /> Browse by Region
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {REGIONS_DATA.map((region) => (
                  <Link key={region.id} href={`/forums/${region.id}`}>
                    <NexusCard className="group p-8 border-white/5 bg-white/[0.02] hover:bg-white/[0.04] hover:border-cyan-500/30 transition-all cursor-pointer relative overflow-hidden">
                      <div className="absolute top-0 right-0 w-32 h-32 opacity-[0.03] group-hover:opacity-[0.08] transition-opacity rounded-full -mr-16 -mt-16" 
                           style={{ backgroundColor: region.color }} />
                      
                      <div className="flex items-center gap-6 mb-8">
                        <div className="text-5xl">{region.icon}</div>
                        <div>
                          <h3 className="text-xl font-bold group-hover:text-cyan-400 transition-colors">{region.name}</h3>
                          <p className="text-xs text-gray-500 font-medium">Discussions for students and teachers across {region.name}.</p>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-6 pt-6 border-t border-white/5">
                        <div>
                          <div className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-1">Threads</div>
                          <div className="text-lg font-bold">{Math.floor(Math.random() * 2000) + 500}</div>
                        </div>
                        <div>
                          <div className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-1">Online</div>
                          <div className="text-lg font-bold flex items-center gap-2">
                            <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                            {Math.floor(Math.random() * 300) + 50}
                          </div>
                        </div>
                      </div>
                    </NexusCard>
                  </Link>
                ))}
              </div>
            </section>

            {/* Latest Feed */}
            <section>
              <div className="flex items-center justify-between mb-10">
                <h2 className="text-2xl font-bold flex items-center gap-3">
                  <MessageSquare className="w-6 h-6 text-cyan-400" /> Latest Intel
                </h2>
                <div className="flex gap-4 p-1 bg-white/5 rounded-xl border border-white/5">
                  {['🔥 Hot', '🆕 New', '👁️ Viewed'].map((tab) => (
                    <button key={tab} className="px-4 py-2 rounded-lg text-[10px] font-bold uppercase text-gray-500 hover:text-white transition-all">
                      {tab}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                {FORUM_THREADS.map((thread) => (
                  <NexusCard key={thread.id} className="p-6 border-white/5 bg-white/[0.01] hover:bg-white/[0.03] transition-all group cursor-pointer relative overflow-hidden">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                      <div className="flex-1 flex gap-6">
                        <div className="hidden md:flex flex-col items-center justify-center gap-1 w-12 text-gray-600">
                          <Eye className="w-4 h-4" />
                          <span className="text-[10px] font-bold">{thread.views}</span>
                        </div>
                        <div className="flex-1 space-y-2">
                          <div className="flex items-center gap-3 flex-wrap">
                            {thread.isPinned && <Pin className="w-3.5 h-3.5 text-blue-400" />}
                            {thread.isVip && <Lock className="w-3.5 h-3.5 text-amber-500" />}
                            {thread.isHot && <Flame className="w-3.5 h-3.5 text-red-500" />}
                            <h3 className="text-lg font-bold text-white group-hover:text-cyan-400 transition-colors leading-tight">
                              {thread.title}
                            </h3>
                          </div>
                          <div className="flex items-center gap-4 text-[10px] font-bold text-gray-500 uppercase tracking-widest">
                            <span className="flex items-center gap-1.5 text-cyan-500/80">{thread.category}</span>
                            <span className="w-1 h-1 bg-white/10 rounded-full" />
                            <span>{thread.author.name}</span>
                            <span className="w-1 h-1 bg-white/10 rounded-full" />
                            <span>{new Date(thread.timestamp).toLocaleDateString()}</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-8 pl-12 md:pl-0 border-l border-white/5">
                        <div className="text-center w-16">
                          <div className="text-xl font-bold">{thread.replies}</div>
                          <div className="text-[9px] font-bold text-gray-600 uppercase">Replies</div>
                        </div>
                        <div className="text-center w-16">
                          <div className="text-xl font-bold">{thread.likes}</div>
                          <div className="text-[9px] font-bold text-gray-600 uppercase">Likes</div>
                        </div>
                        <ChevronRight className="w-5 h-5 text-gray-700 group-hover:text-cyan-400 transition-all group-hover:translate-x-1" />
                      </div>
                    </div>
                    {thread.isVip && <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <NexusButton variant="outline" className="border-amber-500/50 text-amber-500 bg-black/80">Unlock VIP Access</NexusButton>
                    </div>}
                  </NexusCard>
                ))}
              </div>
              
              <div className="mt-12 text-center">
                <NexusButton variant="outline" className="border-white/10 text-gray-500 font-bold px-12 h-14 hover:text-white">
                  Load More Discussions
                </NexusButton>
              </div>
            </section>
          </div>

          {/* Right Sidebar */}
          <aside className="lg:w-80 shrink-0 space-y-12">
            
            {/* VIP Card */}
            <NexusCard className="p-8 border-none bg-gradient-to-br from-amber-500/20 to-transparent relative overflow-hidden ring-1 ring-amber-500/20 group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/10 blur-[40px] rounded-full" />
              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-xl bg-amber-500/20 flex items-center justify-center text-amber-500">
                    <Lock className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-lg text-amber-500">NEXUS VIP</h3>
                </div>
                <p className="text-xs text-gray-400 font-medium leading-relaxed mb-8">
                  Unlock exclusive discussions, private methods, and premium community content.
                </p>
                <div className="space-y-3 mb-10">
                  {['VIP Threads', 'Private Rooms', 'Method PDFs'].map(f => (
                    <div key={f} className="flex items-center gap-2 text-[10px] font-bold text-gray-500">
                      <CheckCircle2 className="w-3.5 h-3.5 text-amber-500" /> {f}
                    </div>
                  ))}
                </div>
                <NexusButton className="w-full bg-amber-500 hover:bg-amber-600 text-white border-none shadow-amber-500/20 font-bold">
                  Upgrade to VIP
                </NexusButton>
              </div>
            </NexusCard>

            {/* Top Contributors */}
            <section>
              <h3 className="text-[11px] font-bold text-gray-500 uppercase tracking-widest mb-8 px-2 flex items-center gap-2">
                <TrendingUp className="w-3.5 h-3.5" /> Top Contributors
              </h3>
              <div className="space-y-6">
                {[
                  { name: 'Priya Sharma', posts: 47, likes: 234, rank: '🥇' },
                  { name: 'James Wright', posts: 38, likes: 198, rank: '🥈' },
                  { name: 'Yuki Tanaka', posts: 31, likes: 187, rank: '🥉' },
                ].map((user, i) => (
                  <div key={i} className="flex items-center justify-between p-4 bg-white/[0.02] border border-white/5 rounded-2xl hover:bg-white/[0.04] transition-all cursor-pointer">
                    <div className="flex items-center gap-4">
                      <div className="text-xl">{user.rank}</div>
                      <div className="w-10 h-10 rounded-full bg-gray-800 border border-white/5 overflow-hidden">
                        <img src={`https://picsum.photos/seed/top-${i}/100/100`} alt={user.name} />
                      </div>
                      <div>
                        <div className="text-xs font-bold">{user.name}</div>
                        <div className="text-[9px] text-gray-500 font-bold uppercase">{user.posts} Posts</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-xs font-bold text-cyan-400">+{user.likes}</div>
                      <div className="text-[8px] text-gray-600 font-bold uppercase">Likes</div>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Rules */}
            <section>
              <h3 className="text-[11px] font-bold text-gray-500 uppercase tracking-widest mb-8 px-2">Community Rules</h3>
              <NexusCard className="p-6 border-white/5 bg-white/[0.01]">
                <ul className="space-y-4">
                  {[
                    'Be respectful to all members',
                    'No spam or self-promotion',
                    'Stay on topic per board',
                    'Use appropriate category tags'
                  ].map((rule, i) => (
                    <li key={i} className="flex gap-3 text-[10px] font-bold text-gray-500 leading-tight">
                      <span className="text-cyan-500">{i + 1}.</span> {rule}
                    </li>
                  ))}
                </ul>
                <button className="w-full mt-6 text-[9px] font-bold text-cyan-500 uppercase tracking-widest hover:underline text-left">Read Full Guidelines →</button>
              </NexusCard>
            </section>
          </aside>
        </div>
      </main>

      {/* Floating Action Button */}
      <motion.button 
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="fixed bottom-10 right-10 z-[100] w-16 h-16 rounded-full bg-gradient-to-r from-cyan-600 to-blue-600 flex items-center justify-center text-white shadow-3xl shadow-cyan-500/20"
      >
        <Plus className="w-8 h-8" />
      </motion.button>
    </div>
  );
}
