
import { Navbar } from "@/components/layout/navbar";
import { NexusCard } from "@/components/ui/nexus-card";
import { NexusButton } from "@/components/ui/nexus-button";
import { Listing } from "@/lib/types";
import { Filter, Search, Tag } from "lucide-react";
import { MARKETPLACE_LISTINGS } from "@/lib/api-mock";

async function getListings() {
  // Directly return mock data in Server Component
  return MARKETPLACE_LISTINGS;
}

export default async function MarketplacePage() {
  const listings = await getListings();

  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="absolute inset-0 cyber-grid opacity-10 pointer-events-none" />
      
      <main className="container max-w-7xl mx-auto px-6 pt-40 pb-20 relative z-10">
        <header className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <div className="space-y-4">
            <h1 className="text-5xl font-black uppercase tracking-tighter">Market <span className="nexus-gradient-text italic">Opportunities</span></h1>
            <p className="text-xl text-muted-foreground max-w-2xl">Browse vetted products, services, and trade intelligence.</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="relative group">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
              <input 
                placeholder="Search market nodes..." 
                className="pl-10 h-12 w-full md:w-64 bg-card border border-white/10 rounded-full text-sm focus:outline-none focus:border-primary/50 transition-all"
              />
            </div>
            <NexusButton variant="secondary" className="h-12 w-12 p-0 flex items-center justify-center">
              <Filter className="w-4 h-4" />
            </NexusButton>
          </div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <aside className="space-y-8 hidden md:block">
            <div className="space-y-4">
              <h3 className="font-bold text-xs uppercase tracking-widest text-primary flex items-center gap-2">
                <Tag className="w-3 h-3" /> Categories
              </h3>
              <div className="flex flex-col gap-2">
                {['All Nodes', 'Intelligence Products', 'Compliance Services', 'Trade Arbitrage', 'Collaborative Projects'].map(c => (
                  <button key={c} className="text-left text-sm py-2 px-4 rounded-lg hover:bg-white/5 transition-colors text-muted-foreground hover:text-white">
                    {c}
                  </button>
                ))}
              </div>
            </div>
          </aside>

          <div className="md:col-span-3 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {listings.map((item, i) => (
              <NexusCard key={item.id} className="flex flex-col h-full group hover:bg-primary/[0.02]">
                <div className="flex items-center justify-between mb-6">
                  <span className="text-[10px] font-bold uppercase bg-primary/10 text-primary px-3 py-1 rounded-full border border-primary/20">
                    {item.category}
                  </span>
                  <span className="text-xs font-bold text-accent">{item.price || 'Negotiable'}</span>
                </div>
                <h2 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors">{item.title}</h2>
                <p className="text-sm text-muted-foreground leading-relaxed mb-8 flex-1">
                  {item.description}
                </p>
                <div className="space-y-4 mt-auto">
                  <div className="flex items-center justify-between text-[10px] font-bold text-muted-foreground uppercase tracking-widest">
                    <span className="flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 bg-primary rounded-full" />
                      {item.userType}
                    </span>
                    <span>{item.region}</span>
                  </div>
                  <NexusButton variant="outline" className="w-full">Initiate Connection</NexusButton>
                </div>
              </NexusCard>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
