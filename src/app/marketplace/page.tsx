
"use client"

import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FilterSidebar } from '@/components/marketplace/filter-sidebar';
import { TeacherCard } from '@/components/marketplace/teacher-card';
import { Navbar } from '@/components/layout/navbar';
import { Footer } from '@/components/layout/footer';
import { Search, Globe, Zap, ShieldCheck, ChevronRight, BarChart3, Terminal, SlidersHorizontal } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function MarketplacePage() {
  const [teachers, setTeachers] = useState<any[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [filters, setFilters] = useState<any>({ region: 'all' });
  const [page, setPage] = useState(1);

  const fetchTeachers = useCallback(async (query: string, currentFilters: any) => {
    setIsLoading(true);
    try {
      // Simulate API call with query params
      const params = new URLSearchParams({
        q: query,
        ...currentFilters,
        page: page.toString()
      });
      
      const response = await fetch(`/api/teachers?${params.toString()}`);
      const result = await response.json();
      
      if (result.success) {
        setTeachers(result.data);
      }
    } catch (error) {
      console.error("Failed to sync node data:", error);
    } finally {
      setIsLoading(false);
    }
  }, [page]);

  // Debounced search logic
  useEffect(() => {
    const timer = setTimeout(() => {
      fetchTeachers(searchQuery, filters);
    }, 300);
    return () => clearTimeout(timer);
  }, [searchQuery, filters, fetchTeachers]);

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
                Operator <span className="text-brand-green">Market.</span>
              </h1>
              <p className="text-[#6B7280] text-xl font-medium max-w-2xl leading-relaxed">
                Direct access to 343 elite operators across 7 global nodes. 
                Authenticated peer-to-peer knowledge exchange.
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
                  placeholder="Search identity, subject, or node location..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full h-16 bg-transparent border-none text-xl font-bold text-white placeholder:text-gray-700 focus:ring-0"
                />
              </div>
              <button className="h-16 px-12 nexus-gradient-bg text-black font-bold uppercase tracking-widest text-sm rounded-[2rem] shadow-xl hover:scale-[1.02] transition-transform">
                Execute Query
              </button>
            </div>
          </div>
        </header>

        <div className="flex flex-col lg:flex-row gap-16">
          {/* Operations Sidebar */}
          <aside className="hidden lg:block">
            <div className="sticky top-32">
              <FilterSidebar onFilterChange={(f) => setFilters(f)} />
            </div>
          </aside>

          {/* Teacher Grid Nodes */}
          <div className="flex-1 space-y-12">
            <div className="flex items-center justify-between border-b border-white/5 pb-8">
              <div className="flex items-center gap-4">
                <h2 className="text-2xl font-bold">Node Registry</h2>
                <span className="bg-white/5 text-gray-500 px-3 py-1 rounded-lg text-xs font-bold font-mono">
                  {isLoading ? '--' : teachers.length} Matches Found
                </span>
              </div>
              <div className="flex gap-3">
                <button className="lg:hidden p-3 bg-white/5 border border-white/10 rounded-xl text-gray-500"><SlidersHorizontal size={20} /></button>
                <div className="flex p-1 bg-white/5 rounded-xl border border-white/10">
                  {['Grid', 'List'].map(mode => (
                    <button key={mode} className="px-4 py-2 rounded-lg text-[10px] font-bold uppercase text-gray-500 hover:text-white transition-all">{mode}</button>
                  ))}
                </div>
              </div>
            </div>

            {isLoading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
                {Array.from({ length: 6 }).map((_, i) => (
                  <div key={i} className="aspect-[3/4] rounded-3xl bg-white/5 animate-pulse" />
                ))}
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
                  {teachers.map((teacher, i) => (
                    <TeacherCard key={teacher.id} teacher={teacher} index={i} />
                  ))}
                </div>

                {teachers.length === 0 && (
                  <div className="py-32 flex flex-col items-center text-center space-y-6">
                    <div className="w-20 h-20 rounded-[2.5rem] bg-white/5 border border-white/10 flex items-center justify-center text-gray-700">
                      <Terminal size={40} />
                    </div>
                    <div className="space-y-2">
                      <h3 className="text-xl font-bold text-gray-400">Zero matches found in this node segment.</h3>
                      <p className="text-sm text-gray-600">Try broadening your search parameters or selecting "All Regions".</p>
                    </div>
                  </div>
                )}
              </>
            )}

            {/* Pagination Protocol */}
            <div className="pt-20 border-t border-white/5 flex flex-col items-center gap-8">
              <div className="flex gap-2">
                {[1, 2, 3, '...', 12].map((p, i) => (
                  <button 
                    key={i} 
                    onClick={() => typeof p === 'number' && setPage(p)}
                    className={cn(
                      "w-12 h-12 rounded-xl flex items-center justify-center text-sm font-bold border transition-all",
                      page === p ? "nexus-gradient-bg text-black border-none shadow-lg" : "bg-white/5 border-white/10 text-gray-500 hover:text-white"
                    )}
                  >
                    {p}
                  </button>
                ))}
              </div>
              <p className="text-[10px] font-bold text-gray-600 uppercase tracking-widest">Protocol Sync: Operational • Local Registry Only</p>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
