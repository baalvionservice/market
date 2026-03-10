"use client"

import Link from "next/link"
import { Twitter, Disc as Discord, Send as Telegram, Instagram } from "lucide-react"
import { TICKER_DATA } from "@/lib/mock-data"

const FOOTER_LINKS = [
  {
    title: "Platform",
    links: [
      { name: "Education", path: "/education" },
      { name: "Marketplace", path: "/marketplace" },
      { name: "Forums", path: "/forums" },
      { name: "VIP Orders", path: "/marketplace" },
      { name: "Crypto Wallet", path: "/admin" },
    ]
  },
  {
    title: "Regions",
    links: [
      { name: "East Asia", path: "/education?region=eap" },
      { name: "Europe", path: "/education?region=eca" },
      { name: "Latin America", path: "/education?region=lac" },
      { name: "MENA", path: "/education?region=men" },
      { name: "North America", path: "/education?region=nam" },
    ]
  },
  {
    title: "Support",
    links: [
      { name: "Help Center", path: "/" },
      { name: "Contact", path: "/" },
      { name: "Privacy Policy", path: "/" },
      { name: "Terms of Service", path: "/" },
    ]
  }
]

export const Footer = () => {
  return (
    <footer className="bg-[#0A0A0F] border-t border-white/5 pt-32 pb-10">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-16 mb-24">
          <div className="lg:col-span-2 flex flex-col gap-8">
            <Link href="/" className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl nexus-gradient-bg flex items-center justify-center text-white shadow-lg">
                <span className="font-bold text-[14px]">NX</span>
              </div>
              <span className="font-bold text-2xl tracking-tight">NEXUS</span>
            </Link>
            <p className="text-gray-500 font-medium leading-relaxed max-w-sm">
              Learn. Trade. Connect. Globally. The elite ecosystem connecting private teachers with students via blockchain.
            </p>
            <div className="flex gap-4">
              {[Twitter, Discord, Telegram, Instagram].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-full border border-white/5 flex items-center justify-center text-gray-500 hover:text-white hover:border-white/20 transition-all">
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {FOOTER_LINKS.map((col) => (
            <div key={col.title}>
              <h4 className="font-bold text-sm uppercase tracking-widest text-gray-400 mb-8">{col.title}</h4>
              <ul className="flex flex-col gap-4">
                {col.links.map((link) => (
                  <li key={link.name}>
                    <Link href={link.path} className="text-gray-500 hover:text-blue-500 font-medium transition-colors">
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          <div className="text-gray-600 text-[13px] font-bold uppercase tracking-wider">
            © 2025 NEXUS. All rights reserved. Powered by Blockchain.
          </div>
          
          <div className="flex flex-wrap justify-center gap-6">
            {TICKER_DATA.slice(0, 3).map((item) => (
              <div key={item.pair} className="flex items-center gap-2 text-[11px] font-bold">
                <span className="text-gray-600">{item.pair}:</span>
                <span className="text-gray-300">{item.price}</span>
                <span className={item.change.startsWith('+') ? 'text-emerald-500' : 'text-red-500'}>
                  {item.change}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
