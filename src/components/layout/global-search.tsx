"use client"

import { useEffect, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Search, X, Command, GraduationCap, ShoppingBag, MessageSquare } from "lucide-react"
import { NexusCard } from "../ui/nexus-card"

export const GlobalSearch = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");

  useEffect(() => {
    const handleOpen = () => setIsOpen(true);
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsOpen(true);
      }
      if (e.key === 'Escape') setIsOpen(false);
    };

    window.addEventListener('open-global-search', handleOpen);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('open-global-search', handleOpen);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const results = query ? [
    { type: 'Teacher', name: 'Yuki Tanaka', sub: 'Calculus', icon: GraduationCap },
    { type: 'Product', name: 'NEXUS Hoodie', sub: 'Clothing', icon: ShoppingBag },
    { type: 'Intel', name: 'Crypto Wallets 2026', sub: 'Forums', icon: MessageSquare },
  ] : [];

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[300] bg-[#0A0A0F]/90 backdrop-blur-xl flex items-start justify-center pt-32 px-4"
          onClick={() => setIsOpen(false)}
        >
          <motion.div 
            initial={{ scale: 0.95, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.95, y: 20 }}
            className="w-full max-w-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative group">
              <Search className="absolute left-6 top-1/2 -translate-y-1/2 w-6 h-6 text-[#5A5A7A] group-focus-within:text-[#6C63FF] transition-colors" />
              <input 
                autoFocus
                type="text"
                placeholder="Search anything on NEXUS..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="w-full h-20 bg-[#16161F] border border-white/10 rounded-[2rem] pl-16 pr-24 text-xl text-white outline-none focus:border-[#6C63FF] focus:ring-4 focus:ring-[#6C63FF]/10 transition-all shadow-2xl"
              />
              <div className="absolute right-6 top-1/2 -translate-y-1/2 flex items-center gap-2">
                <div className="px-2 py-1 bg-white/5 rounded border border-white/10 text-[10px] font-bold text-[#5A5A7A]">ESC</div>
              </div>
            </div>

            <AnimatePresence>
              {query && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-4 p-4 bg-[#16161F] border border-white/10 rounded-[2rem] shadow-3xl overflow-hidden"
                >
                  <div className="text-[10px] font-bold text-[#5A5A7A] uppercase tracking-widest px-4 mb-4">Results</div>
                  <div className="space-y-2">
                    {results.map((res, i) => (
                      <div key={i} className="flex items-center justify-between p-4 hover:bg-white/5 rounded-2xl transition-colors cursor-pointer group">
                        <div className="flex items-center gap-4">
                          <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-[#5A5A7A] group-hover:text-white transition-colors">
                            <res.icon className="w-5 h-5" />
                          </div>
                          <div>
                            <div className="text-sm font-bold text-white">{res.name}</div>
                            <div className="text-[10px] font-bold text-[#5A5A7A] uppercase">{res.sub} • {res.type}</div>
                          </div>
                        </div>
                        <Command className="w-4 h-4 text-[#5A5A7A] opacity-0 group-hover:opacity-100 transition-opacity" />
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {!query && (
              <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-4 px-4">
                {['Teachers', 'Marketplace', 'Intel', 'Wallet'].map(item => (
                  <button key={item} className="p-4 bg-white/5 border border-white/10 rounded-2xl text-[10px] font-bold text-[#5A5A7A] uppercase tracking-widest hover:border-[#6C63FF] hover:text-white transition-all">
                    {item}
                  </button>
                ))}
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
