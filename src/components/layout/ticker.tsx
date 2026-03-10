"use client"

import { TICKER_DATA } from "@/lib/mock-data"

export const CryptoTicker = () => {
  return (
    <div className="w-full bg-muted border-b border-border py-1.5 overflow-hidden whitespace-nowrap z-[70] relative">
      <div className="flex animate-ticker hover:pause">
        {[...TICKER_DATA, ...TICKER_DATA].map((item, idx) => (
          <div key={idx} className="inline-flex items-center mx-12 gap-2">
            <span className="text-muted-foreground text-[10px] font-bold uppercase tracking-wider">{item.pair}:</span>
            <span className="text-white text-[10px] font-bold tracking-tight">{item.price}</span>
            <span className={item.change.startsWith('+') ? 'text-primary text-[10px] font-bold' : 'text-destructive text-[10px] font-bold'}>
              {item.change}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}