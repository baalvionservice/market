
"use client"

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Navbar } from '@/components/layout/navbar';
import { Footer } from '@/components/layout/footer';
import { ListingCard, Badge } from '@/components/ui/ListingCard';
import { AppButton } from '@/components/ui/AppButton';
import { 
  ShieldCheck, 
  Wallet, 
  Lock, 
  CheckCircle2, 
  ArrowRight,
  RefreshCw,
  Clock,
  AlertCircle
} from 'lucide-react';
import { cn } from '@/lib/utils';

export default function CheckoutEscrow() {
  const [step, setStep] = useState(1);
  const [isProcessing, setIsProcessing] = useState(false);

  const handlePayment = () => {
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      setStep(2);
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-brand-base text-text-primary">
      <Navbar />
      
      <main className="container max-w-5xl mx-auto px-6 pt-44 pb-32">
        <header className="mb-16 space-y-4 text-center">
          <div className="w-16 h-16 rounded-full bg-brand-green/10 flex items-center justify-center text-brand-green mx-auto mb-6 border border-brand-green/20">
            <ShieldCheck className="w-8 h-8" />
          </div>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight font-display uppercase">Secure Trade <span className="text-brand-green">Checkout.</span></h1>
          <p className="text-text-muted font-mono text-xs uppercase tracking-widest">Session #MU-TX-8472910-SECURE</p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7 space-y-8">
            <AnimatePresence mode="wait">
              {step === 1 ? (
                <motion.div 
                  key="step1"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="space-y-8"
                >
                  <ListingCard className="bg-brand-surface border-brand-border p-10 space-y-10">
                    <div className="space-y-6">
                      <h3 className="text-xl font-bold uppercase font-mono tracking-widest text-text-muted">Protocol 01: Escrow Configuration</h3>
                      
                      <div className="space-y-4">
                        <label className="text-[10px] font-bold text-text-muted uppercase tracking-widest">Select Payment Method</label>
                        <div className="grid grid-cols-3 gap-4">
                          {['ETH', 'BTC', 'USDT'].map(coin => (
                            <button key={coin} className="p-4 rounded-md border border-brand-border bg-brand-void hover:border-brand-green transition-all text-center">
                              <div className="font-mono font-bold text-white">{coin}</div>
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="p-6 rounded-md bg-brand-void border border-brand-border space-y-4">
                        <div className="flex justify-between text-sm">
                          <span className="text-text-muted uppercase font-bold text-[10px] tracking-widest">Destination Address</span>
                          <span className="text-white font-mono">MU_ESCROW_NODE_MAINNET</span>
                        </div>
                        <div className="h-12 bg-brand-elevated rounded flex items-center px-4 font-mono text-xs text-brand-green break-all">
                          0x71C7656EC7ab88b098defB751B7401B5f6d8976F
                        </div>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <div className="flex items-center gap-3 p-4 bg-brand-green/5 border border-brand-green/20 rounded-md">
                        <AlertCircle className="w-5 h-5 text-brand-green" />
                        <p className="text-xs text-brand-green font-medium leading-relaxed">
                          FUNDS ARE HELD IN ESCROW. Funds will only be released to the seller once you confirm delivery of the item or digital guide.
                        </p>
                      </div>
                      <AppButton 
                        onClick={handlePayment} 
                        isLoading={isProcessing}
                        className="w-full h-16 font-mono text-sm uppercase tracking-[0.2em]"
                      >
                        Initialize Escrow Payment
                      </AppButton>
                    </div>
                  </ListingCard>
                </motion.div>
              ) : (
                <motion.div 
                  key="step2"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="space-y-8"
                >
                  <ListingCard className="bg-brand-green/5 border-brand-green/30 p-12 text-center space-y-8">
                    <div className="w-20 h-20 bg-brand-green text-brand-void rounded-full flex items-center justify-center mx-auto shadow-[0_0_40px_rgba(57,255,20,0.3)]">
                      <CheckCircle2 className="w-10 h-10" />
                    </div>
                    <div className="space-y-4">
                      <h2 className="text-3xl font-bold uppercase font-display">Escrow Held ✅</h2>
                      <p className="text-text-secondary leading-relaxed max-w-md mx-auto">
                        Transaction <span className="text-brand-green font-mono">0x4f2a...8b3c</span> is confirmed. The seller has been notified to proceed with delivery.
                      </p>
                    </div>
                    <div className="pt-8 grid grid-cols-2 gap-4">
                      <AppButton variant="secondary" className="font-mono text-[10px] uppercase">Message Seller</AppButton>
                      <AppButton className="font-mono text-[10px] uppercase">Track Delivery</AppButton>
                    </div>
                  </ListingCard>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <aside className="lg:col-span-5 space-y-8">
            <ListingCard className="bg-brand-surface border-brand-border p-8 space-y-8">
              <h3 className="text-sm font-bold uppercase font-mono tracking-widest text-text-muted">Order Intelligence</h3>
              
              <div className="flex gap-4 pb-8 border-b border-brand-border">
                <div className="w-20 h-20 bg-brand-void rounded border border-brand-border" />
                <div className="flex-1 space-y-1">
                  <div className="text-[9px] font-bold text-brand-green uppercase font-mono">COMMODITIES</div>
                  <div className="font-bold text-white text-lg">High-Grade Lithium Concentrate</div>
                  <div className="text-[10px] text-text-muted uppercase font-bold">Seller: Andes Mining Group</div>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex justify-between text-sm">
                  <span className="text-text-muted font-medium">Order Subtotal</span>
                  <span className="text-white font-mono">15,000 USDT</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-text-muted font-medium">Escrow Fee (2%)</span>
                  <span className="text-white font-mono">300 USDT</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-text-muted font-medium">Network Gas</span>
                  <span className="text-white font-mono">12.40 USDT</span>
                </div>
                <div className="pt-4 border-t border-brand-border flex justify-between items-end">
                  <span className="font-bold text-white uppercase text-xs tracking-widest">Total Trade Value</span>
                  <div className="text-right">
                    <div className="text-3xl font-bold text-brand-green font-mono">15,312.40</div>
                    <div className="text-[10px] text-text-muted font-bold uppercase tracking-widest">USDT</div>
                  </div>
                </div>
              </div>
            </ListingCard>

            <div className="p-6 bg-brand-void border border-brand-border rounded-md flex gap-4">
              <Clock className="w-5 h-5 text-text-muted shrink-0" />
              <p className="text-[10px] text-text-muted leading-relaxed font-medium uppercase tracking-wider">
                TRADE EXPIRATION: Seller must initiate delivery within 48 hours or escrow will automatically revert to buyer wallet.
              </p>
            </div>
          </aside>
        </div>
      </main>
      <Footer />
    </div>
  );
}
