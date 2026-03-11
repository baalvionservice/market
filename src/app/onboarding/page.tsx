"use client";

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { Globe, Shield, Terminal, Zap, CheckCircle2, ChevronRight, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';

export default function OnboardingPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState({
    region: '',
    purposes: [] as string[],
    role: '',
    experience: '',
    agreement: false
  });

  const [options, setOptions] = useState({
    regions: [] as any[],
    roles: [] as any[],
    levels: [] as any[]
  });

  useEffect(() => {
    async function fetchOptions() {
      const [regRes, rolesRes, levelsRes] = await Promise.all([
        fetch('/api/regions'),
        fetch('/api/roles'),
        fetch('/api/experience-levels')
      ]);
      const [regions, roles, levels] = await Promise.all([
        regRes.json(),
        rolesRes.json(),
        levelsRes.json()
      ]);
      setOptions({ regions, roles, levels });
    }
    fetchOptions();
  }, []);

  const nextStep = () => setStep(s => s + 1);
  const prevStep = () => setStep(s => s - 1);

  const handleSubmit = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/onboarding', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      const result = await response.json();
      if (result.success) {
        router.push('/dashboard');
      }
    } catch (error) {
      console.error("Onboarding failed", error);
    } finally {
      setLoading(false);
    }
  };

  const containerVariants = {
    initial: { opacity: 0, x: 20 },
    animate: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: -20 }
  };

  return (
    <main className="min-h-screen relative flex flex-col items-center justify-center p-4 overflow-hidden bg-white">
      {/* Background Animation */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-50 rounded-full blur-[120px] pointer-events-none" />
      
      {/* Progress Indicator */}
      {step > 1 && (
        <div className="absolute top-8 left-0 right-0 flex justify-center px-4 z-10">
          <div className="w-full max-w-md flex items-center gap-2">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div 
                key={i} 
                className={`h-1 flex-1 rounded-full transition-all duration-500 ${step >= i ? 'bg-blue-600' : 'bg-gray-100'}`}
              />
            ))}
          </div>
        </div>
      )}

      <div className="w-full max-w-4xl relative z-10">
        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div 
              key="step1" 
              variants={containerVariants}
              initial="initial" 
              animate="animate" 
              exit="exit"
              className="text-center space-y-8"
            >
              <div className="flex justify-center mb-4">
                <div className="p-4 rounded-2xl bg-blue-50 border border-blue-100">
                  <Terminal className="w-12 h-12 text-blue-600" />
                </div>
              </div>
              <h1 className="text-5xl md:text-7xl font-bold tracking-tighter text-black">
                Market Underworld
              </h1>
              <div className="space-y-4 max-w-2xl mx-auto">
                <p className="text-xl text-blue-600 font-mono">
                  &gt; Accessing global market knowledge...
                </p>
                <p className="text-gray-500 text-lg">
                  A hidden network where developers, professionals, researchers, students, and thinkers exchange real market insights and knowledge.
                </p>
              </div>
              <Button 
                onClick={nextStep} 
                size="lg" 
                className="h-14 px-12 text-lg rounded-full bg-black text-white hover:bg-gray-800 transition-all"
              >
                Enter Network
              </Button>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div key="step2" variants={containerVariants} initial="initial" animate="animate" exit="exit" className="space-y-8">
              <div className="text-center">
                <h2 className="text-3xl font-bold mb-2 text-black">Select Your Region</h2>
                <p className="text-gray-500 font-mono">Location nodes are required for intelligence routing.</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {options.regions.map((reg) => (
                  <Card 
                    key={reg.id}
                    onClick={() => { setData({...data, region: reg.name}); nextStep(); }}
                    className={`p-6 cursor-pointer hover:border-blue-600 transition-all group flex flex-col items-center gap-4 text-center bg-white border-black/[0.05] ${data.region === reg.name ? 'border-blue-600 ring-1 ring-blue-600' : ''}`}
                  >
                    <span className="text-4xl group-hover:scale-110 transition-transform">{reg.icon}</span>
                    <h3 className="font-bold text-lg text-black">{reg.name}</h3>
                  </Card>
                ))}
              </div>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div key="step3" variants={containerVariants} initial="initial" animate="animate" exit="exit" className="space-y-8 max-w-2xl mx-auto w-full">
              <div className="text-center">
                <h2 className="text-3xl font-bold mb-2 text-black">Purpose of Joining</h2>
                <p className="text-gray-500 font-mono">Define your objectives within the network.</p>
              </div>
              <div className="space-y-4">
                {[
                  { id: 'explore', label: 'Explore Marketplace', desc: 'I want to explore market discussions and opportunities.' },
                  { id: 'learn', label: 'Learn from Professionals', desc: 'I want to gain knowledge from experienced people.' },
                  { id: 'discussions', label: 'Join Discussions', desc: 'I want to participate in conversations and share ideas.' }
                ].map((purpose) => (
                  <div 
                    key={purpose.id}
                    onClick={() => {
                      const exists = data.purposes.includes(purpose.label);
                      setData({
                        ...data, 
                        purposes: exists 
                          ? data.purposes.filter(p => p !== purpose.label) 
                          : [...data.purposes, purpose.label]
                      });
                    }}
                    className={`p-6 rounded-xl border-2 cursor-pointer transition-all flex items-start gap-4 ${data.purposes.includes(purpose.label) ? 'border-blue-600 bg-blue-50' : 'border-black/[0.05] bg-white'}`}
                  >
                    <div className={`mt-1 w-6 h-6 rounded flex items-center justify-center border-2 ${data.purposes.includes(purpose.label) ? 'bg-blue-600 border-blue-600' : 'border-gray-300'}`}>
                      {data.purposes.includes(purpose.label) && <Zap className="w-4 h-4 text-white fill-white" />}
                    </div>
                    <div>
                      <h3 className="font-bold text-lg text-black">{purpose.label}</h3>
                      <p className="text-gray-500">{purpose.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="flex justify-center pt-4">
                <Button 
                  disabled={data.purposes.length === 0} 
                  onClick={nextStep}
                  className="h-12 px-8 bg-black text-white"
                >
                  Confirm Objectives
                </Button>
              </div>
            </motion.div>
          )}

          {step === 4 && (
            <motion.div key="step4" variants={containerVariants} initial="initial" animate="animate" exit="exit" className="space-y-8">
              <div className="text-center">
                <h2 className="text-3xl font-bold mb-2 text-black">Primary Role</h2>
                <p className="text-gray-500 font-mono">How do you classify your contribution to the exchange?</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {options.roles.map((role) => (
                  <Card 
                    key={role.id}
                    onClick={() => { setData({...data, role: role.name}); nextStep(); }}
                    className={`p-6 cursor-pointer hover:border-blue-600 transition-all flex flex-col gap-2 bg-white border-black/[0.05] ${data.role === role.name ? 'border-blue-600 ring-1 ring-blue-600' : ''}`}
                  >
                    <h3 className="font-bold text-xl text-blue-600">{role.name}</h3>
                    <p className="text-sm text-gray-500 leading-relaxed">{role.description}</p>
                  </Card>
                ))}
              </div>
            </motion.div>
          )}

          {step === 5 && (
            <motion.div key="step5" variants={containerVariants} initial="initial" animate="animate" exit="exit" className="space-y-8 max-w-md mx-auto w-full">
              <div className="text-center">
                <h2 className="text-3xl font-bold mb-2 text-black">Experience Level</h2>
                <p className="text-gray-500 font-mono">The network calibrates to your depth.</p>
              </div>
              <div className="grid grid-cols-1 gap-3">
                {options.levels.map((lvl) => (
                  <Button 
                    key={lvl.id}
                    variant={data.experience === lvl.name ? 'default' : 'outline'}
                    onClick={() => { setData({...data, experience: lvl.name}); nextStep(); }}
                    className={`h-16 text-lg justify-start px-8 group relative overflow-hidden ${data.experience === lvl.name ? 'bg-blue-600 text-white' : 'border-black/[0.05] text-black'}`}
                  >
                    <div className="flex items-center gap-4 w-full">
                      <span className="opacity-50 font-mono text-black">0{lvl.val}</span>
                      <span className="flex-1 text-left text-black">{lvl.name}</span>
                      <ChevronRight className="w-5 h-5 opacity-0 group-hover:opacity-100 transition-all translate-x-2 group-hover:translate-x-0" />
                    </div>
                  </Button>
                ))}
              </div>
            </motion.div>
          )}

          {step === 6 && (
            <motion.div key="step6" variants={containerVariants} initial="initial" animate="animate" exit="exit" className="space-y-8 max-w-xl mx-auto w-full text-center">
              <div className="flex justify-center mb-4">
                <div className="p-4 rounded-full bg-blue-50 border border-blue-100">
                  <Shield className="w-16 h-16 text-blue-600" />
                </div>
              </div>
              <div className="space-y-4">
                <h2 className="text-3xl font-bold text-black">Community Agreement</h2>
                <div className="p-6 bg-gray-50 border border-black/[0.05] rounded-2xl text-left text-gray-500 leading-relaxed">
                  Market Underworld is a global platform built for serious knowledge exchange. We maintain high standards of discourse and expect all nodes to contribute value.
                </div>
              </div>
              <div className="flex items-center justify-center gap-3 py-4">
                <Checkbox 
                  id="agree" 
                  checked={data.agreement} 
                  onCheckedChange={(checked) => setData({...data, agreement: checked as boolean})} 
                />
                <label htmlFor="agree" className="text-sm font-medium cursor-pointer text-black">
                  I agree to follow the community guidelines.
                </label>
              </div>
              <div className="flex gap-4">
                <Button variant="ghost" onClick={prevStep} className="flex-1 h-14 text-black">Back</Button>
                <Button 
                  disabled={!data.agreement || loading} 
                  onClick={handleSubmit}
                  className="flex-[2] h-14 text-lg font-bold bg-black text-white"
                >
                  {loading ? <Loader2 className="w-6 h-6 animate-spin mr-2" /> : <Zap className="w-5 h-5 mr-2" />}
                  Enter Forum
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </main>
  );
}
