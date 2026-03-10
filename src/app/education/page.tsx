"use client"

import { useState, useMemo, useEffect } from "react"
import { TEACHERS, REGIONS_DATA } from "@/lib/mock-data"
import { Navbar } from "@/components/layout/navbar"
import { Footer } from "@/components/layout/footer"
import { NexusCard, NexusBadge } from "@/components/ui/nexus-card"
import { NexusButton } from "@/components/ui/nexus-button"
import { TeacherCard } from "@/components/education/teacher-card"
import { 
  Search, 
  Filter, 
  Globe, 
  BookOpen, 
  Zap, 
  CheckCircle2, 
  X, 
  ChevronRight,
  Monitor,
  Calendar,
  Star,
  Users,
  Trophy
} from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import { Teacher } from "@/lib/types"

const SUBJECTS = [
  { icon: "📐", name: "Mathematics", count: 48, color: "blue" },
  { icon: "⚗️", name: "Chemistry", count: 35, color: "emerald" },
  { icon: "💻", name: "Coding", count: 52, color: "indigo" },
  { icon: "🌍", name: "Languages", count: 67, color: "purple" },
  { icon: "📊", name: "Data Science", count: 29, color: "cyan" },
  { icon: "🎵", name: "Music", count: 31, color: "pink" },
  { icon: "🎨", name: "Design", count: 24, color: "orange" },
  { icon: "📈", name: "Trading", count: 41, color: "amber" },
  { icon: "🔬", name: "Physics", count: 38, color: "blue" },
  { icon: "📝", name: "English", count: 44, color: "violet" },
  { icon: "🕌", name: "Islamic Studies", count: 18, color: "gold" },
  { icon: "💼", name: "Business", count: 33, color: "slate" },
];

