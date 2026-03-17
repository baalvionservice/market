
"use client"

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Users, MessageSquare, ChevronRight, Hash, ShieldCheck, Lock, Activity, Zap, Star, CheckCircle2, Flame, Award } from "lucide-react";
import Link from "next/link";
import { REGIONS } from "@/data/mockData";
import { cn } from "@/lib/utils";
import { NexusBadge } from "@/components/ui/nexus-card";

/**
 * @fileOverview Forum Hub Landing with Entrance Animation and "Interesting Topics" section.
 */

const INTERESTING_TOPICS = [
  {
    id: 1,
    image: "https://picsum.photos/seed/topic1/100/100",
    badges: [
      { text: "INTERESTING", color: "bg-[#ffd700] text-black" },
      { text: "EDUCATION", color: "bg-[#e67e22] text-white" }
    ],
    title: "Carding from WWH-CLUB",
    meta: "New group 04/13/26 | v3"
  },
  {
    id: 2,
    image: "https://picsum.photos/seed/topic2/100/100",
    badges: [
      { text: "Verified", color: "bg-[#27ae60] text-white", icon: <CheckCircle2 size={10} /> }
    ],
    title: "Sombrero Checker — Your cards will live forever!",
    meta: "(New bot https://t.me/SombreroV2_bot)"
  },
  {
    id: 3,
    image: "https://picsum.photos/seed/topic3/100/100",
    badges: [
      { text: "Verified", color: "bg-[#27ae60] text-white", icon: <CheckCircle2 size={10} /> },
      { text: "Ruby", color: "bg-[#e91e63] text-white", icon: <Award size={10} /> }
    ],
    title: "⚡⚡⚡ BAN Instagram, WhatsApp, FB, YouTube, Twitter & TikTok ⚡⚡⚡",
    meta: "- 🔥 Block Instagram, 🔥 Twitter and TikTok, WhatsApp, FB, 🔥 YouTube messengers",
    isHighlighted: true
  },
  {
    id: 4,
    image: "https://picsum.photos/seed/topic4/100/100",
    badges: [],
    title: "CLOUD&CASHOUT - WE WORK IN THE USA FROM THE USA.",
    meta: ""
  },
  {
    id: 5,
    image: "https://picsum.photos/seed/topic5/100/100",
    badges: [
      { text: "Paid section", color: "bg-[#9b59b6] text-white" },
      { text: "VIP", color: "bg-[#1abc9c] text-white", icon: <Crown size={10} /> },
      { text: "Ruby", color: "bg-[#e91e63] text-white", icon: <Award size={10} /> }
    ],
    title: "Remus - 24/7 support, a stealer with unique functionality, 90% typing accuracy, even a child can figure it out",
    meta: ""
  }
];

