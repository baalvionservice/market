
import { Navbar } from "@/components/layout/navbar";
import { NexusCard } from "@/components/ui/nexus-card";
import { Region } from "@/lib/types";
import { Globe, Users, MessageSquare } from "lucide-react";
import Link from "next/link";
import { REGIONS } from "@/lib/api-mock";

async function getRegions() {
  // Directly return mock data
  return REGIONS;
}

export default async function ForumsOverview() {
  const regions = await getRegions();

  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="container max-w-7xl mx-auto px-6 pt-40 pb-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <div className="space-y-4">
            <h1 className="text-5xl font-black uppercase tracking-tighter italic">Regional <span className="nexus-gradient-text italic">Intelligence</span></h1>
            <p className="text-xl text-muted-foreground max-w-2xl">Connect with localized professional networks across the underworld.</p>
          </div>
          <div className="flex items-center gap-8 bg-card border border-white/5 rounded-2xl p-6">
            <div className="text-center">
              <p className="text-2xl font-black tracking-tighter">3,430</p>
              <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Active Nodes</p>
            </div>
            <div className="w-px h-10 bg-white/5" />
            <div className="text-center">
              <p className="text-2xl font-black tracking-tighter">12,847</p>
              <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Reports Shared</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {regions.map((reg, i) => (
            <Link key={reg.id} href={`/forums/${reg.id}`}>
              <NexusCard className="h-full group hover:border-primary/50 transition-all flex flex-col cursor-pointer">
                <div className="flex items-center justify-between mb-6">
                  <div className="text-4xl group-hover:scale-110 transition-transform">{reg.icon}</div>
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
                    <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Synchronized</span>
                  </div>
                </div>
                <h2 className="text-2xl font-bold mb-3 group-hover:text-primary transition-colors uppercase">{reg.name}</h2>
                <p className="text-muted-foreground text-sm leading-relaxed mb-8 flex-1">{reg.description}</p>
                <div className="flex items-center justify-between pt-6 border-t border-white/5 mt-auto">
                  <div className="flex items-center gap-4 text-xs font-bold text-muted-foreground uppercase tracking-wider">
                    <span className="flex items-center gap-1.5"><Users className="w-3 h-3" /> 42 Nodes</span>
                    <span className="flex items-center gap-1.5"><MessageSquare className="w-3 h-3" /> 156 Threads</span>
                  </div>
                  <Globe className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                </div>
              </NexusCard>
            </Link>
          ))}
        </div>
      </main>
    </div>
  );
}
