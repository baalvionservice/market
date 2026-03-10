"use client"

import { Hero } from "@/components/landing/hero"
import { StatsBar } from "@/components/landing/stats-bar"
import { RegionsShowcase } from "@/components/landing/regions-showcase"
import { FeaturedTeachers } from "@/components/landing/featured-teachers"
import { CryptoPayment } from "@/components/landing/crypto-payment"
import { MarketplacePreview } from "@/components/landing/marketplace-preview"
import { ForumsPreview } from "@/components/landing/forums-preview"
import { Testimonials } from "@/components/landing/testimonials"
import { Footer } from "@/components/layout/footer"
import { Navbar } from "@/components/layout/navbar"

export default function Home() {
  return (
    <main className="min-h-screen bg-background selection:bg-blue-500/10 selection:text-blue-600">
      <Navbar />
      
      <Hero />
      <StatsBar />
      <RegionsShowcase />
      <FeaturedTeachers />
      <CryptoPayment />
      <MarketplacePreview />
      <ForumsPreview />
      <Testimonials />
      
      <Footer />
    </main>
  );
}
