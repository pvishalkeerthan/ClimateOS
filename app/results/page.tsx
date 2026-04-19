"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { AnalyzeOutput, UserInput } from "@/lib/schema";
import ResultsSummary from "@/components/ResultsSummary";
import ActionCard from "@/components/ActionCard";
import SimulationSimulator from "@/components/SimulationSimulator";
import CollectiveImpact from "@/components/CollectiveImpact";
import ImpactCard from "@/components/ImpactCard";
import { ArrowLeft, ArrowRight, BrainCircuit, LogOut, LogIn, Fingerprint, ShieldAlert, Zap } from "lucide-react";
import Link from "next/link";
import { useUser } from "@auth0/nextjs-auth0";
import { motion } from "framer-motion";
import { ClimateIdentity, identityUtils, ActionStatus } from "@/lib/identity";
import IdentityLayer from "@/components/IdentityLayer";
import IdentityPanel from "@/components/IdentityPanel";
import ContextualLogin from "@/components/ContextualLogin";

export default function ResultsPage() {
  const [results, setResults] = useState<AnalyzeOutput | null>(null);
  const [input, setInput] = useState<UserInput | null>(null);
  const [identity, setIdentity] = useState<ClimateIdentity | null>(null);
  const router = useRouter();
  const { user, isLoading: isAuthLoading } = useUser();

  useEffect(() => {
    const data = localStorage.getItem("climate_results");
    const inputData = localStorage.getItem("climate_input");
    if (!data || !inputData) {
      router.push("/analyze");
      return;
    }
    try {
      const parsedResults = JSON.parse(data);
      setResults(parsedResults);
      setInput(JSON.parse(inputData));

      // IDENTITY SYNC
      if (user?.sub) {
        const currentIdentity = identityUtils.recordResult(user.sub, parsedResults);
        setIdentity(currentIdentity);
      }
    } catch (e) {
      console.error("Failed to parse climate results", e);
      router.push("/analyze");
    }
  }, [router, user?.sub]);

  const handleActionStatusChange = (actionTitle: string, status: ActionStatus) => {
    if (!user?.sub) return;
    const updated = identityUtils.updateActionStatus(user.sub, actionTitle, status);
    setIdentity(updated);
  };

  if (!results || !input) return null;

  const topActionImpact = results.hero_action?.impact_co2_kg_per_month || 0;
  const topActionPercent = Math.round((topActionImpact / results.baseline_emissions) * 100);

  return (
    <div className="min-h-screen bg-[#fcfcfc] text-black print:p-0">
      <div className="px-6 py-12 md:px-12 md:py-20">
        <div className="max-w-7xl mx-auto space-y-24">
          
          {/* HEADER CONTENT (TITLE ONLY) */}
          <div className="text-center space-y-6 pt-12 pb-24 border-b-4 border-black no-print">
             <p className="text-xs font-black uppercase tracking-[0.5em] text-emerald-600">Decision Registry Active</p>
             <h1 className="text-4xl md:text-6xl font-black uppercase tracking-tighter leading-none">
               Strategic Impact <br /> Playbook
             </h1>
          </div>

        {/* TOP HEADLINE: THE BIG WIN */}
        <div className="text-center space-y-6">
           <p className="text-xs font-black uppercase tracking-[0.5em] text-emerald-600">Decision Found</p>
           <h1 className="text-5xl md:text-8xl font-black uppercase tracking-tighter leading-tight max-w-5xl mx-auto">
             You can reduce <span className="underline decoration-emerald-500 decoration-8 underline-offset-8 italic">{topActionPercent}%</span> of your emissions with <span className="text-emerald-600">just 1 change.</span>
           </h1>
        </div>

        {/* PRIMARY WOW: COLLECTIVE IMPACT ENGINE */}
        <CollectiveImpact individualReduction={results.total_monthly_reduction} />

        {/* DECISION SUMMARY (SCORE JUMP) */}
        <ResultsSummary 
          currentScore={results.current_score}
          projectedScore={results.projected_score}
          baseline={results.baseline_emissions}
          after={results.after_emissions}
          reduction={results.total_monthly_reduction}
          percent={results.reduction_percent}
          breakdown={results.breakdown}
          heroAction={results.hero_action}
          allActions={results.actions}
        />

        {/* CONTEXTUAL LOGIN FOR GUESTS */}
        {!identity && (
          <ContextualLogin />
        )}

        {/* WHAT-IF SIMULATOR */}
        <div className="py-12">
          <SimulationSimulator initialInput={input} initialResults={results} />
        </div>

        {/* STRATEGIC PLAYBOOK (ACTION LIST) */}
        <div className="space-y-16 pt-24 border-t-4 border-black">
           <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-8">
              <div className="space-y-3">
                <p className="text-[10px] font-black uppercase tracking-[0.5em] text-slate-400 flex items-center gap-2">
                   <Zap className="w-4 h-4 text-emerald-500" /> Decision Registry
                </p>
                <h2 className="text-6xl md:text-8xl font-black uppercase tracking-tighter leading-none text-emerald-600">
                  Top Priority Change
                </h2>
              </div>
           </div>
           
           <div className="max-w-4xl mx-auto">
              {results.hero_action && (
                <ActionCard 
                  action={results.hero_action} 
                  profile={{ user: user?.name, email: user?.email }}
                  status={identity?.trackedActions.find(a => a.id === results.hero_action?.title)?.status}
                  onStatusChange={identity ? (s) => handleActionStatusChange(results.hero_action!.title, s) : undefined}
                />
              )}
           </div>

           {results.actions.length > 1 && (
           <div className="space-y-12">
              <details className="group border-2 border-black bg-white">
                 <summary className="flex items-center justify-between p-8 cursor-pointer list-none select-none hover:bg-slate-50 transition-colors">
                    <div className="flex items-center gap-4">
                       <BrainCircuit className="w-6 h-6" />
                       <h3 className="text-2xl font-black uppercase tracking-tighter">Explore Extended Impact Tactics</h3>
                    </div>
                    <div className="text-4xl font-black transform group-open:rotate-45 transition-transform">+</div>
                 </summary>
                  <div className="p-8 border-t-2 border-black grid grid-cols-1 md:grid-cols-2 gap-8">
                    {results.actions.slice(1).map((action, idx) => (
                      <ActionCard 
                        key={idx} 
                        action={action} 
                        profile={{ user: user?.name, email: user?.email }}
                        status={identity?.trackedActions.find(a => a.id === action.title)?.status}
                        onStatusChange={identity ? (s) => handleActionStatusChange(action.title, s) : undefined}
                      />
                    ))}
                  </div>
              </details>
           </div>
           )}
        </div>

        {/* REJECTED ALTERNATIVES (SYSTEM LOG) */}
        {results.rejected_alternatives && results.rejected_alternatives.length > 0 && (
          <div className="bg-slate-50 border-2 border-black p-12 space-y-8">
             <div className="flex items-center gap-3">
                <ShieldAlert className="w-6 h-6 text-rose-600" />
                <h3 className="text-2xl font-black uppercase tracking-tighter">Discarded Strategies <span className="text-sm opacity-40 font-bold ml-2">(Max 1)</span></h3>
             </div>
             <div className="grid grid-cols-1 gap-8">
                {results.rejected_alternatives.slice(0, 1).map((alt, i) => (
                  <div key={i} className="p-6 border-2 border-dashed border-slate-300 space-y-2 opacity-60">
                     <p className="text-xs font-black uppercase tracking-widest text-slate-400 underline decoration-rose-400">Low_Efficiency_Conflict</p>
                     <p className="text-lg font-black uppercase">{alt.action}</p>
                     <p className="text-xs font-bold italic text-slate-500">Reason: {alt.reason}</p>
                  </div>
                ))}
             </div>
          </div>
        )}

        {/* NEXT STEPS (THE LOOP) */}
        <div className="border-4 border-black bg-black text-white p-12 space-y-8 text-center shadow-[12px_12px_0px_0px_rgba(16,185,129,0.5)]">
           <div className="space-y-4">
              <h3 className="text-4xl md:text-6xl font-black uppercase tracking-tighter">Next Step: Close the gap</h3>
              <p className="text-xl font-bold opacity-60 max-w-2xl mx-auto">
                Your target score is {results.projected_score}. You can still bridge the remaining {100 - (results.projected_score || 0)} points by aggressive lifestyle simulation.
              </p>
           </div>
           <Link 
             href="/analyze" 
             className="inline-flex items-center gap-4 px-12 py-6 bg-emerald-600 text-white border-2 border-white text-2xl font-black uppercase tracking-tighter hover:bg-white hover:text-black transition-all"
           >
             SIMULATE AGAIN <ArrowRight className="w-8 h-8" />
           </Link>
        </div>

        {/* SHARE IMPACT (VIRAL HOOK) */}
        <div className="space-y-10 py-12 text-center">
            <h3 className="text-3xl font-black uppercase tracking-tighter">Broadcast Your Impact</h3>
            <ImpactCard results={results} />
        </div>

        {/* FOOTER */}
        <div className="text-center py-20 border-t-4 border-black no-print">
           <div className="inline-block px-10 py-4 border-2 border-black bg-black text-white text-[10px] font-black uppercase tracking-[0.5em] italic shadow-[8px_8px_0px_0px_rgba(16,185,129,0.5)]">
             ClimateOS // STRATEGIC_SIMULATION_DATA
           </div>
        </div>
        </div>
      </div>
    </div>
  );
}
