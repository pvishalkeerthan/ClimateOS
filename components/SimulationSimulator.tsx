"use client";

import { useState, useMemo } from "react";
import { UserInput, AnalyzeOutput } from "@/lib/schema";
import { calculateHeuristics } from "@/lib/heuristics";
import { motion } from "framer-motion";
import { Zap, Car, Utensils, Lightbulb } from "lucide-react";

interface SimulationSimulatorProps {
  initialInput: UserInput;
  initialResults: AnalyzeOutput;
}

export default function SimulationSimulator({ initialInput, initialResults }: SimulationSimulatorProps) {
  const [simulation, setSimulation] = useState({
    commute_km: initialInput.commute_km_per_day,
    diet: initialInput.diet,
    renewable: initialInput.renewable_percent ?? 0,
  });

  const simulatedHeuristics = useMemo(() => {
    return calculateHeuristics({
      ...initialInput,
      commute_km_per_day: simulation.commute_km,
      diet: simulation.diet,
      renewable_percent: simulation.renewable,
    });
  }, [simulation, initialInput]);

  const scoreInfo = useMemo(() => {
    const baseline = initialResults.baseline_emissions;
    const currentSim = simulatedHeuristics.total;
    const reduction = baseline - currentSim;
    const score = Math.max(0, Math.min(100, Math.round((1 - currentSim / 1000) * 100)));
    return { reduction, score };
  }, [simulatedHeuristics, initialResults]);

  return (
    <div className="border-2 border-black bg-white p-8 space-y-12 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-10 border-b-2 border-black pb-10">
        <div className="space-y-2">
          <p className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400">Simulation Engine</p>
          <h2 className="text-4xl font-black uppercase tracking-tighter">Live Playbook Simulation</h2>
        </div>
        
        <div className="flex items-center gap-12 w-full lg:w-auto">
            <div className="bg-emerald-600 border-2 border-black p-6 text-white shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] flex-1 lg:flex-none text-center">
                <p className="text-[9px] font-black uppercase mb-1 opacity-80">Simulated Score</p>
                <motion.div 
                  key={scoreInfo.score}
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="text-6xl font-black tabular-nums"
                >
                  {scoreInfo.score}
                </motion.div>
            </div>
            
            <div className="flex-1 lg:flex-none">
                <p className="text-[9px] font-black uppercase text-slate-400 mb-1">CO₂ Displacement Delta</p>
                <div className="flex items-baseline gap-2">
                  <motion.div 
                    key={scoreInfo.reduction}
                    initial={{ y: 5, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    className={`text-5xl font-black tabular-nums tracking-tighter ${scoreInfo.reduction >= 0 ? "text-emerald-600" : "text-rose-600"}`}
                  >
                    {scoreInfo.reduction >= 0 ? "−" : "+"}{Math.abs(Math.round(scoreInfo.reduction))}
                  </motion.div>
                  <span className="text-xs font-black uppercase text-slate-400">KG / Month</span>
                </div>
            </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
        {/* Commute Slider */}
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <label className="text-xs font-black uppercase tracking-widest flex items-center gap-2">
                <Car className="w-4 h-4" /> Commute Distance
            </label>
            <span className="text-xs font-black neo-mono">{simulation.commute_km} KM</span>
          </div>
          <input 
            type="range"
            min="0"
            max={Math.max(100, initialInput.commute_km_per_day * 2)}
            value={simulation.commute_km}
            onChange={(e) => setSimulation(s => ({ ...s, commute_km: Number(e.target.value) }))}
            className="w-full h-4 bg-slate-100 appearance-none cursor-pointer border-2 border-black outline-none accent-black [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-6 [&::-webkit-slider-thumb]:h-6 [&::-webkit-slider-thumb]:bg-black [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-black"
          />
        </div>

        {/* Diet Toggle */}
        <div className="space-y-6">
          <label className="text-xs font-black uppercase tracking-widest flex items-center gap-2">
            <Utensils className="w-4 h-4" /> Dietary Habit
          </label>
          <div className="grid grid-cols-3 border-2 border-black p-1 bg-white">
            {["veg", "mixed", "non-veg"].map((d) => (
              <button
                key={d}
                onClick={() => setSimulation(s => ({ ...s, diet: d as any }))}
                className={`py-2 text-[10px] font-black uppercase transition-all ${simulation.diet === d ? "bg-black text-white" : "hover:bg-slate-50"}`}
              >
                {d}
              </button>
            ))}
          </div>
        </div>

        {/* Renewables Slider */}
        <div className="space-y-6">
           <div className="flex items-center justify-between">
            <label className="text-xs font-black uppercase tracking-widest flex items-center gap-2">
                <Lightbulb className="w-4 h-4" /> Renewable Energy
            </label>
            <span className="text-xs font-black neo-mono">{simulation.renewable}%</span>
          </div>
          <input 
            type="range"
            min="0"
            max="100"
            value={simulation.renewable}
            onChange={(e) => setSimulation(s => ({ ...s, renewable: Number(e.target.value) }))}
            className="w-full h-4 bg-slate-100 appearance-none cursor-pointer border-2 border-black outline-none accent-black [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-6 [&::-webkit-slider-thumb]:h-6 [&::-webkit-slider-thumb]:bg-black [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-black"
          />
        </div>
      </div>

      <div className="bg-slate-50 p-6 border-2 border-dashed border-slate-200">
         <p className="text-[10px] font-bold text-slate-500 leading-relaxed max-w-2xl">
            <span className="text-black font-black uppercase tracking-widest mr-2">System Note:</span> 
            This is a local simulation tool for exploratory scenarios. These changes do not modify the baseline recommendations generated by the Gemini core logic.
         </p>
      </div>
    </div>
  );
}
