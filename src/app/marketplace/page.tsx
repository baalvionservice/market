import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { NexusCard, NexusBadge } from "@/components/ui/nexus-card";
import { NexusButton } from "@/components/ui/nexus-button";
import { Search, Filter, ShoppingBag, ArrowRight } from "lucide-react";
import Link from "next/link";
import { MARKETPLACE_LISTINGS } from "@/lib/api-mock";

export default async function MarketplacePage() {
  const listings = MARKETPLACE_LISTINGS;

  return (
    <div className="min-h-screen bg-[hsl(var(--bg-base))]">
      <Navbar />
      
      <main className="container max-w-[1440px] mx-auto px-6 pt-44 pb-32">
        <header className="mb-20 space-y-6">
          <div className="flex items-center gap-3 text-[hsl(var(--green-neon))] font-bold text-[12px] uppercase tracking-[0.2em]">
            <ShoppingBag className="w-4 h-4" /> GLOBAL TRADE NODE
          </div>
          <h1 className="text-6xl md:text-7xl font-bold tracking-tight text-white leading-[1.05]">
            Market <span className="text-[hsl(var(--green-neon))]">Opportunities.</span>
          </h1>
          <p className="text-xl text-[hsl(var(--text-secondary))] max-w-2xl leading-relaxed">
            Browse vetted products, services, and trade intelligence in a data-forward directory.
          </p>
        </header>

        {/* Filter Bar */}
        <div className="flex flex-col md:flex-row items-center gap-4 mb-12 py-4 border-y border-[hsl(var(--bg-border))] bg-black/20">
          <div className="relative flex-1 group w-full">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[hsl(var(--text-muted))]" />
            <input 
              placeholder="Search intelligence nodes..." 
              className="pl-11 h-12 w-full bg-transparent border-none text-[15px] focus:outline-none focus:ring-0 text-white placeholder:text-[hsl(var(--text-ghost))] mono"
            />
          </div>
          <div className="h-8 w-px bg-[hsl(var(--bg-border))] hidden md:block" />
          <div className="flex items-center gap-2 px-4 w-full md:w-auto">
            <NexusButton variant="outline" size="sm" className="w-full md:w-auto">Category</NexusButton>
            <NexusButton variant="outline" size="sm" className="w-full md:w-auto">Region</NexusButton>
          </div>
        </div>

        {/* Listings Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {listings.map((item, i) => (
            <NexusCard key={item.id} className="flex flex-col h-full group p-0 overflow-hidden">
              <div className="p-8 space-y-6">
                <div className="flex items-center justify-between">
                  <NexusBadge variant="info">{item.category}</NexusBadge>
                  <span className="mono font-bold text-[hsl(var(--green-neon))]">{item.price || 'NEGOTIABLE'}</span>
                </div>
                <h2 className="text-2xl font-bold text-white group-hover:text-[hsl(var(--green-neon))] transition-colors">{item.title}</h2>
                <p className="text-sm text-[hsl(var(--text-secondary))] leading-relaxed flex-1">
                  {item.description}
                </p>
                <div className="flex items-center justify-between pt-6 border-t border-[hsl(var(--bg-border))]">
                  <div className="flex flex-col">
                    <span className="text-[10px] font-bold text-[hsl(var(--text-muted))] uppercase tracking-widest">USER ROLE</span>
                    <span className="text-sm font-bold text-white uppercase">{item.userType}</span>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] font-bold text-[hsl(var(--text-muted))] uppercase tracking-widest">REGION</span>
                    <span className="text-sm font-bold text-white uppercase block">{item.region}</span>
                  </div>
                </div>
              </div>
              <button className="w-full h-14 bg-[hsl(var(--bg-elevated))] border-t border-[hsl(var(--bg-border))] text-[12px] font-bold uppercase tracking-widest text-white hover:bg-[hsl(var(--green-neon))] hover:text-black transition-all flex items-center justify-center gap-2">
                Initiate Connection <ArrowRight className="w-4 h-4" />
              </button>
            </NexusCard>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}
