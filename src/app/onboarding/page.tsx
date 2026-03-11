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
    <main className="min-h-screen relative flex flex-col items-center justify-center p-4 overflow-hidden bg-[#0A0A0F]">
      {/* Background Animation */}
      <div className="absolute inset-0 z-0 opacity-20 cyber-grid pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/10 rounded-full blur-[120px] pointer-events-none" />
      
      {/* Progress Indicator */}
      {step > 1 && (
        <div className="absolute top-8 left-0 right-0 flex justify-center px-4 z-10">
          <div className="w-full max-w-md flex items-center gap-2">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div 
                key={i} 
                className={`h-1 flex-1 rounded-full transition-all duration-500 ${step >= i ? 'bg-primary shadow-[0_0_10px_rgba(108,99,255,0.5)]' : 'bg-muted'}`}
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
                <div className="p-4 rounded-2xl bg-primary/10 border border-primary/20 animate-pulse">
                  <Terminal className="w-12 h-12 text-primary" />
                </div>
              </div>
              <h1 className="text-5xl md:text-7xl font-bold tracking-tighter glow-text">
                Market Underworld <span className="text-primary">Forum</span>
              </h1>
              <div className="space-y-4 max-w-2xl mx-auto">
                <p className="text-xl text-accent font-mono">
                  &gt; Accessing global underground market intelligence...
                </p>
                <p className="text-muted-foreground text-lg">
                  A hidden network where developers, professionals, researchers, students, and thinkers exchange real market insights and knowledge.
                </p>
              </div>
              <Button 
                onClick={nextStep} 
                size="lg" 
                className="h-14 px-12 text-lg rounded-full glow-border hover:scale-105 transition-all"
              >
                Enter Network
              </Button>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div key="step2" variants={containerVariants} initial="initial" animate="animate" exit="exit" className="space-y-8">
              <div className="text-center">
                <h2 className="text-3xl font-bold mb-2">Select Your Region</h2>
                <p className="text-muted-foreground font-mono">Location nodes are required for intelligence routing.</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {options.regions.map((reg) => (
                  <Card 
                    key={reg.id}
                    onClick={() => { setData({...data, region: reg.name}); nextStep(); }}
                    className={`p-6 cursor-pointer hover:border-primary transition-all group flex flex-col items-center gap-4 text-center bg-card/50 backdrop-blur-sm ${data.region === reg.name ? 'border-primary ring-1 ring-primary' : ''}`}
                  >
                    <span className="text-4xl group-hover:scale-110 transition-transform">{reg.icon}</span>
                    <h3 className="font-bold text-lg">{reg.name}</h3>
                  </Card>
                ))}
              </div>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div key="step3" variants={containerVariants} initial="initial" animate="animate" exit="exit" className="space-y-8 max-w-2xl mx-auto w-full">
              <div className="text-center">
                <h2 className="text-3xl font-bold mb-2">Purpose of Joining</h2>
                <p className="text-muted-foreground font-mono">Define your objectives within the network.</p>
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
                    className={`p-6 rounded-xl border-2 cursor-pointer transition-all flex items-start gap-4 ${data.purposes.includes(purpose.label) ? 'border-primary bg-primary/5' : 'border-border bg-card/50'}`}
                  >
                    <div className={`mt-1 w-6 h-6 rounded flex items-center justify-center border-2 ${data.purposes.includes(purpose.label) ? 'bg-primary border-primary' : 'border-muted-foreground'}`}>
                      {data.purposes.includes(purpose.label) && <Zap className="w-4 h-4 text-white fill-white" />}
                    </div>
                    <div>
                      <h3 className="font-bold text-lg">{purpose.label}</h3>
                      <p className="text-muted-foreground">{purpose.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="flex justify-center pt-4">
                <Button 
                  disabled={data.purposes.length === 0} 
                  onClick={nextStep}
                  className="h-12 px-8"
                >
                  Confirm Objectives
                </Button>
              </div>
            </motion.div>
          )}

          {step === 4 && (
            <motion.div key="step4" variants={containerVariants} initial="initial" animate="animate" exit="exit" className="space-y-8">
              <div className="text-center">
                <h2 className="text-3xl font-bold mb-2">Primary Role</h2>
                <p className="text-muted-foreground font-mono">How do you classify your contribution to the exchange?</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {options.roles.map((role) => (
                  <Card 
                    key={role.id}
                    onClick={() => { setData({...data, role: role.name}); nextStep(); }}
                    className={`p-6 cursor-pointer hover:border-primary transition-all flex flex-col gap-2 bg-card/50 backdrop-blur-sm ${data.role === role.name ? 'border-primary ring-1 ring-primary' : ''}`}
                  >
                    <h3 className="font-bold text-xl text-primary">{role.name}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{role.description}</p>
                  </Card>
                ))}
              </div>
            </motion.div>
          )}

          {step === 5 && (
            <motion.div key="step5" variants={containerVariants} initial="initial" animate="animate" exit="exit" className="space-y-8 max-w-md mx-auto w-full">
              <div className="text-center">
                <h2 className="text-3xl font-bold mb-2">Experience Level</h2>
                <p className="text-muted-foreground font-mono">The network calibrates to your depth.</p>
              </div>
              <div className="grid grid-cols-1 gap-3">
                {options.levels.map((lvl) => (
                  <Button 
                    key={lvl.id}
                    variant={data.experience === lvl.name ? 'default' : 'outline'}
                    onClick={() => { setData({...data, experience: lvl.name}); nextStep(); }}
                    className="h-16 text-lg justify-start px-8 group relative overflow-hidden"
                  >
                    <div className="flex items-center gap-4 w-full">
                      <span className="opacity-50 font-mono">0{lvl.val}</span>
                      <span className="flex-1 text-left">{lvl.name}</span>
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
                <div className="p-4 rounded-full bg-primary/10 border border-primary/20">
                  <Shield className="w-16 h-16 text-primary" />
                </div>
              </div>
              <div className="space-y-4">
                <h2 className="text-3xl font-bold">Community Agreement</h2>
                <div className="p-6 bg-card/50 border border-border rounded-2xl text-left text-muted-foreground leading-relaxed">
                  Market Underworld Forum is a global discussion platform built for serious knowledge exchange. We maintain high standards of discourse and expect all nodes to contribute value.
                </div>
              </div>
              <div className="flex items-center justify-center gap-3 py-4">
                <Checkbox 
                  id="agree" 
                  checked={data.agreement} 
                  onCheckedChange={(checked) => setData({...data, agreement: checked as boolean})} 
                />
                <label htmlFor="agree" className="text-sm font-medium cursor-pointer">
                  I agree to follow the community guidelines.
                </label>
              </div>
              <div className="flex gap-4">
                <Button variant="ghost" onClick={prevStep} className="flex-1 h-14">Back</Button>
                <Button 
                  disabled={!data.agreement || loading} 
                  onClick={handleSubmit}
                  className="flex-[2] h-14 text-lg font-bold glow-border"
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