"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Users, Globe, TrendingDown, ArrowRight } from "lucide-react";

interface CollectiveImpactProps {
  individualReduction: number;
}

export default function CollectiveImpact({ individualReduction }: CollectiveImpactProps) {
  const [scale, setScale] = useState(10000);

  const collectiveTons = (individualReduction * scale) / 1000; // KG to Tons

  return (
    <div className="bg-emerald-600 border-2 border-black p-10 md:p-16 text-white shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] relative overflow-hidden group">
      {/* Decorative Grid */}
      <div className="absolute inset-0 opacity-10 pointer-events-none bg-[radial-gradient(circle,white_1px,transparent_1px)] [background-size:32px_32px]" />
      
      <div className="relative z-10 space-y-12">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
          <div className="space-y-6 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-black/20 border border-white/20 text-[10px] font-black uppercase tracking-[0.3em]">
              <Globe className="w-4 h-4 animate-pulse" /> Global System Simulation
            </div>
            <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter leading-tight italic underline decoration-emerald-300 decoration-8 underline-offset-8">
              Collective <br /> Displacement
            </h2>
            <p className="text-xl md:text-2xl font-bold opacity-90 max-w-2xl leading-snug">
              If just <span className="text-white underline decoration-white decoration-4 underline-offset-4">1% of your city</span> ({scale.toLocaleString()} participants) adopted your exact playbook:
            </p>
          </div>

          <div className="bg-black p-8 md:p-12 border-2 border-white/20 flex flex-col items-center justify-center min-w-[300px] shadow-[12px_12px_0px_0px_rgba(0,0,0,0.3)]">
            <motion.div 
              key={collectiveTons}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="text-7xl md:text-8xl font-black tracking-tighter tabular-nums"
            >
              {Math.round(collectiveTons).toLocaleString()}
            </motion.div>
            <p className="text-sm font-black uppercase tracking-[0.5em] text-emerald-400 mt-2">Tons CO₂ / Month</p>
          </div>
        </div>

        <div className="space-y-6 pt-12 border-t-2 border-white/10">
          <div className="flex items-center justify-between gap-6">
             <div className="flex items-center gap-4">
                <Users className="w-6 h-6" />
                <span className="text-xs font-black uppercase tracking-widest">Population Scale (Participants)</span>
             </div>
             <motion.span className="text-2xl font-black neo-mono tabular-nums">{scale.toLocaleString()}</motion.span>
          </div>
          <div className="relative group">
            <input 
              type="range"
              min="1000"
              max="1000000"
              step="1000"
              value={scale}
              onChange={(e) => setScale(Number(e.target.value))}
              className="w-full h-4 bg-black/40 appearance-none cursor-pointer border-2 border-black outline-none accent-white [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-8 [&::-webkit-slider-thumb]:h-8 [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-black"
            />
          </div>
          <div className="flex justify-between text-[10px] font-black uppercase tracking-widest text-emerald-200">
             <span>Community (1K)</span>
             <span>District (100K)</span>
             <span>City Node (1M)</span>
          </div>
        </div>
      </div>
    </div>
  );
}
