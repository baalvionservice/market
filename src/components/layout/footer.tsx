import React from 'react';
import Link from 'next/link';

export const Footer = () => {
  return (
    <footer className="bg-black border-t border-[#1F232B] pt-20 pb-10">
      <div className="max-w-[1440px] mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-16 mb-20">
          <div className="md:col-span-2 space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded bg-[#39FF14] flex items-center justify-center text-black font-bold text-xs">MU</div>
              <span className="text-white font-bold tracking-tight">Market Underworld</span>
            </div>
            <p className="text-[#6B7280] max-w-sm text-sm leading-relaxed font-mono">
              The underground marketplace where the world trades. Global education, secure trade, and exclusive communities.
            </p>
          </div>
          
          <div>
            <h4 className="text-[10px] font-bold text-white uppercase tracking-[0.2em] mb-8">Platform</h4>
            <ul className="space-y-4 text-xs font-bold text-[#6B7280] uppercase">
              <li><Link href="/education" className="hover:text-[#39FF14]">Education</Link></li>
              <li><Link href="/marketplace" className="hover:text-[#39FF14]">Marketplace</Link></li>
              <li><Link href="/forums" className="hover:text-[#39FF14]">Forums</Link></li>
              <li><Link href="/stats" className="hover:text-[#39FF14]">Live Stats</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-[10px] font-bold text-white uppercase tracking-[0.2em] mb-8">Account</h4>
            <ul className="space-y-4 text-xs font-bold text-[#6B7280] uppercase">
              <li><Link href="/onboarding" className="hover:text-[#39FF14]">Join Network</Link></li>
              <li><Link href="/onboarding" className="hover:text-[#39FF14]">Access Node</Link></li>
              <li><Link href="/referrals" className="hover:text-[#39FF14]">Referral Program</Link></li>
            </ul>
          </div>
        </div>

        <div className="pt-10 border-t border-[#1F232B] flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-[10px] font-bold text-[#3D4450] uppercase tracking-widest">
            © 2026 Market Underworld. All rights reserved.
          </div>
          <div className="flex gap-8">
            {['Twitter', 'Discord', 'Telegram'].map(link => (
              <a key={link} href="#" className="text-[10px] font-bold text-[#6B7280] uppercase tracking-widest hover:text-[#39FF14]">{link}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};