"use client";

import { ClimateIdentity } from "@/lib/identity";
import { motion } from "framer-motion";
import { User, Activity, Trophy, TrendingUp, LayoutDashboard } from "lucide-react";

interface IdentityLayerProps {
  identity: ClimateIdentity;
  onOpenPanel: () => void;
  userName?: string;
}

export default function IdentityLayer({ identity, onOpenPanel, userName }: IdentityLayerProps) {
  const improvement = identity.history.length > 1 
    ? identity.history[0].score - identity.history[1].score
    : 0;

  return (
    <div className="bg-black text-white border-b-4 border-black no-print">
      <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-6">
           <div className="bg-emerald-500 p-3 border-2 border-white shadow-[4px_4px_0px_0px_rgba(255,255,255,1)]">
              <User className="w-5 h-5 text-black" />
           </div>
           <div>
              <p className="text-[10px] font-black uppercase tracking-[0.3em] text-emerald-500">Climate Agent Identity</p>
              <h4 className="text-xl font-black uppercase tracking-tighter tabular-nums truncate max-w-[200px]">
                {userName || "Authenticated_Node"}
              </h4>
           </div>
        </div>

        <div className="flex items-center gap-12 text-center">
            <div className="space-y-0.5">
               <p className="text-[9px] font-black uppercase tracking-widest text-slate-500">System Best</p>
               <div className="flex items-center gap-2 justify-center">
                  <Trophy className="w-4 h-4 text-yellow-500" />
                  <span className="text-2xl font-black neo-mono">{identity.bestScore}</span>
               </div>
            </div>

            <div className="space-y-0.5">
               <p className="text-[9px] font-black uppercase tracking-widest text-slate-500">Trajectory</p>
               <div className="flex items-center gap-2 justify-center">
                  <Activity className="w-4 h-4 text-emerald-500" />
                  <span className={`text-2xl font-black neo-mono ${improvement >= 0 ? 'text-emerald-500' : 'text-rose-500'}`}>
                    {improvement >= 0 ? `+${improvement}` : improvement}
                  </span>
               </div>
            </div>

            <div className="hidden lg:block space-y-0.5">
               <p className="text-[9px] font-black uppercase tracking-widest text-slate-500">Displacement Cycles</p>
               <div className="flex items-center gap-2 justify-center">
                  <TrendingUp className="w-4 h-4 text-blue-400" />
                  <span className="text-2xl font-black neo-mono">{identity.history.length}</span>
               </div>
            </div>
        </div>

        <button 
          onClick={onOpenPanel}
          className="neo-btn bg-white text-black border-2 border-white px-6 py-2 text-xs font-black flex items-center gap-2 hover:bg-emerald-500 hover:text-black transition-all"
        >
          <LayoutDashboard className="w-4 h-4" /> OPEN ENGINE CONTROL
        </button>
      </div>
    </div>
  );
}
