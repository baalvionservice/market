"use client"

import React, { useState, useEffect } from 'react';
import { FilterSidebar } from '@/components/marketplace/filter-sidebar';
import { TeacherCard } from '@/components/marketplace/teacher-card';
import { Navbar } from '@/components/layout/navbar';
import { Footer } from '@/components/layout/footer';
import { Search, Globe, Users, Zap, ShieldCheck, ChevronRight, BarChart3, Terminal } from 'lucide-react';
import { motion } from 'framer-motion';
import { REGIONS } from '@/lib/location-data';
import { cn } from '@/lib/utils';

export default function MarketplacePage() {
  const [teachers, setTeachers] = useState<any[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate API fetch
    const loadData = async () => {
      setIsLoading(true);
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const mockTeachers = Array.from({ length: 12 }).map((_, i) => ({
        id: `T-${i}`,
        name: i % 2 === 0 ? "Dr. Priya Sharma" : "Master Yuki Tanaka",
        avatar: `https://picsum.photos/seed/teacher${i}/400/400`,
        region: i % 2 === 0 ? "South Asia" : "East Asia & Pacific",
        country: i % 2 === 0 ? "India" : "Japan",
        subjects: i % 2 === 0 ? ["Chemistry", "Lab Protocol"] : ["Calculus", "Physics"],
        rating: 4.9,
        pricePerHour: 25 + (i * 5),
        isLive: i % 3 === 0,
        isVerified: true,
        bio: "Specializing in high-performance learning protocols and competitive exam strategies."
      }));
      
      setTeachers(mockTeachers);
      setIsLoading(false);
    };

    loadData();
  }, []);

  return (
    <div className="min-h-screen bg-[#0A0A0F] text-white">
      <Navbar />
      
      <main className="container max-w-[1600px] mx-auto px-10 pt-44 pb-32">
        {/* Header Protocols */}
        <header className="mb-20 space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
            <div className="space-y-4">
              <div className="flex items-center gap-3 text-brand-green font-bold text-xs uppercase tracking-[0.3em]">
                <Globe className="w-4 h-4" /> Global Intelligence Node
              </div>
              <h1 className="text-6xl md:text-8xl font-bold tracking-tight leading-none italic font-display">
                Teacher <span className="text-brand-green">Marketplace.</span>
              </h1>
              <p className="text-[#6B7280] text-xl font-medium max-w-2xl leading-relaxed">
                Network access granted to 343 expert operators across 7 global regions. Filter by node or professional protocol.
              </p>
            </div>
            
            <div className="hidden lg:grid grid-cols-2 gap-4 w-80">
              <div className="p-5 bg-white/5 border border-white/10 rounded-2xl">
                <div className="text-[10px] font-bold text-gray-500 uppercase mb-1">Live Operators</div>
                <div className="text-2xl font-bold text-red-500 animate-pulse">42</div>
              </div>
              <div className="p-5 bg-white/5 border border-white/10 rounded-2xl">
                <div className="text-[10px] font-bold text-gray-500 uppercase mb-1">Global Load</div>
                <div className="text-2xl font-bold text-brand-green font-mono">92%</div>
              </div>
            </div>
          </div>

          {/* Unified Search Protocol */}
          <div className="relative group">
            <div className="absolute inset-0 bg-brand-green/5 blur-3xl opacity-0 group-focus-within:opacity-100 transition-opacity" />
            <div className="relative flex items-center bg-white/5 border border-white/10 rounded-[2.5rem] p-2 focus-within:border-brand-green/50 transition-all shadow-2xl">
              <div className="flex-1 flex items-center px-6 gap-4">
                <Search className="w-6 h-6 text-gray-500 group-focus-within:text-brand-green transition-colors" />
                <input 
                  type="text" 
                  placeholder="Search operator name, subject, node ID..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full h-16 bg-transparent border-none text-xl font-bold text-white placeholder:text-gray-700 focus:ring-0"
                />
              </div>
              <button className="h-16 px-12 nexus-gradient-bg text-black font-bold uppercase tracking-widest text-sm rounded-[2rem] shadow-xl">
                Execute Search
              </button>
            </div>
          </div>
        </header>

        <div className="flex flex-col lg:flex-row gap-16">
          {/* Operations Sidebar */}
          <aside className="hidden lg:block">
            <div className="sticky top-32">
              <FilterSidebar onFilterChange={(f) => console.log(f)} />
            </div>
          </aside>

          {/* Teacher Grid Nodes */}
          <div className="flex-1 space-y-12">
            <div className="flex items-center justify-between border-b border-white/5 pb-8">
              <div className="flex items-center gap-4">
                <h2 className="text-2xl font-bold">Operator Registry</h2>
                <span className="bg-white/5 text-gray-500 px-3 py-1 rounded-lg text-xs font-bold font-mono">
                  {isLoading ? '--' : teachers.length} Nodes Found
                </span>
              </div>
              <div className="flex gap-3">
                {['Grid', 'List'].map(mode => (
                  <button key={mode} className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-[10px] font-bold uppercase text-gray-500 hover:text-white transition-all">{mode}</button>
                ))}
              </div>
            </div>

            {isLoading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
                {Array.from({ length: 6 }).map((_, i) => (
                  <div key={i} className="aspect-[3/4] rounded-3xl bg-white/5 animate-pulse" />
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
                {teachers.map((teacher, i) => (
                  <TeacherCard key={teacher.id} teacher={teacher} index={i} />
                ))}
              </div>
            )}

            {/* Pagination Protocol */}
            <div className="pt-20 border-t border-white/5 flex flex-col items-center gap-8">
              <div className="flex gap-2">
                {[1, 2, 3, '...', 12].map((p, i) => (
                  <button 
                    key={i} 
                    className={cn(
                      "w-12 h-12 rounded-xl flex items-center justify-center text-sm font-bold border transition-all",
                      p === 1 ? "nexus-gradient-bg text-black border-none shadow-lg" : "bg-white/5 border-white/10 text-gray-500 hover:text-white"
                    )}
                  >
                    {p}
                  </button>
                ))}
              </div>
              <p className="text-[10px] font-bold text-gray-600 uppercase tracking-widest">Platform Sync: Operational • Page 1 of 12</p>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}