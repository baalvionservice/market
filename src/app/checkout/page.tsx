"use client"

import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Shield, 
  Clock, 
  CheckCircle2, 
  CreditCard, 
  MapPin, 
  Truck, 
  ChevronRight, 
  ChevronLeft,
  Lock,
  ArrowRight,
  Info,
  Gift
} from 'lucide-react'
import { NexusButton } from '@/components/ui/nexus-button'
import { NexusCard, NexusBadge } from '@/components/ui/nexus-card'
import { Input } from '@/components/ui/input'
import { useToast } from '@/hooks/use-toast'
import { useRouter } from 'next/navigation'

const MOCK_ITEMS = [
  { id: 'p1', name: 'AirPods Pro 3', price: 180, qty: 1, variant: 'White', img: 'https://picsum.photos/seed/airpods/100/100' },
  { id: 'p2', name: 'iPhone 16 Pro 256GB', price: 1200, qty: 1, variant: 'Titanium', img: 'https://picsum.photos/seed/iphone/100/100' },
  { id: 'p3', name: 'Apple Watch Ultra 2', price: 750, qty: 1, variant: '49mm', img: 'https://picsum.photos/seed/watch/100/100' }
]

export default function CheckoutPage() {
  const [step, setStep] = useState(1)
  const [timer, setTimer] = useState(600)
  const [discountCode, setDiscountCode] = useState('')
  const [isApplied, setIsApplied] = useState(false)
  const [processingPhase, setProcessingPhase] = useState(0)
  const { toast } = useToast()
  const router = useRouter()

  const subtotal = MOCK_ITEMS.reduce((acc, item) => acc + item.price, 0)
  const shipping = 12
  const discount = isApplied ? subtotal * 0.1 : 0
  const total = subtotal + shipping - discount
  const ethTotal = (total / 2900).toFixed(3)

  useEffect(() => {
    const interval = setInterval(() => {
      setTimer(t => (t > 0 ? t - 1 : 600))
    }, 1000)
    return () => clearInterval(interval)
  }, [])

  const formatTime = (s: number) => `${Math.floor(s / 60)}:${(s % 60).toString().padStart(2, '0')}`

  const handleApplyDiscount = () => {
    if (discountCode === 'NEXUS10') {
      setIsApplied(true)
      toast({ title: "Code Applied!", description: "10% discount has been subtracted." })
    } else {
      toast({ variant: "destructive", title: "Invalid Code", description: "This promo code doesn't exist." })
    }
  }

  const startPayment = () => {
    setStep(4)
    setTimeout(() => setProcessingPhase(1), 1500)
    setTimeout(() => setProcessingPhase(2), 3000)
    setTimeout(() => setProcessingPhase(3), 4500)
    setTimeout(() => router.push(`/checkout/confirmation/NX-2026-${Math.floor(10000 + Math.random() * 90000)}`), 6000)
  }

  return (
    <div className="min-h-screen bg-[#050508] text-white pt-24 pb-32">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-12 items-start">
          
          {/* Main Checkout Flow */}
          <div className="flex-1 space-y-12">
            <header className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#6C63FF] to-[#00D4FF] flex items-center justify-center text-white shadow-lg">NX</div>
              <div>
                <h1 className="text-3xl font-bold flex items-center gap-2">Secure Checkout <Lock className="w-4 h-4 text-emerald-400" /></h1>
                <p className="text-gray-500 text-sm font-medium">All data is encrypted and blockchain secured</p>
              </div>
            </header>

            {/* Step Indicators */}
            <div className="flex items-center gap-4">
              {[1, 2, 3].map(i => (
                <div key={i} className="flex items-center gap-4 group">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs transition-all ${step >= i ? 'bg-[#6C63FF] text-white shadow-lg' : 'bg-white/5 text-gray-500 border border-white/5'}`}>{i}</div>
                  {i < 3 && <div className={`w-12 h-0.5 rounded-full transition-all ${step > i ? 'bg-[#6C63FF]' : 'bg-white/5'}`} />}
                </div>
              ))}
            </div>

            <AnimatePresence mode="wait">
              {step === 1 && (
                <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }} className="space-y-10">
                  <section className="space-y-6">
                    <h3 className="text-xl font-bold">Contact Information</h3>
                    <div className="p-6 bg-white/[0.02] border border-white/5 rounded-3xl flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <img src="https://picsum.photos/seed/aryan/100/100" className="w-12 h-12 rounded-xl" alt="" />
                        <div>
                          <div className="font-bold">Aryan Mehta</div>
                          <div className="text-xs text-gray-500">aryan@nexus.io • Verified ✅</div>
                        </div>
                      </div>
                      <NexusButton variant="outline" size="sm" className="border-white/10 text-[10px]">LOGOUT</NexusButton>
                    </div>
                    <div className="space-y-4">
                      <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest pl-1">Delivery Update Phone</label>
                      <Input defaultValue="+91 98765 43210" className="h-12 bg-black/40 border-white/10 font-bold" />
                    </div>
                  </section>
                  <NexusButton className="w-full h-14 bg-[#6C63FF] text-white font-bold" onClick={() => setStep(2)}>Continue to Shipping <ArrowRight className="w-4 h-4 ml-2" /></NexusButton>
                </motion.div>
              )}

              {step === 2 && (
                <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }} className="space-y-10">
                  <section className="space-y-6">
                    <h3 className="text-xl font-bold">Shipping Address</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <button className="p-6 rounded-3xl bg-[#6C63FF]/5 border border-[#6C63FF]/30 text-left space-y-2 relative">
                        <div className="text-xs font-bold text-[#6C63FF] uppercase tracking-widest">Home 🏠</div>
                        <div className="font-bold">42 MG Road, Indiranagar</div>
                        <div className="text-[10px] text-gray-500 font-bold uppercase">Bangalore, IN 560038</div>
                        <div className="absolute top-4 right-4 text-[#6C63FF]"><CheckCircle2 className="w-5 h-5" /></div>
                      </button>
                      <button className="p-6 rounded-3xl bg-white/[0.02] border border-white/5 text-left flex items-center justify-center text-gray-500 hover:bg-white/5 transition-all">
                        + Add New Address
                      </button>
                    </div>
                  </section>

                  <section className="space-y-6">
                    <h3 className="text-xl font-bold">Shipping Method</h3>
                    <div className="space-y-3">
                      {[
                        { id: 'std', label: 'Standard Shipping', time: '7-10 business days', price: '12 USDT' },
                        { id: 'exp', label: 'Express Shipping', time: '3-5 business days', price: '28 USDT' },
                      ].map(m => (
                        <div key={m.id} className={`p-5 rounded-2xl border transition-all flex items-center justify-between cursor-pointer ${m.id === 'std' ? 'bg-white/5 border-white/10' : 'bg-transparent border-white/5 grayscale opacity-60'}`}>
                          <div className="flex items-center gap-4">
                            <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-gray-400"><Truck className="w-5 h-5" /></div>
                            <div>
                              <div className="font-bold text-sm">{m.label}</div>
                              <div className="text-[10px] text-gray-500 font-bold uppercase">{m.time}</div>
                            </div>
                          </div>
                          <div className="font-bold text-sm">{m.price}</div>
                        </div>
                      ))}
                    </div>
                  </section>

                  <div className="flex gap-4">
                    <NexusButton variant="outline" className="flex-1 h-14 border-white/10" onClick={() => setStep(1)}>Back</NexusButton>
                    <NexusButton className="flex-[2] h-14 bg-[#6C63FF] text-white font-bold" onClick={() => setStep(3)}>Continue to Payment</NexusButton>
                  </div>
                </motion.div>
              )}

              {step === 3 && (
                <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }} className="space-y-10">
                  <section className="space-y-6">
                    <h3 className="text-xl font-bold">💰 Crypto Payment</h3>
                    
                    <div className="p-8 bg-gradient-to-br from-emerald-500/10 to-transparent border border-emerald-500/20 rounded-[2.5rem] text-center space-y-6">
                      <div className="text-[10px] font-bold text-emerald-400 uppercase tracking-[0.2em]">Amount to Pay</div>
                      <div className="text-5xl font-bold tracking-tighter text-white">{ethTotal} <span className="text-2xl text-gray-500">ETH</span></div>
                      <div className="text-xs text-gray-500 font-bold uppercase tracking-widest">≈ {total} USDT</div>
                      
                      <div className="flex gap-2 p-1 bg-black/40 rounded-xl border border-white/5 max-w-xs mx-auto">
                        {['ETH', 'BTC', 'USDT'].map(c => (
                          <button key={c} className={`flex-1 py-2 rounded-lg text-xs font-bold transition-all ${c === 'ETH' ? 'bg-emerald-500 text-black shadow-lg' : 'text-gray-500'}`}>{c}</button>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-4">
                      <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Discount Code</label>
                      <div className="flex gap-2">
                        <Input value={discountCode} onChange={(e) => setDiscountCode(e.target.value)} className="h-12 bg-black/40 border-white/10" placeholder="NEXUS10" />
                        <NexusButton variant="outline" className="px-8 h-12 border-white/10" onClick={handleApplyDiscount}>APPLY</NexusButton>
                      </div>
                    </div>

                    <div className="p-6 bg-white/[0.02] border border-white/5 rounded-3xl space-y-6">
                      <div className="flex justify-between items-center">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-400 font-bold">E</div>
                          <div>
                            <div className="font-bold text-sm">NEXUS Wallet</div>
                            <div className="text-[10px] text-gray-500">Balance: 0.842 ETH</div>
                          </div>
                        </div>
                        <div className="text-emerald-400 text-xs font-bold">INSUFFICIENT FUNDS ❌</div>
                      </div>
                      <div className="pt-4 border-t border-white/5 flex gap-4">
                        <NexusButton variant="outline" className="flex-1 border-white/10 text-xs font-bold h-12">Pay from MetaMask</NexusButton>
                        <NexusButton className="flex-1 bg-white/5 border border-white/10 text-white h-12 text-xs font-bold" onClick={startPayment}>Simulate Success</NexusButton>
                      </div>
                    </div>
                  </section>

                  <div className="p-4 bg-amber-500/5 border border-amber-500/10 rounded-2xl flex items-center gap-4">
                    <Clock className="w-5 h-5 text-amber-500" />
                    <div className="text-xs text-gray-400 font-medium leading-relaxed">
                      Rate locked for <span className="text-white font-bold">{formatTime(timer)}</span>. After this, prices will refresh based on market volatility.
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <NexusButton variant="outline" className="flex-1 h-14 border-white/10" onClick={() => setStep(2)}>Back</NexusButton>
                    <NexusButton className="flex-[2] h-14 bg-emerald-500 text-black font-bold" onClick={startPayment}>Confirm & Pay {ethTotal} ETH</NexusButton>
                  </div>
                </motion.div>
              )}

              {step === 4 && (
                <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="flex flex-col items-center justify-center py-20 text-center space-y-12">
                  <div className="relative">
                    <div className="w-32 h-32 border-4 border-emerald-500/20 rounded-full flex items-center justify-center">
                      <div className="w-24 h-24 border-4 border-t-emerald-500 border-r-emerald-500/20 border-b-emerald-500/20 border-l-emerald-500/20 rounded-full animate-spin" />
                    </div>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <Lock className="w-10 h-10 text-emerald-400" />
                    </div>
                  </div>
                  <div className="space-y-4">
                    <h2 className="text-3xl font-bold tracking-tight">
                      {processingPhase === 0 && '🔐 Securing Transaction...'}
                      {processingPhase === 1 && '⚡ Processing Payment...'}
                      {processingPhase === 2 && '✅ Broadcasting to Blockchain...'}
                      {processingPhase === 3 && '📦 Confirming Order...'}
                    </h2>
                    <p className="text-gray-500 font-medium">Please do not refresh the page</p>
                    {processingPhase >= 2 && (
                      <div className="font-mono text-[10px] text-[#00D4FF] bg-[#00D4FF]/5 px-4 py-2 rounded-lg border border-[#00D4FF]/10 mt-4">
                        TX: 0x4f2a7b9c8d3e...2b5f
                      </div>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Sticky Order Summary */}
          <aside className="w-full lg:w-96 shrink-0 sticky top-32">
            <NexusCard className="p-8 border-white/10 bg-white/[0.02] shadow-2xl space-y-8">
              <h3 className="text-xl font-bold flex items-center gap-3">
                Order Summary 
                <span className="bg-white/5 text-[10px] px-2 py-0.5 rounded-full text-gray-500">3</span>
              </h3>
              
              <div className="space-y-6 max-h-[300px] overflow-y-auto no-scrollbar pr-2">
                {MOCK_ITEMS.map(item => (
                  <div key={item.id} className="flex gap-4">
                    <img src={item.img} className="w-14 h-14 rounded-xl object-cover shrink-0" alt="" />
                    <div className="flex-1">
                      <div className="flex justify-between items-start">
                        <div className="font-bold text-sm line-clamp-1">{item.name}</div>
                        <div className="font-bold text-sm">{item.price}</div>
                      </div>
                      <div className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">{item.variant} • Qty: {item.qty}</div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-8 border-t border-white/5 space-y-4">
                <div className="flex justify-between text-sm font-bold text-gray-500">
                  <span>Subtotal</span>
                  <span className="text-white">{subtotal} USDT</span>
                </div>
                <div className="flex justify-between text-sm font-bold text-gray-500">
                  <span>Shipping</span>
                  <span className="text-white">{shipping} USDT</span>
                </div>
                {isApplied && (
                  <div className="flex justify-between text-sm font-bold text-emerald-400">
                    <span>Discount (10%)</span>
                    <span>-{discount} USDT</span>
                  </div>
                )}
                <div className="pt-4 border-t border-white/5 flex justify-between items-end">
                  <span className="text-lg font-bold">Total</span>
                  <div className="text-right">
                    <div className="text-3xl font-bold text-white">{total} USDT</div>
                    <div className="text-xs text-gray-500 font-bold">≈ {ethTotal} ETH</div>
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-4">
                <div className="flex items-center gap-3 text-xs font-bold text-gray-500">
                  <Shield className="w-4 h-4 text-emerald-500" /> Payment secured by NEXUS
                </div>
                <div className="flex items-center gap-3 text-xs font-bold text-gray-500">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" /> Instant verification
                </div>
              </div>
            </NexusCard>
          </aside>

        </div>
      </div>
    </div>
  )
}
