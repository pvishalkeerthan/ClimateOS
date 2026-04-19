"use client";

import Link from "next/link";
import { Leaf, BarChart3, CloudRain, ArrowRight, Target, ShieldCheck } from "lucide-react";
import { useState } from "react";
import MethodologyModal from "@/components/MethodologyModal";

export default function Home() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#fcfcfc] text-black flex flex-col items-center justify-center p-6 relative overflow-hidden">
      {/* Pattern Background */}
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(#000_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none opacity-[0.03]" />
      
      <main className="max-w-4xl w-full text-center z-10 space-y-24 py-12">
        <div className="space-y-10">
          <div className="inline-block border-2 border-black bg-black text-white px-8 py-3 shadow-[6px_6px_0px_0px_rgba(16,185,129,0.5)]">
             <h1 className="text-6xl md:text-9xl font-black uppercase tracking-tighter">
               Climate<span className="text-emerald-500 underline decoration-[12px] underline-offset-[12px]">OS</span>
             </h1>
          </div>
          
          <p className="text-2xl md:text-3xl text-slate-900 max-w-3xl mx-auto font-black leading-none uppercase tracking-tighter">
            Decision-first engine for <br className="hidden md:block" />
            <span className="italic text-emerald-600">quantified planetary impact.</span>
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-8">
          <Link
            href="/analyze"
            className="w-full sm:w-auto neo-btn bg-emerald-600 text-white flex items-center justify-center gap-3 group text-2xl px-16 py-8 border-2 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:bg-black transition-all"
          >
            START ANALYSIS
            <ArrowRight className="w-8 h-8 group-hover:translate-x-3 transition-transform" />
          </Link>
          <button 
            onClick={() => setIsModalOpen(true)}
            className="w-full sm:w-auto border-2 border-black bg-white text-black text-2xl px-16 py-8 font-black uppercase tracking-widest shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:bg-slate-50 hover:border-emerald-600 hover:text-emerald-700 transition-all cursor-pointer active:translate-x-[2px] active:translate-y-[2px] active:shadow-none"
          >
            METHODOLOGY
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-0 border-2 border-black shadow-[10px_10px_0px_0px_rgba(0,0,0,1)] bg-white">
          <div className="p-12 border-b-2 md:border-b-0 md:border-r-2 border-black space-y-6 text-left group hover:bg-emerald-50 transition-all cursor-default">
            <h3 className="font-black text-2xl uppercase tracking-tighter">01 / TRACEABLE</h3>
            <p className="text-[10px] font-black uppercase leading-relaxed opacity-40 group-hover:opacity-100 transition-opacity tracking-widest text-slate-600">Exact CO2 source mapping for every lifestyle habit.</p>
          </div>
          <div className="p-12 border-b-2 md:border-b-0 md:border-r-2 border-black space-y-6 text-left group hover:bg-emerald-50 transition-all cursor-default">
            <h3 className="font-black text-2xl uppercase tracking-tighter">02 / FEASIBLE</h3>
            <p className="text-[10px] font-black uppercase leading-relaxed opacity-40 group-hover:opacity-100 transition-opacity tracking-widest text-slate-600">Action ranking filtered by real-world budget constraints.</p>
          </div>
          <div className="p-12 space-y-6 text-left group hover:bg-emerald-50 transition-all cursor-default">
            <h3 className="font-black text-2xl uppercase tracking-tighter">03 / QUANTIFIED</h3>
            <p className="text-[10px] font-black uppercase leading-relaxed opacity-40 group-hover:opacity-100 transition-opacity tracking-widest text-slate-600">Hard tonnage relief calculated using IPCC standard heuristics.</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-12 pt-8 opacity-20">
           <div className="flex items-center gap-2 font-black uppercase text-xs tracking-[0.3em]">
             <ShieldCheck className="w-4 h-4" /> Validated
           </div>
           <div className="flex items-center gap-2 font-black uppercase text-xs tracking-[0.3em]">
             <Target className="w-4 h-4" /> Ranked
           </div>
           <div className="flex items-center gap-2 font-black uppercase text-xs tracking-[0.3em]">
             <BarChart3 className="w-4 h-4" /> Traceable
           </div>
        </div>
      </main>

      <MethodologyModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />

      <footer className="absolute bottom-12 font-black text-[10px] tracking-[0.5em] uppercase text-black">
        ClimateOS // DECISION_ENGINE
      </footer>
    </div>
  );
}
