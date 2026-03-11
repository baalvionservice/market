"use client"

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { Shield, Zap, Globe, User, GraduationCap, ShoppingBag, ChevronRight, Terminal } from 'lucide-react';
import { AppButton } from '@/components/ui/AppButton';
import { REGIONS } from '@/data/mockData';

export default function Onboarding() {
  const [step, setStep] = useState(1);
  const [role, setRole] = useState('');
  const [region, setRegion] = useState('');
  const router = useRouter();

  const handleComplete = () => {
    const path = role === 'TEACHER' ? '/admin/teacher' : role === 'SELLER' ? '/admin/seller' : role === 'SUPER_ADMIN' ? '/admin/super' : '/student/dashboard';
    router.push(path);
  };

  return (
    <div className="min-h-screen bg-black flex flex-col items-center justify-center p-6 relative overflow-hidden scanline">
      <div className="max-w-4xl w-full relative z-10">
        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div 
              key="step1"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
              className="text-center space-y-12"
            >
              <div className="flex justify-center">
                <div className="w-24 h-24 rounded-3xl bg-[#39FF14]/10 border border-[#39FF14]/20 flex items-center justify-center text-[#39FF14]">
                  <Terminal className="w-12 h-12" />
                </div>
              </div>
              <div className="space-y-6">
                <h1 className="text-6xl font-bold tracking-tighter uppercase italic">Market <span className="text-[#39FF14]">Underworld.</span></h1>
                <p className="text-[#C8CDD8] text-xl font-mono">Initializing connection to global trade network...</p>
              </div>
              <AppButton size="xl" onClick={() => setStep(2)}>Enter Network <ChevronRight className="ml-2 w-5 h-5" /></AppButton>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div 
              key="step2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-12"
            >
              <div className="text-center space-y-4">
                <h2 className="text-4xl font-bold uppercase tracking-tight">Identify Your <span className="text-[#39FF14]">Role.</span></h2>
                <p className="text-[#6B7280] font-mono text-sm uppercase">Select your primary function within the exchange.</p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                  { id: 'STUDENT', name: 'Learner', icon: GraduationCap, desc: 'Acquire high-precision knowledge from global masters.' },
                  { id: 'TEACHER', name: 'Operator', icon: Zap, desc: 'Deliver elite sessions and broadcast trade intelligence.' },
                  { id: 'SELLER', name: 'Merchant', icon: ShoppingBag, desc: 'Control inventory and fulfill global trade requests.' },
                ].map((r) => (
                  <button 
                    key={r.id}
                    onClick={() => { setRole(r.id); setStep(3); }}
                    className="p-8 rounded-xl bg-[#111318] border border-[#252A33] text-left hover:border-[#39FF14] transition-all group"
                  >
                    <r.icon className="w-10 h-10 text-[#6B7280] group-hover:text-[#39FF14] mb-6 transition-colors" />
                    <h3 className="text-xl font-bold mb-2 uppercase">{r.name}</h3>
                    <p className="text-xs text-[#6B7280] leading-relaxed font-mono">{r.desc}</p>
                  </button>
                ))}
              </div>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div 
              key="step3"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-12"
            >
              <div className="text-center space-y-4">
                <h2 className="text-4xl font-bold uppercase tracking-tight">Assign <span className="text-[#39FF14]">Region.</span></h2>
                <p className="text-[#6B7280] font-mono text-sm uppercase">Intelligence routing is based on your physical node.</p>
              </div>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {REGIONS.map((reg) => (
                  <button 
                    key={reg.id}
                    onClick={() => { setRegion(reg.name); handleComplete(); }}
                    className="p-6 rounded-xl bg-[#111318] border border-[#252A33] text-center hover:border-[#3B82F6] transition-all group"
                  >
                    <div className="text-4xl mb-4 group-hover:scale-110 transition-transform">{reg.icon}</div>
                    <h3 className="text-[10px] font-bold text-[#6B7280] uppercase tracking-widest group-hover:text-white">{reg.name}</h3>
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}