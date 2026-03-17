
"use client"

import { use, useState } from "react"
import { FORUM_THREADS, FORUM_REPLIES } from "@/lib/mock-forum-data"
import { NexusCard, NexusBadge } from "@/components/ui/nexus-card"
import { NexusButton } from "@/components/ui/nexus-button"
import { 
  Heart, 
  MessageSquare, 
  ArrowLeft, 
  MoreVertical, 
  Share2, 
  Bookmark,
  CheckCircle2,
  ArrowRight
} from "lucide-react"
import Link from "next/link"
import { notFound } from "next/navigation"

export default function ThreadDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  const thread = FORUM_THREADS.find(t => t.id === resolvedParams.id);
  
  if (!thread) {
    notFound();
  }

  const replies = FORUM_REPLIES.filter(r => r.threadId === thread.id);
  const [liked, setLiked] = useState(false);

  return (
    <div className="pb-32">
      {/* Thread Header */}
      <section className="relative pt-44 pb-12 overflow-hidden border-b border-white/5">
        <div className="container mx-auto px-6">
          <Link href={`/forum/${thread.regionId}`} className="inline-flex items-center gap-2 text-sm font-bold text-gray-500 hover:text-cyan-400 transition-colors mb-12">
            <ArrowLeft className="w-4 h-4" /> Back to Discussions
          </Link>
          
          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <NexusBadge className="bg-cyan-500/10 text-cyan-400 border-none">{thread.category}</NexusBadge>
              <div className="text-[10px] font-bold text-gray-600 uppercase tracking-widest flex items-center gap-2">
                <span className="w-1 h-1 bg-gray-700 rounded-full" />
                Posted {new Date(thread.timestamp).toLocaleDateString()}
              </div>
            </div>
            
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-white leading-tight max-w-5xl">
              {thread.title}
            </h1>

            <div className="flex flex-wrap items-center justify-between gap-8 pt-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full border-2 border-cyan-500/20 p-0.5">
                  <img src={thread.author.avatar} className="w-full h-full rounded-full object-cover" alt={thread.author.name} />
                </div>
                <div>
                  <div className="font-bold flex items-center gap-2">
                    {thread.author.name} <span className="text-xs bg-white/5 px-2 py-0.5 rounded text-gray-500 uppercase font-bold">{thread.author.role}</span>
                  </div>
                  <div className="text-xs text-gray-500 font-bold uppercase tracking-widest">{thread.author.region}</div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <NexusButton 
                  onClick={() => setLiked(!liked)}
                  variant="outline" 
                  className={`border-white/10 h-12 gap-2 ${liked ? 'text-red-500 border-red-500/20' : 'text-gray-500'}`}
                >
                  <Heart className={`w-4 h-4 ${liked ? 'fill-red-500' : ''}`} /> {thread.likes + (liked ? 1 : 0)}
                </NexusButton>
                <NexusButton variant="outline" className="border-white/10 h-12 text-gray-500"><Bookmark className="w-4 h-4" /></NexusButton>
                <NexusButton variant="outline" className="border-white/10 h-12 text-gray-500"><Share2 className="w-4 h-4" /></NexusButton>
                <NexusButton variant="outline" className="border-white/10 h-12 text-gray-500"><MoreVertical className="w-4 h-4" /></NexusButton>
              </div>
            </div>
          </div>
        </div>
      </section>

      <main className="container mx-auto px-6 py-16">
        <div className="flex flex-col lg:flex-row gap-16">
          <div className="flex-1 space-y-12">
            <NexusCard className="p-10 border-white/5 bg-white/[0.02] relative">
              <div className="prose prose-invert max-w-none text-gray-300 text-lg leading-relaxed font-medium">
                {thread.preview}
              </div>
            </NexusCard>

            {/* Replies */}
            {replies.map((reply) => (
              <div key={reply.id} className={`flex flex-col md:flex-row gap-8 p-8 rounded-3xl border ${reply.isBestAnswer ? 'border-emerald-500/20 bg-emerald-500/5' : 'border-white/5 bg-white/[0.01]'}`}>
                <aside className="w-full md:w-48 shrink-0">
                  <div className="flex items-center gap-4">
                    <img src={reply.author.avatar} className="w-12 h-12 rounded-full" alt="" />
                    <div>
                      <div className="font-bold text-sm">{reply.author.name}</div>
                      <div className="text-[9px] text-gray-500 uppercase">{reply.author.role}</div>
                    </div>
                  </div>
                </aside>
                <div className="flex-1 text-gray-400 leading-relaxed">
                  {reply.content}
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
