
import { Navbar } from "@/components/layout/navbar";
import { NexusCard } from "@/components/ui/nexus-card";
import { NexusButton } from "@/components/ui/nexus-button";
import { PremiumPlan } from "@/lib/types";
import { Check, ShieldCheck, Zap, Globe, Lock } from "lucide-react";
import { PREMIUM_PLANS } from "@/lib/api-mock";
import { cn } from "@/lib/utils";

async function getPlans() {
  // Directly return mock data
  return PREMIUM_PLANS;
}

export default async function PremiumPage() {
  const plans = await getPlans();

  return (
    <div className="min-h-screen">
      <Navbar />
      
      <main className="container max-w-7xl mx-auto px-6 pt-40 pb-20 relative">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[500px] nexus-gradient-bg opacity-[0.03] blur-[150px] -z-10" />
        
        <header className="text-center max-w-3xl mx-auto space-y-6 mb-24">
          <h1 className="text-5xl md:text-7xl font-black uppercase tracking-tighter leading-tight">
            Elevate Your <span className="nexus-gradient-text italic">Position</span>
          </h1>
          <p className="text-xl text-muted-foreground">Access elite intelligence channels, priority market visibility, and dedicated professional nodes.</p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan, i) => (
            <NexusCard 
              key={plan.id} 
              className={cn(
                "p-10 flex flex-col h-full relative",
                plan.recommended && "border-primary/50 shadow-2xl shadow-primary/10 ring-1 ring-primary/20 scale-[1.05]"
              )}
            >
              {plan.recommended && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-widest">
                  Recommended Configuration
                </div>
              )}
              <div className="space-y-2 mb-10">
                <h3 className="text-2xl font-bold uppercase italic">{plan.name}</h3>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-black tracking-tighter">{plan.price}</span>
                  {plan.price !== 'Free' && <span className="text-xs text-muted-foreground uppercase font-bold">/ cycle</span>}
                </div>
              </div>
              <ul className="space-y-4 mb-12 flex-1">
                {plan.features.map(f => (
                  <li key={f} className="flex items-start gap-3 text-sm text-muted-foreground font-medium">
                    <Check className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
              <NexusButton 
                variant={plan.recommended ? 'primary' : 'outline'} 
                className="w-full"
              >
                Acquire Access
              </NexusButton>
            </NexusCard>
          ))}
        </div>

        <section className="mt-40 grid grid-cols-1 md:grid-cols-2 gap-12 items-center bg-card border border-white/5 rounded-[2rem] p-12 overflow-hidden relative">
          <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none">
            <ShieldCheck className="w-64 h-64 text-white" />
          </div>
          <div className="space-y-8 relative z-10">
            <h2 className="text-4xl font-black uppercase tracking-tight italic">Why acquire <br/>Elite Status?</h2>
            <div className="space-y-6">
              {[
                { icon: Lock, title: 'Private Market Access', desc: 'Unlock unlisted project collaborations and trade signals.' },
                { icon: Zap, title: 'Network Acceleration', desc: 'Your intelligence reports receive 10x higher visibility priority.' },
                { icon: Globe, title: 'Cross-Region Mobility', desc: 'Standard nodes are region-locked. Elite status allows global node roaming.' }
              ].map(item => (
                <div key={item.title} className="flex gap-4">
                  <div className="p-3 rounded-xl bg-primary/10 h-fit">
                    <item.icon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-1">{item.title}</h4>
                    <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="nexus-glass rounded-2xl p-8 space-y-6">
            <div className="p-4 bg-primary/10 rounded-xl border border-primary/20">
              <p className="text-xs font-bold text-primary uppercase tracking-widest mb-2">Live Node Activity</p>
              <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                <div className="h-full w-[75%] nexus-gradient-bg" />
              </div>
            </div>
            <p className="text-sm text-muted-foreground italic">"Professional status on Market Underworld reduced my deal negotiation time by 65%. The encrypted channels are world-class."</p>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-muted" />
              <div>
                <p className="text-xs font-bold uppercase">Node #8472</p>
                <p className="text-[10px] text-muted-foreground">Strategic Researcher</p>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
