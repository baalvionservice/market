import { Navbar } from "@/components/layout/navbar";
import { ListingCard, AppBadge } from "@/components/ui/listing-card";
import { Region } from "@/lib/types";
import { Globe, Users, MessageSquare, ChevronRight } from "lucide-react";
import Link from "next/link";
import { REGIONS } from "@/lib/api-mock";

export default async function ForumsOverview() {
  const regions = REGIONS;

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main className="container max-w-7xl mx-auto px-6 pt-40 pb-20">
        <header className="mb-20">
          <h1 className="text-5xl md:text-6xl font-bold tracking-tight text-black mb-6">Regional Intelligence</h1>
          <p className="text-xl text-gray-500 max-w-2xl">Connect with localized professional networks and specialized discussion nodes.</p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {regions.map((reg, i) => (
            <Link key={reg.id} href={`/forums/${reg.id}`}>
              <div className="bg-gray-50 border border-black/[0.05] shadow-sm transition-all duration-300 hover:bg-gray-100 hover:shadow-md p-10 rounded-3xl group cursor-pointer flex flex-col h-full">
                <div className="text-5xl mb-8 group-hover:scale-110 transition-transform inline-block">{reg.icon}</div>
                <h2 className="text-2xl font-bold mb-4 text-black">{reg.name}</h2>
                <p className="text-gray-500 text-sm leading-relaxed mb-10 flex-1">{reg.description}</p>
                <div className="flex items-center justify-between pt-8 border-t border-black/[0.05] mt-auto">
                  <div className="flex items-center gap-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                    <span className="flex items-center gap-1.5"><Users className="w-3.5 h-3.5" /> 42 Nodes</span>
                    <span className="flex items-center gap-1.5"><MessageSquare className="w-3.5 h-3.5" /> 156 Threads</span>
                  </div>
                  <ChevronRight className="w-5 h-5 text-gray-300 group-hover:text-blue-600 transition-colors" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </main>
    </div>
  );
}