export default function ForumHubPage() {
  const [isVerifying, setIsVerifying] = useState(true);
  const [progress, setProgress] = useState(0);
  const regions = REGIONS;

  useEffect(() => {
    if (isVerifying) {
      const timer = setInterval(() => {
        setProgress(prev => {
          if (prev >= 100) {
            clearInterval(timer);
            setTimeout(() => setIsVerifying(false), 800);
            return 100;
          }
          return prev + Math.floor(Math.random() * 15) + 5;
        });
      }, 150);
      return () => clearInterval(timer);
    }
  }, [isVerifying]);

  return (
    <div className="relative min-h-screen">
      <AnimatePresence mode="wait">
        {isVerifying ? (
          <motion.div 
            key="loader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
            transition={{ duration: 0.5 }}
            className="fixed inset-0 z-[500] bg-[#0A0A0F] flex flex-col items-center justify-center p-6"
          >
            <div className="w-full max-w-md space-y-12 text-center">
              <motion.div 
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                className="text-4xl md:text-5xl font-black tracking-tighter flex flex-col items-center leading-none"
              >
                <span className="text-white uppercase">Market</span>
                <span className="text-[#FF3D57] uppercase relative mt-2">
                  Underworld
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${progress}%` }}
                    className="absolute bottom-0 left-0 h-1 bg-[#FF3D57] shadow-[0_0_15px_#FF3D57]"
                  />
                </span>
              </motion.div>

              <div className="relative w-24 h-40 mx-auto">
                <div className="absolute inset-0 border-4 border-white/10 rounded-2xl overflow-hidden bg-white/5">
                  <motion.div 
                    initial={{ height: "0%" }}
                    animate={{ height: `${progress}%` }}
                    className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-[#FF3D57] to-[#FF6584]"
                  >
                    <div className="absolute top-0 left-0 right-0 h-4 bg-white/20 animate-pulse" />
                  </motion.div>
                </div>
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-8 h-6 bg-white/10 rounded-t-lg border-2 border-white/5" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-xl font-mono font-bold text-white drop-shadow-md">{progress}%</span>
                </div>
              </div>

              <div className="space-y-4">
                <h2 className="text-xl font-bold text-white flex items-center justify-center gap-3">
                  <Activity className="w-5 h-5 text-[#FF3D57] animate-pulse" />
                  Checking your browser
                </h2>
                <div className="space-y-1">
                  <p className="text-gray-500 text-sm font-medium">Please wait, verifying your connection...</p>
                  <p className="text-gray-600 text-xs uppercase tracking-widest font-bold">Encrypted Tunnel Handshake in Progress</p>
                </div>
              </div>
            </div>

            <div className="absolute bottom-12 flex items-center gap-4 text-[10px] font-bold text-gray-700 uppercase tracking-[0.3em]">
              <Lock className="w-3 h-3" /> Encrypted Access Protocol
            </div>
          </motion.div>
        ) : (
          <motion.div 
            key="content"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="container max-w-[1440px] mx-auto px-6 pt-20 pb-32"
          >
            <header className="mb-20 space-y-8">
              <div className="flex items-center gap-3 text-[#FF3D57] font-bold text-[12px] uppercase tracking-[0.2em]">
                <Hash className="w-4 h-4" /> COMMUNITY INTELLIGENCE
              </div>
              <h1 className="text-6xl md:text-8xl font-bold tracking-tight text-white leading-[0.9]">
                Regional <span className="text-[#FF3D57]">Hubs.</span>
              </h1>
              <p className="text-xl text-gray-400 max-w-2xl font-medium">
                Connect with localized discussion nodes and trade signals across the global network.
              </p>
            </header>

            {/* Interesting Topics Section */}
            <section className="mb-24">
              <div className="bg-[#111b26] border border-white/10 rounded-t-lg">
                <div className="px-6 py-3 bg-[#1a2634] border-b border-white/5 rounded-t-lg">
                  <h2 className="text-lg font-bold text-gray-300">Interesting topics</h2>
                </div>
                <div className="divide-y divide-white/5">
                  {INTERESTING_TOPICS.map((topic) => (
                    <div 
                      key={topic.id} 
                      className={cn(
                        "flex items-center gap-4 p-4 hover:bg-white/[0.02] transition-colors",
                        topic.isHighlighted && "bg-pink-500/[0.03]"
                      )}
                    >
                      <div className="w-12 h-12 rounded-lg overflow-hidden border border-white/10 shrink-0">
                        <img src={topic.image} alt="" className="w-full h-full object-cover" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-2 mb-1">
                          {topic.badges.map((badge, idx) => (
                            <span 
                              key={idx} 
                              className={cn(
                                "text-[9px] font-black px-1.5 py-0.5 rounded-sm uppercase flex items-center gap-1",
                                badge.color
                              )}
                            >
                              {badge.icon}
                              {badge.text}
                            </span>
                          ))}
                          <h3 className="text-sm font-bold text-gray-200 hover:text-blue-400 cursor-pointer transition-colors truncate">
                            {topic.title}
                          </h3>
                        </div>
                        {topic.meta && (
                          <p className="text-xs text-gray-500 font-medium truncate">
                            {topic.meta}
                          </p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
                {/* Reaction Footer */}
                <div className="px-6 py-2 bg-[#1a2634]/50 border-t border-white/5 rounded-b-lg flex items-center gap-3">
                  <div className="flex items-center gap-1">
                    <span className="text-sm">👍</span>
                    <span className="text-sm">😊</span>
                  </div>
                  <div className="text-[11px] font-medium text-gray-500">
                    This was responded <span className="text-blue-400 hover:underline cursor-pointer">tolbragimov</span>, <span className="text-blue-400 hover:underline cursor-pointer">right decision</span>, <span className="text-blue-400 hover:underline cursor-pointer">Machete Trahoand</span> <span className="font-bold">44 others</span>
                  </div>
                </div>
              </div>
            </section>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {regions.map((reg) => (
                <Link key={reg.id} href={`/forum/${reg.id}`}>
                  <div className="mu-card group h-full flex flex-col p-10 relative overflow-hidden bg-[#111118] border border-white/5 hover:border-[#FF3D57]/40 transition-all duration-500">
                    <div className="absolute top-0 right-0 p-8 text-6xl opacity-5 group-hover:opacity-10 group-hover:scale-110 transition-all">
                      {reg.icon}
                    </div>
                    <div className="text-5xl mb-8 group-hover:scale-110 transition-transform duration-500 inline-block">{reg.icon}</div>
                    <h2 className="text-3xl font-bold mb-4 text-white group-hover:text-[#FF3D57] transition-colors">{reg.name}</h2>
                    <p className="text-gray-500 text-sm leading-relaxed mb-10 flex-1 font-medium">
                      {reg.description}
                    </p>
                    <div className="flex items-center justify-between pt-8 border-t border-white/5 mt-auto">
                      <div className="flex items-center gap-6 font-mono text-[11px] font-bold text-gray-600 uppercase tracking-widest">
                        <span className="flex items-center gap-2">
                          <Users className="w-4 h-4 text-blue-500" /> {reg.teachers} Nodes
                        </span>
                        <span className="flex items-center gap-2">
                          <MessageSquare className="w-4 h-4 text-[#FF3D57]" /> {reg.sessions} Threads
                        </span>
                      </div>
                      <ChevronRight className="w-5 h-5 text-gray-700 group-hover:text-white group-hover:translate-x-1 transition-all" />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function Crown(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="m2 4 3 12h14l3-12-6 7-4-7-4 7-6-7zm3 16h14" />
    </svg>
  )
}
