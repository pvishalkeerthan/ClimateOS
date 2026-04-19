import { useState } from "react";
import { ClimateAction } from "@/lib/schema";
import { Target, Info, BrainCircuit, Clock, DollarSign, ArrowRightCircle, Loader2, TrendingDown, Landmark, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

import { ActionStatus } from "@/lib/identity";

interface ActionCardProps {
  action: ClimateAction;
  profile?: any;
  status?: ActionStatus;
  onStatusChange?: (newStatus: ActionStatus) => void;
}

export default function ActionCard({ action, profile, status, onStatusChange }: ActionCardProps) {
  const [explanation, setExplanation] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleAskMore = async () => {
    setIsLoading(true);
    try {
      const res = await fetch("/api/explain", {
        method: "POST",
        body: JSON.stringify({ action, profile }),
      });
      const data = await res.json();
      setExplanation(data.explanation);
    } catch (err) {
      console.error("Failed to explain:", err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="border-2 border-black bg-white p-6 flex flex-col justify-between h-full group transition-all hover:-translate-y-1 hover:-translate-x-1 hover:shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
      <div className="space-y-6">
        <div className="space-y-3">
          <div className="flex items-start justify-between">
            <div className="bg-black text-white px-3 py-1 text-[9px] font-black uppercase tracking-widest">
              {action.source}
            </div>
            <div className="flex items-center gap-1 text-[9px] font-black uppercase text-slate-400">
              <BrainCircuit className="w-3 h-3" />
              {Math.round(action.confidence * 100)}% RELIABLE
            </div>
          </div>
          <h3 className="text-2xl font-black uppercase tracking-tighter leading-none group-hover:text-emerald-600 transition-colors">
            {action.title}
          </h3>
          <p className="text-slate-500 text-[11px] font-bold leading-relaxed italic border-l-4 border-slate-200 pl-3">
            "{action.reasoning}"
          </p>
        </div>

        {/* Impact Equivalents - WHY THIS MATTERS */}
        {action.equivalents && (
          <div className="bg-emerald-50 border-2 border-emerald-200 p-4 space-y-3">
            <div className="flex items-center gap-2 text-emerald-700">
               <Sparkles className="w-3 h-3" />
               <span className="text-[9px] font-black uppercase tracking-widest">Global Relativity</span>
            </div>
            <div className="grid grid-cols-2 gap-4">
               <div>
                  <p className="text-[8px] font-black uppercase text-emerald-800/40">Vehicle Offset</p>
                  <p className="text-sm font-black text-emerald-900">{action.equivalents.driving_km} KM Driving</p>
               </div>
               <div>
                  <p className="text-[8px] font-black uppercase text-emerald-800/40">Grid Offset</p>
                  <p className="text-sm font-black text-emerald-900">{action.equivalents.electricity_days} Home Days</p>
               </div>
            </div>
          </div>
        )}

        <div className="grid grid-cols-2 gap-3">
          <div className="border-2 border-black p-3 flex flex-col gap-0.5 bg-white">
            <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-1">
              <Clock className="w-3 h-3" /> Effort
            </span>
            <span className="text-xs font-black uppercase">{action.effort}</span>
          </div>
          <div className="border-2 border-black p-3 flex flex-col gap-0.5 bg-white">
            <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-1">
              <DollarSign className="w-3 h-3" /> Cost
            </span>
            <span className="text-xs font-black uppercase">{action.cost}</span>
          </div>
        </div>

        {/* Tradeoffs */}
        {action.tradeoffs && action.tradeoffs.length > 0 && (
          <div className="space-y-2">
            <p className="text-[9px] font-black uppercase tracking-widest text-slate-400 italic">SYSTEM_TRADEOFFS</p>
            <div className="flex flex-wrap gap-2">
              {action.tradeoffs.map((t, i) => (
                <span key={i} className="text-[9px] font-black border border-slate-200 px-2 py-0.5 bg-slate-50">{t}</span>
              ))}
            </div>
          </div>
        )}

        {/* Gemini Reason Block */}
        <div className="bg-slate-100 p-4 border-2 border-dashed border-slate-300 space-y-2">
          <div className="flex items-center gap-2">
            <BrainCircuit className="w-4 h-4 text-emerald-600" />
            <h4 className="text-[9px] font-black uppercase tracking-widest text-slate-500">Decision Reasoning</h4>
          </div>
          <p className="text-[11px] font-bold leading-relaxed text-slate-600">
            {action.gemini_reasoning}
          </p>
          {!explanation && !isLoading && (
            <button 
              onClick={handleAskMore}
              className="text-[9px] font-black uppercase tracking-widest text-emerald-600 flex items-center gap-1 hover:underline pt-1"
            >
              Ask more <ArrowRightCircle className="w-3 h-3" />
            </button>
          )}
          {isLoading && <Loader2 className="w-3 h-3 animate-spin text-emerald-600" />}
        </div>

        {/* Deep Explainer Overlay */}
        {explanation && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            className="p-4 border-2 border-black bg-emerald-50 space-y-3"
          >
            <div className="flex justify-between items-center">
               <h4 className="text-[9px] font-black uppercase tracking-widest text-emerald-700">Deep-Dive Logic</h4>
               <button onClick={() => setExplanation(null)} className="text-[9px] font-bold uppercase underline">Close</button>
            </div>
            <div className="text-[11px] font-bold text-emerald-800 space-y-1.5 leading-relaxed whitespace-pre-line prose prose-emerald prose-xs max-w-none">
              {explanation}
            </div>
          </motion.div>
        )}
      </div>

      <div className="pt-6 mt-6 border-t-2 border-black flex items-center justify-between">
        <div>
          <p className="text-[9px] font-black uppercase text-slate-400 tracking-widest mb-0.5 flex items-center gap-1">
            <TrendingDown className="w-3 h-3" /> Potential Relief
          </p>
          <p className="text-2xl font-black neo-mono tracking-tighter tabular-nums text-emerald-600">
            -{action.impact_co2_kg_per_month} <span className="text-xs">KG</span>
          </p>
        </div>
        
        {onStatusChange && (
          <div className="flex flex-col items-end gap-2">
            <p className="text-[9px] font-black uppercase text-slate-400 tracking-widest">Deployment Status</p>
            <div className="flex border-2 border-black p-0.5 bg-white scale-90 origin-right">
               {(['not_started', 'in_progress', 'completed'] as ActionStatus[]).map((s) => (
                 <button
                   key={s}
                   onClick={() => onStatusChange(s)}
                   className={`px-2 py-1 text-[8px] font-black uppercase transition-all ${status === s ? 'bg-black text-white' : 'hover:bg-slate-100'}`}
                 >
                   {s.replace('_', ' ')}
                 </button>
               ))}
            </div>
          </div>
        )}

        {!onStatusChange && (
          <div className="text-right">
            <p className="text-[9px] font-black uppercase text-slate-400 tracking-widest mb-0.5">Source Impact</p>
            <p className="text-2xl font-black neo-mono tracking-tighter tabular-nums text-black">
              ~{action.source_contribution_percent}%
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
