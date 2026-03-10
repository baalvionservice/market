
"use client"

import { TICKER_DATA } from "@/lib/mock-data"

export const CryptoTicker = () => {
  return (
    <div className="w-full bg-black/80 border-b border-white/5 py-2 overflow-hidden whitespace-nowrap z-50">
      <div className="flex animate-ticker hover:pause">
        {[...TICKER_DATA, ...TICKER_DATA].map((item, idx) => (
          <div key={idx} className="inline-flex items-center mx-8 gap-3">
            <span className="text-white font-mono text-xs font-bold">{item.pair}</span>
            <span className="text-white/60 font-mono text-xs">{item.price}</span>
            <span className={item.change.startsWith('+') ? 'text-success text-xs' : 'text-destructive text-xs'}>
              {item.change}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
