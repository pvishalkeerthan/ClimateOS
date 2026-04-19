"use client";

import { HeuristicsResult, ClimateAction } from "@/lib/schema";
import { ArrowRight, Target, Car, Utensils, Zap, ShieldCheck, TrendingDown } from "lucide-react";
import { cn } from "@/lib/utils";

interface ResultsSummaryProps {
  currentScore: number;
  projectedScore: number;
  baseline: number;
  after: number;
  reduction: number;
  percent: number;
  breakdown: HeuristicsResult;
  heroAction?: ClimateAction;
  allActions: ClimateAction[];
}

export default function ResultsSummary({ 
  currentScore,
  projectedScore,
  baseline, 
  after, 
  reduction, 
  percent,
  breakdown,
  heroAction,
  allActions
}: ResultsSummaryProps) {
  
  const targetPercentage = (after / baseline) * 100;

  return (
    <div className="space-y-16 pb-12">
      {/* SECTION 1 — THE SCORE JUMP */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 border-2 border-black bg-white shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
        <div className="p-10 border-b-2 lg:border-b-0 lg:border-r-2 border-black flex flex-col justify-between">
           <div className="space-y-4">
             <h2 className="text-sm font-black uppercase tracking-[0.3em] text-slate-400">01 / Engine Performance</h2>
             <div className="flex items-center gap-8">
                <div className="space-y-1">
                  <p className="text-[10px] font-black text-slate-300 uppercase tracking-widest">Base_Score</p>
                  <span className="text-7xl md:text-8xl font-black neo-mono tabular-nums leading-none tracking-tighter">{currentScore}</span>
                </div>
                <div className="pt-8">
                  <ArrowRight className="w-8 h-8 text-slate-200" />
                </div>
                <div className="space-y-1">
                  <p className="text-[10px] font-black text-emerald-500 uppercase tracking-widest">Target_Score</p>
                  <span className="text-7xl md:text-8xl font-black neo-mono text-emerald-500 tabular-nums leading-none tracking-tighter">{projectedScore}</span>
                </div>
             </div>
           </div>
           <div className="pt-10">
             <div className="inline-block bg-black text-white px-6 py-2 text-2xl font-black neo-mono italic uppercase">
               +{projectedScore - currentScore}pt OPTIMIZATION
             </div>
           </div>
        </div>

        <div className="p-10 bg-slate-50 flex flex-col justify-between space-y-12">
           <div className="space-y-6">
             <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400">Footprint Displacement</h3>
             
             <div className="space-y-8">
               {/* Baseline Bar */}
               <div className="space-y-2">
                 <div className="flex justify-between items-end">
                   <p className="text-[10px] font-black uppercase tracking-widest">Current_Baseline</p>
                   <p className="text-2xl font-black neo-mono">{baseline.toLocaleString()} <span className="text-xs">KG/MO</span></p>
                 </div>
                 <div className="h-6 w-full border-2 border-black bg-white relative overflow-hidden">
                    <div className="absolute inset-0 bg-slate-200" />
                    <div className="absolute inset-0 bg-[repeating-linear-gradient(45deg,transparent,transparent_8px,#000_8px,#000_9px)] opacity-5" />
                 </div>
               </div>

               {/* Target Bar */}
               <div className="space-y-2">
                 <div className="flex justify-between items-end">
                   <p className="text-[10px] font-black uppercase tracking-widest text-emerald-600">Target_Outcome</p>
                   <p className="text-2xl font-black neo-mono text-emerald-600">{after.toLocaleString()} <span className="text-xs">KG/MO</span></p>
                 </div>
                 <div className="h-10 w-full border-2 border-black bg-white relative overflow-hidden">
                    <div 
                      className="absolute inset-y-0 left-0 bg-emerald-500 border-r-2 border-black transition-all duration-1000" 
                      style={{ width: `${targetPercentage}%` }}
                    />
                    <div className="absolute inset-0 flex items-center justify-end pr-4 pointer-events-none">
                       <span className="text-xs font-black neo-mono text-black">-{percent}%</span>
                    </div>
                 </div>
               </div>
             </div>
           </div>

           <div className="flex items-center gap-4 text-xs font-black uppercase tracking-tighter italic">
              <TrendingDown className="w-5 h-5 text-emerald-600" />
              This represents a monthly displacement of {reduction.toLocaleString()}kg CO2.
           </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
        {/* SECTION 2 — HERO ACTION */}
        {heroAction && (
          <div className="lg:col-span-3 border-2 border-black bg-white p-10 space-y-8 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] flex flex-col justify-between">
             <div className="space-y-4">
               <div className="flex items-center gap-2">
                 <div className="bg-emerald-600 text-white p-2">
                   <Target className="w-5 h-5" />
                 </div>
                 <h3 className="text-sm font-black uppercase tracking-[0.3em]">Critical Strategic Action</h3>
               </div>
               <h4 className="text-4xl md:text-5xl font-black leading-tight uppercase tracking-tighter">{heroAction.title}</h4>
               <p className="text-slate-500 text-lg font-bold leading-relaxed italic opacity-80 max-w-2xl">"{heroAction.reasoning}"</p>
             </div>

             <div className="pt-8 border-t-2 border-black flex items-center gap-16">
               <div>
                 <p className="neo-mono text-[10px] uppercase text-slate-400 tracking-widest mb-1">Monthly Reduction</p>
                 <p className="text-5xl font-black neo-mono tracking-tighter">-{heroAction.impact_co2_kg_per_month} <span className="text-sm">KG</span></p>
               </div>
               <div>
                 <p className="neo-mono text-[10px] uppercase text-slate-400 tracking-widest mb-1">Plan Ratio</p>
                 <p className="text-5xl font-black neo-mono text-emerald-600 tracking-tighter">{Math.round((heroAction.impact_co2_kg_per_month / (reduction || 1)) * 100)}%</p>
               </div>
             </div>
          </div>
        )}

        {/* SECTION 3 — EMISSION BREAKDOWN */}
        <div className="lg:col-span-2 border-2 border-black bg-slate-50 p-10 space-y-10 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
           <h3 className="text-xs font-black uppercase tracking-[0.3em] text-slate-400">Raw Source Breakdown</h3>
           <div className="space-y-8">
             <div className="flex items-center justify-between border-b-2 border-black/5 pb-4">
               <div className="flex items-center gap-3">
                 <Car className="w-6 h-6 text-slate-400" />
                 <span className="font-black uppercase text-[10px] tracking-widest">Commute</span>
               </div>
               <span className="neo-mono text-2xl font-black tracking-tighter">{breakdown.commute} <span className="text-[10px] opacity-40 font-normal">KG</span></span>
             </div>
             <div className="flex items-center justify-between border-b-2 border-black/5 pb-4">
               <div className="flex items-center gap-3">
                 <Utensils className="w-6 h-6 text-slate-400" />
                 <span className="font-black uppercase text-[10px] tracking-widest">Diet</span>
               </div>
               <span className="neo-mono text-2xl font-black tracking-tighter">{breakdown.diet} <span className="text-[10px] opacity-40 font-normal">KG</span></span>
             </div>
             <div className="flex items-center justify-between border-b-2 border-black/5 pb-4">
               <div className="flex items-center gap-3">
                 <Zap className="w-6 h-6 text-slate-400" />
                 <span className="font-black uppercase text-[10px] tracking-widest">Energy</span>
               </div>
               <span className="neo-mono text-2xl font-black tracking-tighter">{breakdown.electricity} <span className="text-[10px] opacity-40 font-normal">KG</span></span>
             </div>
           </div>
           
           <div className="pt-4 flex items-start gap-2 text-[10px] text-slate-400 font-black uppercase leading-tight italic">
             <ShieldCheck className="w-4 h-4 mt-0.5" />
             Validated against deterministic IPCC heuristics
           </div>
        </div>
      </div>
    </div>
  );
}
