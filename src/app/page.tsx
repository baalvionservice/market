import { Navbar } from "@/components/layout/navbar";
import { NexusButton } from "@/components/ui/nexus-button";
import { NexusCard } from "@/components/ui/nexus-card";
import { Globe, TrendingUp, Shield, Zap, ChevronRight } from "lucide-react";
import Link from "next/link";
import { REGIONS, MARKETPLACE_LISTINGS, FORUM_THREADS } from "@/lib/api-mock";

async function getData() {
  return {
    regions: REGIONS,
    listings: MARKETPLACE_LISTINGS,
    threads: FORUM_THREADS
  };
}

export default async function HomePage() {
  const { regions, listings, threads } = await getData();

  return (
    <div className="min-h-screen">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative pt-40 pb-20 px-6 flex flex-col items-center justify-center text-center overflow-hidden">
        <div className="absolute inset-0 cyber-grid opacity-20 pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/10 rounded-full blur-[120px] pointer-events-none" />
        
        <div className="relative z-10 max-w-4xl space-y-8">
          <h1 className="text-6xl md:text-8xl font-black tracking-tighter leading-none uppercase text-white">
            Market <span className="nexus-gradient-text italic">Underworld</span>
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground font-medium max-w-2xl mx-auto">
            The exclusive digital intelligence hub where global markets, professionals, and elite ideas connect.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Link href="/marketplace">
              <NexusButton size="lg" className="w-full sm:w-auto">Explore Marketplace</NexusButton>
            </Link>
            <Link href="/forums">
              <NexusButton variant="outline" size="lg" className="w-full sm:w-auto">Enter Forum</NexusButton>
            </Link>
          </div>
        </div>
      </section>

      <main className="container max-w-7xl mx-auto px-6 py-20 space-y-32">
        {/* Platform Overview */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { icon: Shield, title: 'Secure Protocol', desc: 'All communications are handled through encrypted market channels.' },
            { icon: Zap, title: 'Instant Liquidity', desc: 'Accelerate trade opportunities with pre-vetted professional nodes.' },
            { icon: Globe, title: 'Global Reach', desc: 'Access localized intelligence across 7 major world regions.' }
          ].map((item, i) => (
            <NexusCard key={item.title} delay={i * 0.1}>
              <div className="p-3 w-fit rounded-xl bg-primary/10 mb-6">
                <item.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-white">{item.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{item.desc}</p>
            </NexusCard>
          ))}
        </section>

        {/* Regions */}
        <section className="space-y-12">
          <div className="flex items-end justify-between">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold tracking-tight uppercase text-white">Global Regions</h2>
              <p className="text-muted-foreground">Select a node to view localized market intelligence.</p>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {regions.map((reg, i) => (
              <Link key={reg.id} href={`/forums/${reg.id}`}>
                <NexusCard className="h-full hover:bg-primary/5 transition-colors cursor-pointer group">
                  <div className="text-4xl mb-4 group-hover:scale-110 transition-transform inline-block">
                    {reg.icon}
                  </div>
                  <h3 className="text-lg font-bold mb-2 text-white">{reg.name}</h3>
                  <p className="text-xs text-muted-foreground">{reg.description}</p>
                </NexusCard>
              </Link>
            ))}
          </div>
        </section>

        {/* Marketplace Highlights */}
        <section className="space-y-12">
          <div className="flex items-end justify-between">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold tracking-tight uppercase text-white">Market Highlights</h2>
              <p className="text-muted-foreground">Active listings from professional exchange nodes.</p>
            </div>
            <Link href="/marketplace" className="text-primary hover:underline flex items-center gap-1 font-bold">
              View All <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {listings.map((item, i) => (
              <NexusCard key={item.id} className="flex flex-col h-full">
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-[10px] font-bold uppercase bg-primary/10 text-primary px-2 py-1 rounded">
                    {item.category}
                  </span>
                  <span className="text-[10px] font-bold uppercase bg-muted text-muted-foreground px-2 py-1 rounded">
                    {item.userType}
                  </span>
                </div>
                <h3 className="text-lg font-bold mb-2 group-hover:text-primary transition-colors text-white">{item.title}</h3>
                <p className="text-sm text-muted-foreground mb-6 flex-1">{item.description}</p>
                <div className="flex items-center justify-between mt-auto pt-4 border-t border-white/5">
                  <span className="font-bold text-accent">{item.price || 'Contact'}</span>
                  <span className="text-[10px] text-muted-foreground">{item.region}</span>
                </div>
              </NexusCard>
            ))}
          </div>
        </section>

        {/* Trending Discussions */}
        <section className="space-y-12">
          <div className="flex items-end justify-between">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold tracking-tight uppercase text-white">Trending Intel</h2>
              <p className="text-muted-foreground">High-engagement threads from the discussion network.</p>
            </div>
          </div>
          <div className="space-y-4">
            {threads.map((thread, i) => (
              <NexusCard key={thread.id} className="p-4 flex items-center justify-between group hover:bg-white/[0.02]">
                <div className="flex items-center gap-6 text-white">
                  <div className="hidden sm:flex flex-col items-center justify-center p-3 rounded-xl bg-muted group-hover:bg-primary/10 transition-colors">
                    <TrendingUp className="w-5 h-5 text-muted-foreground group-hover:text-primary" />
                  </div>
                  <div>
                    <h3 className="font-bold mb-1 group-hover:text-primary transition-colors">{thread.title}</h3>
                    <div className="flex items-center gap-3 text-[10px] font-bold uppercase text-muted-foreground tracking-wider">
                      <span>{thread.country}</span>
                      <span className="w-1 h-1 bg-border rounded-full" />
                      <span>{thread.authorRole}</span>
                      <span className="w-1 h-1 bg-border rounded-full" />
                      <span>{thread.timestamp}</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-8">
                  <div className="text-right hidden sm:block">
                    <p className="text-lg font-bold leading-none text-white">{thread.replies}</p>
                    <p className="text-[10px] font-bold text-muted-foreground uppercase">Replies</p>
                  </div>
                  <div className="text-right hidden sm:block">
                    <p className="text-lg font-bold leading-none text-white">{thread.views}</p>
                    <p className="text-[10px] font-bold text-muted-foreground uppercase">Views</p>
                  </div>
                  <NexusButton variant="outline" size="sm">Enter Thread</NexusButton>
                </div>
              </NexusCard>
            ))}
          </div>
        </section>
      </main>

      <footer className="border-t border-white/5 py-20 bg-card/30">
        <div className="container max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="space-y-6">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg nexus-gradient-bg flex items-center justify-center text-white font-bold">MU</div>
              <span className="font-bold text-lg tracking-tight uppercase text-white">Market Underworld</span>
            </Link>
            <p className="text-sm text-muted-foreground">The global intelligence exchange for serious professionals and ideas.</p>
          </div>
          <div>
            <h4 className="font-bold uppercase tracking-widest text-xs mb-6 text-primary">Network</h4>
            <ul className="space-y-4 text-sm text-muted-foreground">
              <li><Link href="/marketplace" className="hover:text-white transition-colors">Marketplace</Link></li>
              <li><Link href="/forums" className="hover:text-white transition-colors">Forums</Link></li>
              <li><Link href="/premium" className="hover:text-white transition-colors">Elite Node</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold uppercase tracking-widest text-xs mb-6 text-primary">Intelligence</h4>
            <ul className="space-y-4 text-sm text-muted-foreground">
              <li><Link href="/forums/eca" className="hover:text-white transition-colors">Europe Node</Link></li>
              <li><Link href="/forums/na" className="hover:text-white transition-colors">America Node</Link></li>
              <li><Link href="/forums/sa" className="hover:text-white transition-colors">South Asia Node</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold uppercase tracking-widest text-xs mb-6 text-primary">Status</h4>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
              All Nodes Operational
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
