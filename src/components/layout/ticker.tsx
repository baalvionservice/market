"use client"

import { TICKER_DATA } from "@/lib/mock-data"

export const CryptoTicker = () => {
  return (
    <div className="w-full bg-black/95 border-b border-primary/20 py-1 overflow-hidden whitespace-nowrap z-50 font-code relative">
      <div className="absolute inset-0 bg-primary/5 pointer-events-none" />
      <div className="flex animate-ticker hover:pause">
        {[...TICKER_DATA, ...TICKER_DATA].map((item, idx) => (
          <div key={idx} className="inline-flex items-center mx-12 gap-2">
            <span className="text-white/40 text-[9px] font-bold uppercase tracking-widest">Node:</span>
            <span className="text-primary text-[10px] font-bold">{item.pair}</span>
            <span className="text-white text-[10px] font-bold">{item.price}</span>
            <span className={item.change.startsWith('+') ? 'text-secondary text-[10px] font-bold' : 'text-tertiary text-[10px] font-bold'}>
              {item.change}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}