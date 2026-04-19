"use client";

import { X, Cpu, Target, BarChart3, ShieldCheck, Zap } from "lucide-react";
import { useEffect } from "react";

interface MethodologyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function MethodologyModal({ isOpen, onClose }: MethodologyModalProps) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-6">
      <div 
        className="absolute inset-0 bg-black/80 backdrop-blur-none transition-opacity" 
        onClick={onClose}
      />
      
      <div className="relative bg-white w-full max-w-4xl border-4 border-black shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] overflow-hidden max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="p-6 border-b-4 border-black flex items-center justify-between bg-black text-white">
           <div className="flex items-center gap-3">
              <Cpu className="w-5 h-5" />
              <h2 className="text-xl font-black uppercase tracking-tight">System Methodology</h2>
           </div>
           <button onClick={onClose} className="p-1 hover:bg-white hover:text-black transition-colors border-2 border-transparent hover:border-black">
             <X className="w-6 h-6" />
           </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-8 md:p-16 space-y-16">
          <div className="space-y-6">
            <h3 className="text-4xl md:text-6xl font-black uppercase tracking-tighter leading-tight italic">
              "TRACKING IS <span className="bg-black text-white px-2">AWARENESS</span>.<br /> 
              DECISION IS <span className="text-emerald-600">IMPACT</span>."
            </h3>
            <p className="text-slate-500 font-extrabold uppercase text-xs tracking-[0.2em] leading-loose max-w-2xl">
              ClimateOS operates on a strictly validated processing pipeline built on IPCC Standard Heuristics and Gemini Strategic Analysis.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
             <div className="p-8 border-4 border-black space-y-6 hover:bg-emerald-50 transition-colors group shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
               <div className="w-12 h-12 bg-black text-white flex items-center justify-center font-black text-xl group-hover:rotate-12 transition-transform">01</div>
               <h4 className="font-black uppercase text-sm tracking-widest border-b-2 border-black inline-block">Deterministic</h4>
               <p className="text-[11px] font-bold uppercase opacity-70 leading-relaxed">
                 Baseline computed using standard emission factors before LLM ingestion.
               </p>
             </div>
 
             <div className="p-8 border-4 border-black space-y-6 hover:bg-emerald-50 transition-colors group shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
               <div className="w-12 h-12 bg-black text-white flex items-center justify-center font-black text-xl group-hover:rotate-12 transition-transform">02</div>
               <h4 className="font-black uppercase text-sm tracking-widest border-b-2 border-black inline-block">Traced</h4>
               <p className="text-[11px] font-bold uppercase opacity-70 leading-relaxed">
                 Action savings mapped directly to tracked habit baselines for parity.
               </p>
             </div>
 
             <div className="p-8 border-4 border-black space-y-6 hover:bg-emerald-50 transition-colors group shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
               <div className="w-12 h-12 bg-black text-white flex items-center justify-center font-black text-xl group-hover:rotate-12 transition-transform">03</div>
               <h4 className="font-black uppercase text-sm tracking-widest border-b-2 border-black inline-block">Optimized</h4>
               <p className="text-[11px] font-bold uppercase opacity-70 leading-relaxed">
                 Playbook filtered by real-world budget and time constraints provided.
               </p>
             </div>
          </div>

          <div className="border-4 border-black p-10 bg-emerald-50 flex flex-col md:flex-row items-center justify-between gap-8 relative overflow-hidden">
             <div className="absolute top-0 right-0 w-24 h-24 bg-[repeating-linear-gradient(45deg,#000,#000_2px,transparent_2px,transparent_8px)] opacity-10" />
             <div className="space-y-3 z-10">
               <div className="flex items-center gap-2 font-black uppercase text-[10px] tracking-[0.4em] text-emerald-700">
                 <ShieldCheck className="w-5 h-5" />
                 Validated_Logic_Node
               </div>
               <p className="font-black text-2xl md:text-3xl uppercase tracking-tighter leading-none">
                 Habit-to-tonnage parity <br /> confirmed via IPCC V2.
               </p>
             </div>
             <div className="flex -space-x-3 z-10">
                <div className="w-16 h-16 border-4 border-black bg-white flex items-center justify-center font-black text-2xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">H</div>
                <div className="w-16 h-16 border-4 border-black bg-white flex items-center justify-center font-black text-2xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">T</div>
                <div className="w-16 h-16 border-4 border-black bg-emerald-500 flex items-center justify-center font-black text-2xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">D</div>
             </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-8 border-t-4 border-black flex justify-end bg-slate-50">
           <button 
             onClick={onClose}
             className="neo-btn bg-black text-white w-full md:w-auto px-12"
           >
             SYSTEM ACKNOWLEDGED
           </button>
        </div>
      </div>
    </div>
  );
}
