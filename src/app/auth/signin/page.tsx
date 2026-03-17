
"use client"

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Eye, EyeOff, ShieldAlert, ChevronLeft, Lock } from 'lucide-react'
import { useToast } from '@/hooks/use-toast'

/**
 * @fileOverview BIG BRO styled dual-login page.
 */

export default function BigBroSignIn() {
  const [showSecret, setShowSecret] = useState(false)
  const [showHash, setShowHash] = useState(false)
  const { toast } = useToast()
  const router = useRouter()

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    toast({ title: "Authenticating", description: "Verifying signature with central node..." })
    // Simulate successful login and redirect to membership upgrades
    setTimeout(() => router.push('/forum/account/upgrade'), 1000)
  }

  return (
    <div className="min-h-screen bg-[#1a2634] flex flex-col items-center justify-center p-6 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute inset-0 opacity-[0.02] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)', backgroundSize: '40px 40px' }} />

      <div className="max-w-4xl w-full space-y-12 relative z-10">
        {/* Header */}
        <div className="flex flex-col items-center space-y-2">
          <div className="w-20 h-20 text-[#3498db]">
            <svg viewBox="0 0 64 64" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
              <circle cx="32" cy="32" r="30" opacity="0.1" />
              <path d="M32 10c-12.1 0-22 9.9-22 22s9.9 22 22 22 22-9.9 22-22-9.9-22-22-22z" fill="none" stroke="currentColor" strokeWidth="2" />
              <circle cx="22" cy="28" r="4" fill="currentColor" />
              <path d="M38 24l8 8m-8 0l8-8" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
              <path d="M20 42s4 4 12 4 12-4 12-4" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
              <rect x="36" y="20" width="12" height="4" fill="currentColor" transform="rotate(45 42 22)" opacity="0.8" />
              <rect x="36" y="20" width="12" height="4" fill="currentColor" transform="rotate(-45 42 22)" opacity="0.8" />
            </svg>
          </div>
          <h1 className="text-5xl font-black tracking-tighter text-white uppercase italic">Big Bro</h1>
        </div>

        <div className="bg-white rounded-3xl overflow-hidden shadow-2xl flex flex-col md:flex-row">
          {/* Left Column: Standard Login */}
          <div className="flex-1 p-10 space-y-8 border-r border-gray-100">
            <h2 className="text-xl font-black text-black uppercase tracking-tight">Login for forum users</h2>
            
            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">Username</label>
                <input type="text" placeholder="testinf" className="w-full h-12 bg-gray-50 border border-gray-100 rounded-xl px-4 text-black font-bold focus:border-[#3498db] outline-none transition-all" />
              </div>

              <div className="space-y-1 relative">
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">Secret word</label>
                <div className="relative">
                  <input 
                    type={showSecret ? "text" : "password"} 
                    placeholder="••••••••••••••••••••••••" 
                    className="w-full h-12 bg-gray-50 border border-gray-100 rounded-xl px-4 pr-12 text-black font-bold focus:border-[#3498db] outline-none transition-all" 
                  />
                  <button type="button" onClick={() => setShowSecret(!showSecret)} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-black">
                    {showSecret ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">Password</label>
                <input type="password" placeholder="Password" className="w-full h-12 bg-gray-50 border border-gray-100 rounded-xl px-4 text-black font-bold focus:border-[#3498db] outline-none transition-all" />
              </div>

              <div className="space-y-2 pt-2">
                <div className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Examination:</div>
                <div className="font-mono text-lg font-bold text-black italic">Just Vasya</div>
                <input type="text" placeholder="Entering captcha" className="w-full h-10 bg-gray-50 border border-gray-100 rounded-lg px-4 text-sm font-bold text-black focus:border-[#3498db] outline-none transition-all" />
              </div>

              <div className="flex items-center gap-2 py-2">
                <input type="checkbox" id="remember" className="w-4 h-4 rounded border-gray-300 text-[#1a2634] focus:ring-[#1a2634]" />
                <label htmlFor="remember" className="text-xs font-bold text-black">Remember me</label>
              </div>

              <div className="flex gap-2 pt-4">
                <button type="submit" className="flex-1 h-12 bg-[#1a2634] text-white font-black uppercase tracking-widest rounded-lg hover:bg-[#2c3e50] transition-all text-xs">
                  Login
                </button>
                <button type="button" className="flex-1 h-12 bg-gray-100 text-gray-500 font-bold uppercase tracking-tight rounded-lg hover:bg-gray-200 transition-all text-[10px] leading-tight px-2">
                  Forgot your password?
                </button>
              </div>
            </form>
          </div>

          {/* Right Column: Anonymous Login */}
          <div className="flex-1 p-10 space-y-8 bg-white">
            <div className="space-y-2">
              <h2 className="text-xl font-black text-black uppercase tracking-tight">Anonymous login</h2>
              <p className="text-xs text-gray-400 font-medium leading-relaxed">
                Use your hash phrase to quickly log into your account.
              </p>
            </div>

            <div className="space-y-6 pt-16">
              <div className="space-y-2">
                <div className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Examination:</div>
                <div className="font-mono text-lg font-bold text-black italic">Just Vasya</div>
                <input type="text" placeholder="Entering captcha" className="w-[140px] h-10 bg-gray-50 border border-gray-100 rounded-lg px-4 text-sm font-bold text-black focus:border-[#3498db] outline-none transition-all" />
              </div>

              <div className="space-y-1 relative">
                <div className="relative">
                  <input 
                    type={showHash ? "text" : "password"} 
                    placeholder="HASH" 
                    className="w-full h-12 bg-gray-50 border border-gray-100 rounded-xl px-4 pr-12 text-black font-bold focus:border-[#3498db] outline-none transition-all" 
                  />
                  <button type="button" onClick={() => setShowHash(!showHash)} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-black">
                    {showHash ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>

              <button onClick={handleLogin} className="w-full h-12 bg-[#1a2634] text-white font-black uppercase tracking-widest rounded-lg hover:bg-[#2c3e50] transition-all text-xs">
                Login with HASH
              </button>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center gap-4">
          <p className="text-[11px] font-bold text-gray-500 uppercase tracking-tight">
            Don't have an account yet? <Link href="/auth/registration" className="text-white hover:underline underline-offset-4">Sign up</Link>
          </p>
          <p className="text-[9px] font-black text-gray-700 uppercase tracking-[0.4em]">
            Secure Identity Protocol v2.4
          </p>
        </div>
      </div>
    </div>
  )
}