export default function EducationPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedRegion, setSelectedRegion] = useState("all")
  const [selectedSubject, setSelectedSubject] = useState("all")
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)
  const [visibleCount, setVisibleCount] = useState(12)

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
    <div className="min-h-screen bg-[#0A0A0F] text-white selection:bg-blue-500/20 selection:text-blue-400">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-44 pb-32 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[600px] h-[600px] bg-purple-600/10 rounded-full blur-[120px]" />
          <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[120px]" />
          <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
        </div>

        <div className="container mx-auto px-6 relative z-10 text-center max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center gap-8"
          >
            <NexusBadge variant="live" className="bg-white/5 border border-white/10 px-5 py-2">
              🎓 Private 1-on-1 Classes • Crypto Payments
            </NexusBadge>

            <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-[1.1]">
              Find Your Perfect <br />
              <span className="nexus-gradient-text">Private Teacher</span>
            </h1>

            <p className="text-gray-400 text-xl font-medium max-w-2xl mx-auto leading-relaxed">
              343 expert teachers across 7 global regions. Book instantly. Pay in crypto. Learn privately.
            </p>

            <div className="w-full max-w-3xl mt-8">
              <div className="flex flex-col md:flex-row items-center gap-4 bg-white/5 backdrop-blur-xl p-3 rounded-2xl border border-white/10 shadow-2xl">
                <div className="flex-1 relative w-full">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                  <input 
                    type="text" 
                    placeholder="Search by subject, teacher, region..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full bg-transparent border-none focus:ring-0 pl-12 pr-4 py-3 text-white placeholder:text-gray-500 font-medium"
                  />
                </div>
                <div className="flex items-center gap-3 w-full md:w-auto">
                  <select 
                    value={selectedRegion}
                    onChange={(e) => setSelectedRegion(e.target.value)}
                    className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm font-bold text-gray-300 focus:ring-0 focus:border-blue-500/50 outline-none"
                  >
                    <option value="all">All Regions</option>
                    {REGIONS_DATA.map(r => <option key={r.id} value={r.id}>{r.name}</option>)}
                  </select>
                  <NexusButton className="nexus-gradient-bg px-8 h-12">Search</NexusButton>
                </div>
              </div>

              <div className="flex flex-wrap justify-center gap-3 mt-8">
                {['Mathematics', 'Physics', 'Coding', 'Arabic', 'Trading', 'Design'].map(tag => (
                  <button 
                    key={tag}
                    onClick={() => setSelectedSubject(tag)}
                    className={`px-5 py-2 rounded-full text-[12px] font-bold border transition-all ${
                      selectedSubject === tag 
                      ? 'bg-blue-600 border-blue-500 text-white shadow-lg shadow-blue-500/20' 
                      : 'bg-white/5 border-white/10 text-gray-400 hover:border-white/30 hover:text-white'
                    }`}
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Live Now Ticker */}
      <div className="border-y border-white/5 bg-black/40 py-6 overflow-hidden relative">
        <div className="flex items-center gap-8 animate-ticker whitespace-nowrap">
          {[...TEACHERS, ...TEACHERS].filter(t => t.is_live).map((t, i) => (
            <div key={`${t.id}-${i}`} className="flex items-center gap-4 px-8 border-r border-white/5">
              <div className="relative">
                <img src={t.avatar_url} className="w-10 h-10 rounded-full object-cover border border-white/10" alt={t.name} />
                <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-red-500 rounded-full border-2 border-black animate-pulse" />
              </div>
              <div>
                <div className="text-[10px] font-bold text-red-500 uppercase tracking-widest">LIVE NOW</div>
                <div className="text-sm font-bold">{t.name} — {t.subject}</div>
              </div>
              <div className="text-[10px] font-bold text-gray-500 uppercase px-2 py-0.5 rounded bg-white/5 border border-white/10">
                {Math.floor(Math.random() * 50) + 10} watching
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
                <h3 className="text-[11px] font-bold uppercase tracking-widest text-gray-500 mb-8 flex items-center gap-2">
                  <Globe className="w-3.5 h-3.5" /> Regions
                </h3>
                <div className="space-y-3">
                  <button 
                    onClick={() => setSelectedRegion("all")}
                    className={`w-full flex items-center justify-between p-4 rounded-xl transition-all text-left ${
                      selectedRegion === "all" ? 'bg-white/5 border border-white/10 text-white' : 'text-gray-500 hover:text-gray-300'
                    }`}
                  >
                    <span className="text-sm font-bold">All Regions</span>
                    <span className="text-xs opacity-40">343</span>
                  </button>
                  {REGIONS_DATA.map(region => (
                    <button 
                      key={region.id} 
                      onClick={() => setSelectedRegion(region.id)}
                      className={`w-full flex items-center justify-between p-4 rounded-xl border transition-all text-left group ${
                        selectedRegion === region.id 
                        ? 'bg-white/5 border-white/20 text-white shadow-xl' 
                        : 'bg-transparent border-transparent text-gray-500 hover:text-gray-300'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span className="text-lg">{region.icon}</span>
                        <span className="text-sm font-bold">{region.name}</span>
                      </div>
                      <ChevronRight className={`w-4 h-4 transition-all ${selectedRegion === region.id ? 'opacity-100 translate-x-1' : 'opacity-0 group-hover:opacity-40'}`} />
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-[11px] font-bold uppercase tracking-widest text-gray-500 mb-8 flex items-center gap-2">
                  <Zap className="w-3.5 h-3.5" /> Subject Filter
                </h3>
                <div className="flex flex-wrap gap-2">
                  {['all', 'Mathematics', 'Physics', 'Coding', 'Arabic', 'Trading'].map(sub => (
                    <button 
                      key={sub}
                      onClick={() => setSelectedSubject(sub)}
                      className={`px-4 py-2 rounded-lg text-[11px] font-bold border transition-all ${
                        selectedSubject === sub 
                        ? 'bg-blue-600/20 border-blue-500 text-blue-400' 
                        : 'bg-white/5 border-white/10 text-gray-500 hover:border-white/30'
                      }`}
                    >
                      {sub.toUpperCase()}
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
                <span className="text-sm font-bold text-gray-500 bg-white/5 px-3 py-1 rounded-full">{filteredTeachers.length}</span>
              </h2>
              <NexusButton variant="outline" size="sm" className="border-white/10 text-gray-500 h-10 px-6">
                <Filter className="w-4 h-4 mr-2" /> Sort by Rating
              </NexusButton>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
              <AnimatePresence mode="popLayout">
                {displayedTeachers.map((teacher, idx) => (
                  <motion.div
                    key={teacher.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ delay: idx * 0.05 }}
                  >
                    <TeacherCard teacher={teacher} />
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            {filteredTeachers.length > visibleCount && (
              <div className="mt-20 text-center">
                <NexusButton 
                  onClick={() => setVisibleCount(v => v + 8)}
                  variant="outline" 
                  className="px-12 border-white/10 h-14 font-bold text-gray-400 hover:text-white"
                >
                  Load More Teachers
                </NexusButton>
              </div>
            )}

            {filteredTeachers.length === 0 && (
              <div className="py-32 text-center">
                <div className="w-20 h-20 bg-white/5 rounded-3xl flex items-center justify-center mx-auto mb-8 border border-white/10">
                  <Search className="w-10 h-10 text-gray-600" />
                </div>
                <h3 className="text-2xl font-bold mb-4">No teachers found</h3>
                <p className="text-gray-500 max-w-sm mx-auto">Try adjusting your filters or search query to find more expert operators.</p>
                <NexusButton onClick={() => { setSearchQuery(""); setSelectedRegion("all"); setSelectedSubject("all"); }} variant="primary" className="mt-8 nexus-gradient-bg px-10">Clear All Filters</NexusButton>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Subjects Catalog */}
      <section className="py-32 bg-black/40 border-y border-white/5">
        <div className="container mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-4xl font-bold mb-4">What Do You Want to Learn?</h2>
            <p className="text-gray-400">Master specialized protocols with world-class practitioners.</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-6">
            {SUBJECTS.map((sub, idx) => (
              <motion.div 
                key={sub.name}
                whileHover={{ y: -10, scale: 1.02 }}
                className="group cursor-pointer"
                onClick={() => setSelectedSubject(sub.name)}
              >
                <NexusCard className="p-8 text-center bg-white/[0.02] border-white/5 transition-all duration-500 group-hover:bg-white/[0.05] group-hover:border-blue-500/20 group-hover:shadow-2xl group-hover:shadow-blue-500/10">
                  <div className="text-4xl mb-6 transition-transform group-hover:scale-125 duration-500">{sub.icon}</div>
                  <h4 className="text-lg font-bold mb-2 text-white group-hover:text-blue-400 transition-colors">{sub.name}</h4>
                  <div className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">{sub.count} Teachers</div>
                </NexusCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Top Rated Feature */}
      <section className="py-32">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row items-end justify-between gap-6 mb-16">
            <div>
              <h2 className="text-4xl font-bold mb-4">🔥 Top Rated This Week</h2>
              <p className="text-gray-400">Highest performance scores based on global student feedback.</p>
            </div>
          </div>

          <div className="flex gap-8 overflow-x-auto no-scrollbar pb-10 -mx-6 px-6">
            {TEACHERS.slice(0, 5).map((t, idx) => (
              <motion.div 
                key={t.id} 
                className="min-w-[400px] relative group"
                whileHover={{ y: -5 }}
              >
                <NexusCard className="p-10 bg-white/[0.02] border-white/5 group-hover:border-blue-500/30 transition-all overflow-hidden h-full">
                  <div className={`absolute top-0 right-0 w-40 h-40 bg-blue-600/5 blur-[80px] rounded-full group-hover:bg-blue-600/10 transition-colors`} />
                  
                  <div className="flex items-center gap-6 mb-10">
                    <div className="relative">
                      <img src={t.avatar_url} className="w-20 h-20 rounded-2xl object-cover border border-white/10" alt={t.name} />
                      <div className="absolute -top-3 -right-3 w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white text-xs font-bold border-4 border-[#0A0A0F]">
                        #{idx + 1}
                      </div>
                    </div>
                    <div>
                      <h4 className="text-2xl font-bold">{t.name}</h4>
                      <div className="text-sm font-bold text-blue-500 uppercase tracking-widest">{t.subject}</div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-6 mb-10">
                    <div className="bg-white/5 p-4 rounded-xl border border-white/5">
                      <div className="text-[10px] font-bold text-gray-500 uppercase mb-2">Weekly Score</div>
                      <div className="text-xl font-bold flex items-center gap-2">
                        <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" /> 5.0
                      </div>
                    </div>
                    <div className="bg-white/5 p-4 rounded-xl border border-white/5">
                      <div className="text-[10px] font-bold text-gray-500 uppercase mb-2">Growth</div>
                      <div className="text-xl font-bold text-emerald-500">+{Math.floor(Math.random() * 20) + 5}%</div>
                    </div>
                  </div>

                  <p className="text-gray-400 text-sm italic mb-10 leading-relaxed bg-white/5 p-5 rounded-2xl border-l-4 border-blue-600">
                    "{t.bio} Highly recommended for deep technical dives."
                  </p>

                  <div className="flex items-center justify-between pt-8 border-t border-white/5">
                    <div>
                      <div className="text-[10px] font-bold text-gray-500 uppercase mb-1">Weekly Rate</div>
                      <div className="font-bold text-xl">{t.price_crypto} {t.currency}</div>
                    </div>
                    <NexusButton className="nexus-gradient-bg px-8">Book Now</NexusButton>
                  </div>
                </NexusCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Become Teacher CTA */}
      <section className="py-32 container mx-auto px-6">
        <NexusCard className="p-0 border-none bg-gradient-to-br from-blue-600 to-indigo-700 overflow-hidden shadow-[0_40px_100px_rgba(59,130,246,0.2)]">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            <div className="p-16 lg:p-24 flex flex-col justify-center gap-8">
              <h2 className="text-4xl md:text-5xl font-bold leading-tight">Are You an Expert <br />in Your Field?</h2>
              <p className="text-blue-50/70 text-lg font-medium leading-relaxed max-w-xl">
                Join NEXUS as a private teacher. Set your own price in crypto. Teach students from your region globally. Build your own storefront. Keep 80% of earnings.
              </p>
              
              <div className="grid grid-cols-3 gap-8">
                <div>
                  <div className="text-3xl font-bold mb-1">343</div>
                  <div className="text-[10px] font-bold text-blue-100 uppercase tracking-widest">Operators</div>
                </div>
                <div>
                  <div className="text-3xl font-bold mb-1">$2.4M</div>
                  <div className="text-[10px] font-bold text-blue-100 uppercase tracking-widest">Paid Out</div>
                </div>
                <div>
                  <div className="text-3xl font-bold mb-1">3,430</div>
                  <div className="text-[10px] font-bold text-blue-100 uppercase tracking-widest">Students</div>
                </div>
              </div>

              <NexusButton className="bg-white text-blue-600 hover:bg-blue-50 px-12 h-16 w-fit font-bold text-lg shadow-2xl">
                Apply as Teacher <ChevronRight className="ml-2 w-5 h-5" />
              </NexusButton>
            </div>
            
            <div className="relative h-[400px] lg:h-auto bg-black/20 backdrop-blur-3xl p-12 flex items-center">
              <div className="w-full bg-[#0A0A0F] rounded-3xl border border-white/10 shadow-3xl overflow-hidden p-8">
                <div className="flex items-center justify-between mb-8">
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 rounded-full bg-red-500" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500" />
                    <div className="w-3 h-3 rounded-full bg-green-500" />
                  </div>
                  <div className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Operator Console v2.4</div>
                </div>
                <div className="space-y-6">
                  {[1, 2, 3].map(i => (
                    <div key={i} className="flex items-center justify-between p-4 bg-white/5 rounded-xl border border-white/5">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 bg-blue-600/20 rounded-lg" />
                        <div className="w-32 h-3 bg-white/10 rounded-full" />
                      </div>
                      <div className="w-20 h-3 bg-blue-600/40 rounded-full" />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </NexusCard>
      </section>

      <Footer />
    </div>
  )
}
