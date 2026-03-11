import { Navbar } from "@/components/layout/navbar";
import { ListingCard, AppBadge } from "@/components/ui/listing-card";
import { AppButton } from "@/components/ui/app-button";
import { Filter, Search, Tag, ChevronDown } from "lucide-react";
import { MARKETPLACE_LISTINGS } from "@/lib/api-mock";

export default async function MarketplacePage() {
  const listings = MARKETPLACE_LISTINGS;

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      
      <main className="container max-w-7xl mx-auto px-6 pt-40 pb-20">
        <header className="mb-20">
          <h1 className="text-5xl md:text-6xl font-bold tracking-tight text-black mb-6">Market Opportunities</h1>
          <p className="text-xl text-gray-500 max-w-2xl">Browse vetted products, services, and trade intelligence in a clean, professional directory.</p>
        </header>

        <div className="flex flex-col md:flex-row items-center gap-4 mb-12 py-4 border-y border-black/[0.05]">
          <div className="relative flex-1 group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input 
              placeholder="Search listings..." 
              className="pl-11 h-12 w-full bg-transparent border-none text-sm focus:outline-none focus:ring-0 text-black placeholder:text-gray-400"
            />
          </div>
          <div className="h-6 w-px bg-black/[0.05] hidden md:block" />
          <button className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-gray-500 hover:text-black px-4 transition-colors">
            Category <ChevronDown className="w-3 h-3" />
          </button>
          <button className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-gray-500 hover:text-black px-4 transition-colors">
            Region <ChevronDown className="w-3 h-3" />
          </button>
          <AppButton variant="secondary" size="sm">Search</AppButton>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {listings.map((item, i) => (
            <ListingCard key={item.id} className="flex flex-col h-full group">
              <div className="flex items-center justify-between mb-6">
                <AppBadge variant="info">{item.category}</AppBadge>
                <span className="text-lg font-bold text-black">{item.price || 'Negotiable'}</span>
              </div>
              <h2 className="text-xl font-bold mb-3 text-black group-hover:text-blue-600 transition-colors">{item.title}</h2>
              <p className="text-sm text-gray-500 leading-relaxed mb-8 flex-1">
                {item.description}
              </p>
              <div className="space-y-6 mt-auto">
                <div className="flex items-center justify-between text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                  <span className="flex items-center gap-1.5">
                    {item.userType}
                  </span>
                  <span>{item.region}</span>
                </div>
                <AppButton variant="outline" className="w-full">Initiate Connection</AppButton>
              </div>
            </ListingCard>
          ))}
        </div>
      </main>
    </div>
  );
}
