import { Navbar } from "@/components/layout/navbar";
import { AppButton } from "@/components/ui/app-button";
import { ListingCard, AppBadge } from "@/components/ui/listing-card";
import { Globe, TrendingUp, Shield, Zap, ChevronRight, ArrowRight } from "lucide-react";
import Link from "next/link";
import { REGIONS, MARKETPLACE_LISTINGS, FORUM_THREADS } from "@/lib/api-mock";

export default async function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative pt-40 pb-20 px-6 flex flex-col items-center justify-center text-center overflow-hidden">
        <div className="relative z-10 max-w-5xl space-y-8">
          <MotionWrapper>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight text-black mb-6">
              Market Underworld
            </h1>
            <p className="text-xl md:text-2xl text-gray-500 font-medium max-w-2xl mx-auto mb-10 leading-relaxed">
              A global network for market knowledge, discussions, and opportunities.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <Link href="/marketplace">
                <AppButton size="lg" variant="secondary">Explore Marketplace</AppButton>
              </Link>
              <Link href="/forums">
                <AppButton variant="outline" size="lg">Enter Forums</AppButton>
              </Link>
            </div>
          </MotionWrapper>
        </div>
      </section>

      <main className="container max-w-7xl mx-auto px-6">
        {/* Overview */}
        <section className="py-20 md:py-32 border-t border-black/[0.05]">
          <div className="max-w-3xl">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-black">The definitive intelligence hub.</h2>
            <p className="text-xl text-gray-500 leading-relaxed">
              Market Underworld is a hidden network where developers, professionals, and thinkers exchange real market insights and knowledge. Every node in our network is vetted for quality and impact.
            </p>
          </div>
        </section>

        {/* Global Regions */}
        <section className="py-20 md:py-32 border-t border-black/[0.05]">
          <div className="flex items-end justify-between mb-12">
            <h2 className="text-3xl font-bold tracking-tight text-black">Global Regions</h2>
            <Link href="/forums" className="text-blue-600 font-semibold flex items-center gap-1 group">
              Browse All <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {REGIONS.map((reg, i) => (
              <Link key={reg.id} href={`/forums/${reg.id}`}>
                <div className="bg-white border border-black/[0.05] shadow-sm transition-all duration-300 hover:shadow-md p-8 rounded-3xl group cursor-pointer h-full">
                  <div className="text-4xl mb-6">{reg.icon}</div>
                  <h3 className="text-xl font-bold mb-2 text-black group-hover:text-blue-600 transition-colors">{reg.name}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed">{reg.description}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Marketplace Highlights */}
        <section className="py-20 md:py-32 border-t border-black/[0.05]">
          <div className="flex items-end justify-between mb-12">
            <h2 className="text-3xl font-bold tracking-tight text-black">Marketplace Highlights</h2>
            <Link href="/marketplace" className="text-blue-600 font-semibold flex items-center gap-1 group">
              View Marketplace <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {MARKETPLACE_LISTINGS.slice(0, 3).map((item, i) => (
              <ListingCard key={item.id} className="flex flex-col h-full border-none bg-gray-50">
                <div className="flex items-center gap-2 mb-6">
                  <AppBadge variant="info">{item.category}</AppBadge>
                  <AppBadge>{item.userType}</AppBadge>
                </div>
                <h3 className="text-xl font-bold mb-3 text-black">{item.title}</h3>
                <p className="text-sm text-gray-500 mb-8 flex-1">{item.description}</p>
                <div className="flex items-center justify-between mt-auto pt-6 border-t border-black/[0.05]">
                  <span className="font-bold text-blue-600">{item.price || 'Contact'}</span>
                  <span className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">{item.region}</span>
                </div>
              </ListingCard>
            ))}
          </div>
        </section>

        {/* Trending */}
        <section className="py-20 md:py-32 border-t border-black/[0.05]">
          <h2 className="text-3xl font-bold mb-12 text-black">Forum Discussions</h2>
          <div className="space-y-4">
            {FORUM_THREADS.map((thread, i) => (
              <div key={thread.id} className="bg-white border border-black/[0.05] shadow-sm transition-all duration-300 hover:shadow-md p-6 flex flex-col md:flex-row md:items-center justify-between gap-6 rounded-2xl group">
                <div className="flex items-center gap-6">
                  <div className="hidden sm:flex items-center justify-center w-12 h-12 rounded-full bg-gray-50 text-gray-400 group-hover:bg-blue-50 group-hover:text-blue-600 transition-colors">
                    <TrendingUp className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold mb-1 text-black group-hover:text-blue-600 transition-colors text-lg">{thread.title}</h3>
                    <div className="flex items-center gap-3 text-[10px] font-bold uppercase text-gray-400 tracking-wider">
                      <span>{thread.country}</span>
                      <span className="w-1 h-1 bg-gray-200 rounded-full" />
                      <span>{thread.authorRole}</span>
                      <span className="w-1 h-1 bg-gray-200 rounded-full" />
                      <span>{thread.timestamp}</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-8 border-t md:border-t-0 pt-4 md:pt-0">
                  <div className="text-right">
                    <p className="text-lg font-bold text-black leading-none">{thread.replies}</p>
                    <p className="text-[10px] font-bold text-gray-400 uppercase">Replies</p>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-bold text-black leading-none">{thread.views}</p>
                    <p className="text-[10px] font-bold text-gray-400 uppercase">Views</p>
                  </div>
                  <ChevronRight className="w-5 h-5 text-gray-300 group-hover:text-blue-600 transition-all" />
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer className="bg-gray-50 border-t border-black/[0.05] py-20 mt-20">
        <div className="container max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="space-y-6">
            <span className="font-bold text-xl tracking-tighter text-black uppercase">Market Underworld</span>
            <p className="text-sm text-gray-500 leading-relaxed">The global intelligence exchange for serious professionals and ideas.</p>
            <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mt-8">
              Market Underworld ©<br />
              Global Market Knowledge Network
            </p>
          </div>
          <div>
            <h4 className="font-bold uppercase tracking-widest text-[10px] mb-6 text-black">Network</h4>
            <ul className="space-y-4 text-sm text-gray-500">
              <li><Link href="/marketplace" className="hover:text-blue-600 transition-colors">Marketplace</Link></li>
              <li><Link href="/forums" className="hover:text-blue-600 transition-colors">Forums</Link></li>
              <li><Link href="/premium" className="hover:text-blue-600 transition-colors">Premium</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold uppercase tracking-widest text-[10px] mb-6 text-black">Regions</h4>
            <ul className="space-y-4 text-sm text-gray-500">
              <li><Link href="#" className="hover:text-blue-600 transition-colors">Europe Node</Link></li>
              <li><Link href="#" className="hover:text-blue-600 transition-colors">America Node</Link></li>
              <li><Link href="#" className="hover:text-blue-600 transition-colors">South Asia Node</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold uppercase tracking-widest text-[10px] mb-6 text-black">Status</h4>
            <div className="flex items-center gap-2 text-sm text-gray-500">
              <span className="w-2 h-2 rounded-full bg-green-500" />
              All Nodes Operational
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

function MotionWrapper({ children }: { children: React.ReactNode }) {
  return <div className="animate-in fade-in slide-in-from-bottom-4 duration-1000">{children}</div>;
}
