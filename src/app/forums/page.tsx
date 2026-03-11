import { ForumCard } from "@/components/ui/forum-card";
import { Region } from "@/lib/types";
import { Users, MessageSquare, ChevronRight, Hash } from "lucide-react";
import Link from "next/link";
import { REGIONS } from "@/lib/api-mock";

/**
 * @fileOverview Forums Overview Page.
 * Note: Navbar and Footer are provided by the parent layout.
 */
export default async function ForumsOverview() {
  const regions = REGIONS;

  return (
    <div className="container max-w-[1440px] mx-auto px-6 pt-20 pb-32">
      <header className="mb-20 space-y-6">
        <div className="flex items-center gap-3 text-[hsl(var(--info))] font-bold text-[12px] uppercase tracking-[0.2em]">
          <Hash className="w-4 h-4" /> COMMUNITY INTELLIGENCE
        </div>
        <h1 className="text-6xl md:text-7xl font-bold tracking-tight text-white">
          Regional <span className="text-[hsl(var(--info))]">Nodes.</span>
        </h1>
        <p className="text-xl text-[hsl(var(--text-secondary))] max-w-2xl">
          Connect with localized professional networks and specialized discussion nodes.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {regions.map((reg) => (
          <Link key={reg.id} href={`/forums/${reg.id}`}>
            <div className="mu-card group h-full flex flex-col p-10 relative overflow-hidden">
              <div className="absolute top-0 right-0 p-8 text-6xl opacity-10 group-hover:scale-110 transition-transform">
                {reg.icon}
              </div>
              <div className="text-5xl mb-8">{reg.icon}</div>
              <h2 className="text-3xl font-bold mb-4 text-white">{reg.name}</h2>
              <p className="text-[hsl(var(--text-secondary))] text-sm leading-relaxed mb-10 flex-1">
                {reg.description}
              </p>
              <div className="flex items-center justify-between pt-8 border-t border-[hsl(var(--bg-border))] mt-auto">
                <div className="flex items-center gap-6 mono text-[11px] font-bold text-[hsl(var(--text-muted))] uppercase tracking-widest">
                  <span className="flex items-center gap-2">
                    <Users className="w-4 h-4" /> 42 Nodes
                  </span>
                  <span className="flex items-center gap-2">
                    <MessageSquare className="w-4 h-4" /> 156 Threads
                  </span>
                </div>
                <ChevronRight className="w-5 h-5 text-[hsl(var(--text-muted))] group-hover:text-white transition-colors" />
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
