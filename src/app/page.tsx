"use client";

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function RootPage() {
  const router = useRouter();

  useEffect(() => {
    // Redirect to onboarding automatically for this prototype
    router.push('/onboarding');
  }, [router]);

  return (
    <div className="min-h-screen bg-black flex items-center justify-center">
      <div className="text-primary font-mono animate-pulse">Initializing connection...</div>
    </div>
  );
}