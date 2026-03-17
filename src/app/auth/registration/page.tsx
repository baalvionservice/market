
"use client"

import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useRouter } from 'next/navigation'
import { Copy, Check, RefreshCw, ShieldAlert, ArrowRight } from 'lucide-react'
import { useToast } from '@/hooks/use-toast'

/**
 * @fileOverview Anonymous "BIG BRO" style registration page.
 */

export default function BigBroRegistration() {
  const [step, setStep] = useState('form') // 'form' | 'success'
  const [captchaInput, setCaptchaInput] = useState('')
  const [isRegistering, setIsRegistering] = useState(false)
  const [generatedCredentials, setGeneratedCredentials] = useState({ id: '', hash: '' })
  const { toast } = useToast()
  const router = useRouter()

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault()
    if (captchaInput.toLowerCase() !== 'granula') {
      toast({ variant: 'destructive', title: 'Invalid Captcha', description: 'Please enter the word correctly.' })
      return
    }

    setIsRegistering(true)
    // Simulate generation delay
    await new Promise(resolve => setTimeout(resolve, 2000))

    const newId = `ANON-${Math.random().toString(36).substr(2, 9).toUpperCase()}`
    const newHash = Array.from({ length: 4 }, () => Math.random().toString(36).substr(2, 5)).join('-').toUpperCase()

    setGeneratedCredentials({ id: newId, hash: newHash })
    setIsRegistering(false)
    setStep('success')
  }

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text)
    toast({ title: 'Copied!', description: `${label} copied to clipboard.` })
  }

  return (
    <div className="min-h-screen bg-[#1a2634] flex flex-col items-center justify-center p-6 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute inset-0 opacity-[0.02] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)', backgroundSize: '40px 40px' }} />

      <div className="max-w-xl w-full space-y-12 relative z-10">
        {/* Header */}
        <div className="flex flex-col items-center space-y-4">
          <div className="w-24 h-24 text-[#3498db]">
            <svg viewBox="0 0 64 64" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
              <circle cx="32" cy="32" r="30" opacity="0.1" />
              <path d="M32 10c-12.1 0-22 9.9-22 22s9.9 22 22 22 22-9.9 22-22-9.9-22-22-22z" fill="none" stroke="currentColor" strokeWidth="2" />
              {/* Character Face */}
              <circle cx="22" cy="28" r="4" fill="currentColor" />
              <path d="M38 24l8 8m-8 0l8-8" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
              <path d="M20 42s4 4 12 4 12-4 12-4" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
              {/* Band-aid */}
              <rect x="36" y="20" width="12" height="4" fill="currentColor" transform="rotate(45 42 22)" opacity="0.8" />
              <rect x="36" y="20" width="12" height="4" fill="currentColor" transform="rotate(-45 42 22)" opacity="0.8" />
            </svg>
          </div>
          <h1 className="text-6xl font-black tracking-tighter text-white uppercase italic">Big Bro</h1>
        </div>

        <AnimatePresence mode="wait">
          {step === 'form' ? (
            <motion.div
              key="form"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-3xl p-10 shadow-2xl space-y-8"
            >
              <div className="space-y-4">
                <p className="text-[#5A5A7A] text-lg font-medium leading-relaxed">
                  The system will automatically generate a random anonymous user ID and a random hash phrase for you.
                </p>
                <div className="space-y-1">
                  <h3 className="text-sm font-black text-black uppercase tracking-tight">Examination:</h3>
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Necessarily</p>
                </div>
              </div>

              <form onSubmit={handleRegister} className="space-y-6">
                <div className="space-y-4">
                  <div className="bg-gray-50 border border-gray-100 p-6 rounded-xl flex items-center justify-center select-none">
                    <span className="text-4xl font-mono tracking-[0.2em] text-gray-400 blur-[0.5px] rotate-[-2deg]">granula</span>
                  </div>
                  <input 
                    type="text"
                    required
                    value={captchaInput}
                    onChange={(e) => setCaptchaInput(e.target.value)}
                    placeholder="Entering captcha"
                    className="w-full h-14 bg-white border-2 border-gray-100 rounded-xl px-6 text-black font-bold focus:border-[#3498db] outline-none transition-all"
                  />
                </div>

                <button 
                  type="submit"
                  disabled={isRegistering}
                  className="w-full h-16 bg-[#1a2634] text-white font-black uppercase tracking-widest rounded-xl hover:bg-[#2c3e50] transition-all flex items-center justify-center gap-3 disabled:opacity-50"
                >
                  {isRegistering ? (
                    <>
                      <RefreshCw className="w-5 h-5 animate-spin" />
                      Initializing...
                    </>
                  ) : (
                    'Registration'
                  )}
                </button>
              </form>
            </motion.div>
          ) : (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-white rounded-3xl p-10 shadow-2xl space-y-8 text-center"
            >
              <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                <Check className="w-10 h-10" />
              </div>
              
              <div className="space-y-2">
                <h2 className="text-3xl font-black text-black uppercase italic">Access Authorized</h2>
                <p className="text-gray-500 font-medium">Save these credentials securely. They cannot be recovered.</p>
              </div>

              <div className="space-y-4">
                <div className="p-6 bg-gray-50 rounded-2xl border border-gray-100 text-left relative group">
                  <div className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em] mb-2">Anonymous User ID</div>
                  <div className="text-xl font-mono font-bold text-black">{generatedCredentials.id}</div>
                  <button 
                    onClick={() => copyToClipboard(generatedCredentials.id, 'User ID')}
                    className="absolute right-4 top-1/2 -translate-y-1/2 p-2 text-gray-300 hover:text-[#3498db] transition-colors"
                  >
                    <Copy className="w-5 h-5" />
                  </button>
                </div>

                <div className="p-6 bg-gray-50 rounded-2xl border border-gray-100 text-left relative group">
                  <div className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em] mb-2">Security Hash Phrase</div>
                  <div className="text-sm font-mono font-bold text-[#FF3D57] break-all">{generatedCredentials.hash}</div>
                  <button 
                    onClick={() => copyToClipboard(generatedCredentials.hash, 'Hash Phrase')}
                    className="absolute right-4 top-1/2 -translate-y-1/2 p-2 text-gray-300 hover:text-[#3498db] transition-colors"
                  >
                    <Copy className="w-5 h-5" />
                  </button>
                </div>
              </div>

              <div className="bg-amber-50 border border-amber-100 p-4 rounded-2xl flex items-start gap-4 text-left">
                <ShieldAlert className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                <p className="text-[11px] text-amber-800 font-bold leading-relaxed uppercase">
                  DO NOT SHARE THESE CREDENTIALS. THIS IS THE ONLY TIME THEY WILL BE DISPLAYED.
                </p>
              </div>

              <button 
                onClick={() => router.push('/auth/signin')}
                className="w-full h-16 bg-[#3498db] text-white font-black uppercase tracking-widest rounded-xl hover:bg-[#2980b9] transition-all flex items-center justify-center gap-3"
              >
                Enter Underworld <ArrowRight className="w-5 h-5" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        <p className="text-center text-[10px] font-black text-gray-600 uppercase tracking-[0.4em]">
          Encrypted Registration Protocol v2.4
        </p>
      </div>
    </div>
  )
}
