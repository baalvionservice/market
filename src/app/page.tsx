"use client"

import { motion } from "framer-motion"
import { Navbar } from "@/components/layout/navbar"
import { NexusButton } from "@/components/ui/nexus-button"
import { NexusCard, NexusBadge } from "@/components/ui/nexus-card"
import { Shield, BookOpen, ShoppingBag, Radio, ArrowRight } from "lucide-react"
import Link from "next/link"

export default function Home() {
  return (
    <main className="min-h-screen bg-background relative overflow-hidden font-body">
      <Navbar />
      
      <section className="relative pt-48 pb-32 px-6">
        <div className="container mx-auto max-w-5xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <NexusBadge variant="info" className="mb-8">The Professional Standard</NexusBadge>
            
            <h1 className="text-6xl md:text-7xl font-bold mb-8 leading-[1.05] tracking-tight text-gray-900">
              The premium hub for <br /><span className="text-blue-600">secure trade.</span>
            </h1>
            
            <p className="text-gray-500 text-xl max-w-2xl mx-auto mb-14 font-medium leading-relaxed">
              Experience an ultra-clean, elite ecosystem for high-fidelity commerce and education. Designed for clarity and absolute trust.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/marketplace">
                <NexusButton size="lg" className="px-12">
                  Browse Market
                </NexusButton>
              </Link>
              <Link href="/education">
                <NexusButton size="lg" variant="secondary" className="px-12">
                  Academy Access
                </NexusButton>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-32 px-6">
        <div className="container mx-auto max-w-7xl">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { title: 'Academy', desc: 'Expert education for modern operators.', icon: BookOpen, link: '/education' },
              { title: 'Marketplace', desc: 'Trusted exchange for digital goods.', icon: ShoppingBag, link: '/marketplace' },
              { title: 'Intel', desc: 'Secure communication and forums.', icon: Radio, link: '/forums' },
              { title: 'Dashboard', desc: 'Comprehensive control systems.', icon: Shield, link: '/admin' },
            ].map((pillar, i) => (
              <Link key={i} href={pillar.link}>
                <NexusCard className="h-full group hover:-translate-y-1 transition-all duration-300">
                  <div className="p-3 bg-gray-50 rounded-2xl w-fit mb-8 text-gray-400 group-hover:bg-blue-50 group-hover:text-blue-600 transition-colors">
                    <pillar.icon className="w-6 h-6" />
                  </div>
                  <h4 className="text-2xl font-bold mb-4">{pillar.title}</h4>
                  <p className="text-gray-500 text-[15px] leading-relaxed mb-10">{pillar.desc}</p>
                  <div className="flex items-center text-sm font-bold text-blue-600">
                    Explore <ArrowRight className="ml-1 w-4 h-4" />
                  </div>
                </NexusCard>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <footer className="py-20 border-t border-gray-100">
        <div className="container mx-auto px-6 text-center text-gray-400 text-sm font-medium">
          <p>© 2024 Market Under World. Elite Standard Platform.</p>
        </div>
      </footer>
    </main>
  );
}