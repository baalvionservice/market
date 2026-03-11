"use client"

import { TICKER_DATA } from "@/lib/mock-data"
import { motion } from "framer-motion"
import { TrendingUp, TrendingDown, Minus } from "lucide-react"

export const CryptoTicker = () => {
  return (
    <div className="fixed top-0 left-0 right-0 h-8 bg-[#050508] border-b border-white/5 z-[150] overflow-hidden whitespace-nowrap hidden md:block">
      <div className="flex h-full items-center animate-ticker">
        {[...TICKER_DATA, ...TICKER_DATA, ...TICKER_DATA].map((item, idx) => (
          <div key={idx} className="inline-flex items-center mx-12 gap-3 group cursor-default">
            <span className="text-[#5A5A7A] text-[10px] font-bold uppercase tracking-widest">{item.pair}</span>
            <span className="text-white text-[11px] font-mono font-bold tracking-tight">${item.price}</span>
            <div className={cn(
              "flex items-center gap-1 text-[10px] font-bold px-1.5 py-0.5 rounded",
              item.change.startsWith('+') ? "text-emerald-400 bg-emerald-500/10" : 
              item.change.startsWith('-') ? "text-red-400 bg-red-500/10" : "text-gray-400 bg-gray-500/10"
            )}>
              {item.change.startsWith('+') ? <TrendingUp className="w-3 h-3" /> : 
               item.change.startsWith('-') ? <TrendingDown className="w-3 h-3" /> : <Minus className="w-3 h-3" />}
              {item.change}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function cn(...inputs: any[]) {
  return inputs.filter(Boolean).join(" ");
}
