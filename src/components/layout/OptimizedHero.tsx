"use client"

import React from 'react';
import dynamic from 'next/dynamic';
import Image from 'next/image';

// Lazy load heavy components that aren't critical for initial paint
const DynamicStats = dynamic(() => import('@/components/landing/stats-bar').then(mod => mod.StatsBar), {
  ssr: false,
  loading: () => <div className="h-24 bg-white/5 animate-pulse rounded-3xl" />
});

const isDev = process.env.NODE_ENV === 'development';

export const OptimizedHero = () => {
  return (
    <section className="relative pt-32 pb-20 overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="flex-1 space-y-8">
            <h1 className="text-6xl font-bold tracking-tight">
              Instant Dev <span className="text-brand-green">Optimization.</span>
            </h1>
            <p className="text-gray-400 text-xl">
              This page uses dynamic imports and dev-optimized image handling for maximum iteration speed.
            </p>
          </div>

          <div className="flex-1 relative aspect-video w-full">
            {isDev ? (
              /* Use plain <img> in dev for zero-overhead placeholders */
              <img 
                src="https://picsum.photos/seed/dev/800/450" 
                alt="Dev Placeholder"
                className="rounded-3xl border border-white/10 w-full h-full object-cover"
                // @ts-ignore - fetchpriority is a modern attribute
                fetchpriority="high"
              />
            ) : (
              /* Use Next.js Image in production for full optimization */
              <Image 
                src="https://picsum.photos/seed/prod/800/450"
                alt="Production Asset"
                fill
                priority
                className="rounded-3xl border border-white/10 object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            )}
          </div>
        </div>

        <div className="mt-20">
          <DynamicStats />
        </div>
      </div>
    </section>
  );
};
