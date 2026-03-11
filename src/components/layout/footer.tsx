"use client"

import Link from "next/link"
import { Twitter, Disc as Discord, Send as Telegram, Instagram } from "lucide-react"

const FOOTER_LINKS = [
  {
    title: "PLATFORM",
    links: [
      { name: "Education", path: "/education" },
      { name: "Marketplace", path: "/marketplace" },
      { name: "Forums", path: "/forums" },
      { name: "Statistics", path: "/stats" },
    ]
  },
  {
    title: "ACCOUNT",
    links: [
      { name: "Sign Up", path: "/onboarding" },
      { name: "Sign In", path: "/onboarding" },
      { name: "Wallet", path: "/admin/student/wallet" },
      { name: "Referrals", path: "/referrals" },
    ]
  },
  {
    title: "COMPANY",
    links: [
      { name: "About", path: "/" },
      { name: "Careers", path: "/" },
      { name: "Press", path: "/" },
      { name: "Privacy Policy", path: "/" },
      { name: "Terms", path: "/" },
    ]
  }
]

export const Footer = () => {
  return (
    <footer className="bg-black border-t border-[hsl(var(--bg-border))] pt-20 pb-10">
      <div className="container max-w-[1440px] mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-16 mb-20">
          <div className="lg:col-span-2 flex flex-col gap-6">
            <Link href="/" className="flex items-center gap-3">
              <LogoIcon className="w-8 h-8 text-[hsl(var(--green-neon))]" />
              <div className="text-xl">
                <span className="text-white font-normal">Market</span>
                <span className="text-[hsl(var(--green-neon))] font-bold ml-1">Underworld</span>
              </div>
            </Link>
            <p className="text-[hsl(var(--text-muted))] font-medium text-sm leading-relaxed max-w-sm">
              The underground marketplace where the world trades. Global education, secure trade, and exclusive communities.
            </p>
            <div className="flex gap-4">
              {[Twitter, Discord, Telegram, Instagram].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-[6px] border border-[hsl(var(--bg-border))] flex items-center justify-center text-[hsl(var(--text-muted))] hover:text-white hover:border-[hsl(var(--green-neon))] transition-all">
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {FOOTER_LINKS.map((col) => (
            <div key={col.title}>
              <h4 className="font-bold text-[11px] uppercase tracking-widest text-[hsl(var(--text-muted))] mb-8">{col.title}</h4>
              <ul className="flex flex-col gap-4">
                {col.links.map((link) => (
                  <li key={link.name}>
                    <Link href={link.path} className="text-[hsl(var(--text-secondary))] hover:text-[hsl(var(--green-neon))] text-sm font-medium transition-colors">
                      {link.name} →
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="pt-10 border-t border-[hsl(var(--bg-border))] flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-[hsl(var(--text-muted))] text-[12px] font-bold uppercase tracking-wider">
            © 2026 Market Underworld. Where the world trades.
          </div>
          
          <div className="flex gap-8">
            <TickerItem pair="BTC" val="$62,450" change="+1.8%" pos />
            <TickerItem pair="ETH" val="$3,180" change="+4.2%" pos />
            <TickerItem pair="SOL" val="$198" change="-2.1%" pos={false} />
          </div>
        </div>
      </div>
    </footer>
  )
}

function TickerItem({ pair, val, change, pos }: any) {
  return (
    <div className="flex items-center gap-2 text-[11px] font-bold mono">
      <span className="text-[hsl(var(--text-muted))]">{pair}:</span>
      <span className="text-white">{val}</span>
      <span className={pos ? 'text-[hsl(var(--green-neon))]' : 'text-[hsl(var(--error))]'}>
        {change}
      </span>
    </div>
  )
}

function LogoIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M50 10L70 35H30L50 10Z" fill="currentColor" />
      <path d="M20 40H80L75 75H25L20 40Z" fill="currentColor" />
      <rect x="25" y="75" width="10" height="15" rx="2" fill="#A0A0A0" />
      <rect x="65" y="75" width="10" height="15" rx="2" fill="#A0A0A0" />
    </svg>
  )
}
