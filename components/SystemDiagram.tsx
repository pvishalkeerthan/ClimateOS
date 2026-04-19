"use client";

import { Cpu, Zap, ShieldCheck, Target, ArrowRight } from "lucide-react";

export default function SystemDiagram() {
  const steps = [
    { label: "Heuristics", icon: <Zap className="w-3 h-3" />, color: "bg-blue-100" },
    { label: "AI", icon: <Cpu className="w-3 h-3" />, color: "bg-emerald-100" },
    { label: "Validation", icon: <ShieldCheck className="w-3 h-3" />, color: "bg-amber-100" },
    { label: "Decision", icon: <Target className="w-3 h-3" />, color: "bg-black text-white" },
  ];

  return (
    <div className="hidden lg:flex items-center gap-0 no-print">
       <div className="flex items-center gap-3 pr-6 border-r-2 border-slate-200">
         <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
         <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Engine_Status: ONLINE</span>
       </div>
       
       <div className="flex items-center pl-6">
         {steps.map((step, idx) => (
           <div key={idx} className="flex items-center">
             <div className="flex flex-col items-center group">
                <div className={`w-3 h-3 border-2 border-black rotate-45 transition-colors ${step.color.includes('emerald') ? 'bg-emerald-500' : 'bg-white'}`} />
                <span className="text-[8px] font-black uppercase tracking-widest text-slate-400 mt-2 opacity-60">
                  {step.label}
                </span>
             </div>
             {idx < steps.length - 1 && (
               <div className="w-12 h-[2px] bg-slate-200 mx-2 mb-4" />
             )}
           </div>
         ))}
       </div>
    </div>
  );
}
