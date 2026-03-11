"use client"

import { useState, useMemo, useEffect } from "react"
import { Navbar } from "@/components/layout/navbar"
import { Footer } from "@/components/layout/footer"
import { ListingCard, Badge } from "@/components/ui/ListingCard"
import { AppButton } from "@/components/ui/AppButton"
import { TeacherCard } from "@/components/education/teacher-card"
import { TEACHERS, REGIONS_DATA } from "@/lib/mock-data"
import { Search, Filter, Globe, Zap, ChevronRight, Star, Users } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import { cn } from "@/lib/utils"

// Constants for UI configuration
const INITIAL_VISIBLE_COUNT = 12;
const LOAD_MORE_INCREMENT = 8;
const WATCHING_BASE = 10;
const WATCHING_RANGE = 50;
const GROWTH_BASE = 5;
const GROWTH_RANGE = 20;

const SUBJECTS = [
  { icon: "📐", name: "Mathematics", count: 48 },
  { icon: "⚗️", name: "Chemistry", count: 35 },
  { icon: "💻", name: "Coding", count: 52 },
  { icon: "🌍", name: "Languages", count: 67 },
  { icon: "📊", name: "Data Science", count: 29 },
  { icon: "🎨", name: "Design", count: 24 },
];

export default function EducationPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedRegion, setSelectedRegion] = useState("all")
  const [selectedSubject, setSelectedSubject] = useState("all")
  const [visibleCount, setVisibleCount] = useState(INITIAL_VISIBLE_COUNT)
  const [hasMounted, setHasMounted] = useState(false)

  // Defer random UI elements until after hydration to prevent mismatches
  useEffect(() => {
    setHasMounted(true)
  }, [])

  // Event Handlers
  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
  };

  const handleRegionChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedRegion(e.target.value);
  };

  const handleLoadMore = () => {
    setVisibleCount(prev => prev + LOAD_MORE_INCREMENT);
  };

  const handleClearFilters = () => {
    setSearchQuery("");
    setSelectedRegion("all");
    setSelectedSubject("all");
  };

  // Filtering Logic
  const filteredTeachers = useMemo(() => {
    return TEACHERS.filter(teacher => {
      const matchesSearch = 
        teacher.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        teacher.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
        teacher.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
      
      const matchesRegion = selectedRegion === "all" || teacher.regionId === selectedRegion;
      const matchesSubject = selectedSubject === "all" || teacher.subject === selectedSubject;
      
      return matchesSearch && matchesRegion && matchesSubject;
    });
  }, [searchQuery, selectedRegion, selectedSubject]);

  const displayedTeachers = filteredTeachers.slice(0, visibleCount);

  return (
    <div className="min-h-screen bg-brand-base text-text-primary selection:bg-brand-green/20 selection:text-brand-green">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-44 pb-32 overflow-hidden bg-brand-void">
        <div className="container mx-auto px-6 relative z-10 text-center max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center gap-8"
          >
            <Badge variant="success" className="px-5 py-2">
              Private 1-on-1 Classes · Crypto Payments
            </Badge>

            <h1 className="text-5xl md:text-hero font-bold tracking-tight leading-[1.1] font-display">
              Find your <br />
              <span className="text-brand-green">Private Teacher</span>
            </h1>

            <p className="text-text-secondary text-xl font-medium max-w-2xl mx-auto leading-relaxed">
              343 expert teachers across 7 global regions. Book instantly. Pay in crypto. Learn privately.
            </p>

            <div className="w-full max-w-3xl mt-8">
              <div className="flex flex-col md:flex-row items-center gap-4 bg-brand-surface p-3 border border-brand-border shadow-2xl">
                <div className="flex-1 relative w-full">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-text-muted" />
                  <input 
                    type="text" 
                    placeholder="Search by subject, teacher, region..."
                    value={searchQuery}
                    onChange={handleSearchChange}
                    className="w-full bg-transparent border-none focus:ring-0 pl-12 pr-4 py-3 text-white placeholder:text-text-ghost font-medium"
                  />
                </div>
                <div className="flex items-center gap-3 w-full md:w-auto">
                  <select 
                    value={selectedRegion}
                    onChange={handleRegionChange}
                    className="bg-brand-elevated border border-brand-border rounded-md px-4 py-3 text-sm font-bold text-text-secondary focus:ring-0 focus:border-brand-green outline-none"
                  >
                    <option value="all">All Regions</option>
                    {REGIONS_DATA.map(r => <option key={r.id} value={r.id}>{r.name}</option>)}
                  </select>
                  <AppButton className="px-8 h-12">Search</AppButton>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Live Now Ticker */}
      <div className="border-y border-brand-border bg-brand-void py-6 overflow-hidden relative">
        <div className="flex items-center gap-8 animate-ticker whitespace-nowrap">
          {[...TEACHERS, ...TEACHERS].filter(t => t.is_live).map((t, i) => (
            <div key={`${t.id}-${i}`} className="flex items-center gap-4 px-8 border-r border-brand-border">
              <div className="relative">
                <img src={t.avatar_url} className="w-10 h-10 rounded-md object-cover border border-brand-border" alt={t.name} />
                <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-brand-green rounded-full border-2 border-brand-void" />
              </div>
              <div>
                <div className="text-[10px] font-bold text-brand-green uppercase tracking-widest">LIVE NOW</div>
                <div className="text-sm font-bold">{t.name} — {t.subject}</div>
              </div>
              <div className="text-[10px] font-bold text-text-muted uppercase px-2 py-0.5 rounded bg-brand-surface border border-brand-border font-mono">
                {hasMounted ? Math.floor(Math.random() * WATCHING_RANGE) + WATCHING_BASE : '--'} watching
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Main Browse Section */}
      <section className="py-32 container mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-16">
          {/* Sidebar Filters */}
          <aside className="lg:w-72 shrink-0">
            <div className="sticky top-32 space-y-12">
              <div>
                <h3 className="text-[11px] font-bold uppercase tracking-widest text-text-muted mb-8 flex items-center gap-2">
                  <Globe className="w-3.5 h-3.5" /> Regions
                </h3>
                <div className="space-y-3">
                  <button 
                    onClick={() => setSelectedRegion("all")}
                    className={cn(
                      "w-full flex items-center justify-between p-4 rounded-md transition-all text-left border",
                      selectedRegion === "all" ? 'bg-brand-surface border-brand-green text-brand-green' : 'bg-transparent border-transparent text-text-muted hover:text-text-primary'
                    )}
                  >
                    <span className="text-sm font-bold">All Regions</span>
                    <span className="text-xs opacity-40 font-mono">343</span>
                  </button>
                  {REGIONS_DATA.map(region => (
                    <button 
                      key={region.id} 
                      onClick={() => setSelectedRegion(region.id)}
                      className={cn(
                        "w-full flex items-center justify-between p-4 rounded-md border transition-all text-left group",
                        selectedRegion === region.id 
                        ? 'bg-brand-surface border-brand-green text-brand-green' 
                        : 'bg-transparent border-transparent text-text-muted hover:text-text-primary'
                      )}
                    >
                      <div className="flex items-center gap-3">
                        <span className="text-lg">{region.icon}</span>
                        <span className="text-sm font-bold">{region.name}</span>
                      </div>
                      <ChevronRight className={cn("w-4 h-4 transition-all", selectedRegion === region.id ? 'opacity-100 translate-x-1' : 'opacity-0 group-hover:opacity-40')} />
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-[11px] font-bold uppercase tracking-widest text-text-muted mb-8 flex items-center gap-2">
                  <Zap className="w-3.5 h-3.5" /> Subject Filter
                </h3>
                <div className="flex flex-wrap gap-2">
                  {['all', 'Mathematics', 'Physics', 'Coding', 'Arabic', 'Trading'].map(sub => (
                    <button 
                      key={sub}
                      onClick={() => setSelectedSubject(sub)}
                      className={cn(
                        "px-4 py-2 rounded-md text-[11px] font-bold border transition-all uppercase tracking-widest font-mono",
                        selectedSubject === sub 
                        ? 'bg-brand-green/10 border-brand-green text-brand-green' 
                        : 'bg-brand-surface border-brand-border text-text-muted hover:border-brand-green/40'
                      )}
                    >
                      {sub}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </aside>

          {/* Teacher Grid */}
          <div className="flex-1">
            <div className="flex items-center justify-between mb-12">
              <h2 className="text-2xl font-bold flex items-center gap-3">
                {selectedRegion === "all" ? "All Global Teachers" : REGIONS_DATA.find(r => r.id === selectedRegion)?.name}
                <span className="text-sm font-bold text-text-muted bg-brand-surface px-3 py-1 rounded-md font-mono">{filteredTeachers.length}</span>
              </h2>
              <AppButton variant="secondary" size="sm" className="h-10 px-6">
                <Filter className="w-4 h-4 mr-2" /> Sort by Rating
              </AppButton>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
              <AnimatePresence mode="popLayout">
                {displayedTeachers.map((teacher, idx) => (
                  <motion.div
                    key={teacher.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ delay: idx * ANIMATION_STAGGER }}
                  >
                    <TeacherCard teacher={teacher} />
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            {filteredTeachers.length > visibleCount && (
              <div className="mt-20 text-center">
                <AppButton 
                  onClick={handleLoadMore}
                  variant="secondary" 
                  className="px-12 h-14 font-bold"
                >
                  Load More Teachers
                </AppButton>
              </div>
            )}

            {filteredTeachers.length === 0 && (
              <div className="py-32 text-center">
                <div className="w-20 h-20 bg-brand-surface rounded-md flex items-center justify-center mx-auto mb-8 border border-brand-border">
                  <Search className="w-10 h-10 text-text-ghost" />
                </div>
                <h3 className="text-2xl font-bold mb-4 text-text-primary">No teachers found</h3>
                <p className="text-text-secondary max-w-sm mx-auto">Try adjusting your filters or search query to find more expert operators.</p>
                <AppButton onClick={handleClearFilters} className="mt-8 px-10">Clear All Filters</AppButton>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Subjects Catalog */}
      <section className="py-32 bg-brand-void border-y border-brand-border">
        <div className="container mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-4xl font-bold mb-4 font-display">What Do You Want to Learn?</h2>
            <p className="text-text-secondary">Master specialized protocols with world-class practitioners.</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {SUBJECTS.map((sub) => (
              <motion.div 
                key={sub.name}
                whileHover={{ y: -4 }}
                className="group cursor-pointer"
                onClick={() => setSelectedSubject(sub.name)}
              >
                <ListingCard className="p-8 text-center bg-brand-surface border-brand-border group-hover:border-brand-green transition-all">
                  <div className="text-4xl mb-6">{sub.icon}</div>
                  <h4 className="text-lg font-bold mb-2 text-text-primary group-hover:text-brand-green transition-colors">{sub.name}</h4>
                  <div className="text-[10px] font-bold text-text-muted uppercase tracking-widest font-mono">{sub.count} Teachers</div>
                </ListingCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
