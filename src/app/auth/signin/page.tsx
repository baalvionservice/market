"use client"

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Terminal, Lock, Mail, ArrowRight, ShieldAlert, ChevronLeft } from 'lucide-react';
import { AppButton } from '@/components/ui/AppButton';
import { ListingCard } from '@/components/ui/ListingCard';
import { useToast } from '@/hooks/use-toast';

export default function SignInPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();
  const { toast } = useToast();

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 1500));

    if (email === 'superadmin@marketunderworld.com' && password === 'Admin@123') {
      router.push('/admin');
    } else if (email === 'teacher1@marketunderworld.com' && password === 'Teacher@123') {
      router.push('/teacher-dashboard');
    } else if (email === 'seller1@marketunderworld.com' && password === 'Seller@123') {
      router.push('/seller-dashboard');
    } else if (email === 'student1@marketunderworld.com' && password === 'Student@123') {
      router.push('/student-dashboard');
    } else {
      toast({
        variant: "destructive",
        title: "Access Denied",
        description: "Invalid identity signature or security key.",
      });
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-6 relative overflow-hidden scanline">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-brand-green/5 via-transparent to-transparent pointer-events-none" />
      
      <div className="max-w-md w-full relative z-10 space-y-12">
        <div className="text-center space-y-6">
          <Link href="/" className="inline-flex items-center gap-2 text-text-muted hover:text-white transition-colors text-[10px] font-bold uppercase tracking-widest mb-8">
            <ChevronLeft className="w-4 h-4" /> Return to Surface
          </Link>
          <div className="flex justify-center">
            <div className="w-20 h-20 rounded-2xl bg-brand-green/10 border border-brand-green/20 flex items-center justify-center text-brand-green">
              <Lock className="w-10 h-10" />
            </div>
          </div>
          <div className="space-y-2">
            <h1 className="text-4xl font-bold tracking-tighter uppercase italic leading-none text-white">Identity <span className="text-brand-green">Challenge.</span></h1>
            <p className="text-text-muted font-mono text-xs uppercase tracking-widest">Verify credentials to enter node.</p>
          </div>
        </div>

        <ListingCard className="bg-brand-surface border-brand-border p-10 space-y-8">
          <form onSubmit={handleSignIn} className="space-y-6">
            <div className="space-y-2">
              <label className="text-[10px] font-bold text-text-muted uppercase tracking-widest ml-1">Assigned Email</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-text-ghost" />
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="identity@node.io"
                  className="w-full bg-brand-void border border-brand-border h-12 rounded px-12 text-sm font-mono text-white outline-none focus:border-brand-green transition-all"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-end">
                <label className="text-[10px] font-bold text-text-muted uppercase tracking-widest ml-1">Security Key</label>
                <button type="button" className="text-[9px] font-bold text-text-ghost hover:text-brand-green uppercase">Recover Key</button>
              </div>
              <div className="relative">
                <Terminal className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-text-ghost" />
                <input 
                  type="password" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full bg-brand-void border border-brand-border h-12 rounded px-12 text-sm font-mono text-white outline-none focus:border-brand-green transition-all"
                  required
                />
              </div>
            </div>

            <AppButton type="submit" className="w-full h-14 font-mono text-sm uppercase tracking-[0.2em]" isLoading={isLoading}>
              Verify Identity <ArrowRight className="ml-2 w-4 h-4" />
            </AppButton>
          </form>

          <div className="pt-6 border-t border-brand-border text-center">
            <Link href="/admin-demo-access" className="flex items-center justify-center gap-2 text-[10px] font-bold text-semantic-warning uppercase tracking-widest hover:underline">
              <ShieldAlert className="w-3.5 h-3.5" />
              Access Demo Credentials
            </Link>
          </div>
        </ListingCard>

        <p className="text-center text-[10px] text-text-ghost font-bold uppercase tracking-[0.3em]">
          All connections are monitored and logged by the central protocol.
        </p>
      </div>
    </div>
  );
}
