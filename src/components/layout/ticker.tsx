"use client"

import { TICKER_DATA } from "@/lib/mock-data"

export const CryptoTicker = () => {
  return (
    <div className="w-full bg-black border-b border-primary/20 py-2 overflow-hidden whitespace-nowrap z-[70] font-code relative">
      <div className="absolute inset-0 grid-bg-dense opacity-[0.05] pointer-events-none" />
      <div className="flex animate-ticker hover:pause">
        {[...TICKER_DATA, ...TICKER_DATA].map((item, idx) => (
          <div key={idx} className="inline-flex items-center mx-16 gap-3">
            <span className="text-white/20 text-[9px] font-bold uppercase tracking-[0.3em]">Node_Sig:</span>
            <span className="text-primary text-[10px] font-bold tracking-widest">{item.pair}</span>
            <span className="text-white text-[10px] font-bold tracking-tighter">{item.price}</span>
            <span className={item.change.startsWith('+') ? 'text-primary text-[10px] font-bold' : 'text-tertiary text-[10px] font-bold'}>
              {item.change}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}