"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Terminal, Cpu, Database, Zap } from "lucide-react";

const STEPS = [
  { message: "INITIALIZING SIMULATION ENGINE...", icon: Terminal },
  { message: "CALCULATING BASELINE EMISSIONS...", icon: Database },
  { message: "IDENTIFYING HIGH-IMPACT SOURCES...", icon: Cpu },
  { message: "OPTIMIZING DECISION REGISTRY...", icon: Zap },
  { message: "FINALIZING STRATEGIC PLAYBOOK...", icon: Terminal },
];

export default function StepLoading() {
  const [currentStep, setCurrentStep] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentStep((prev) => (prev < STEPS.length - 1 ? prev + 1 : prev));
    }, 1500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col items-center justify-center space-y-12 py-24">
      <div className="relative">
        <div className="w-24 h-24 border-4 border-black border-t-emerald-600 rounded-full animate-spin" />
        <div className="absolute inset-0 flex items-center justify-center">
            <Cpu className="w-8 h-8 text-black" />
        </div>
      </div>

      <div className="w-full max-w-md bg-black text-white p-6 border-2 border-black shadow-[8px_8px_0px_0px_rgba(16,185,129,0.5)] font-mono text-[10px] space-y-4">
        <div className="flex items-center gap-2 border-b border-white/10 pb-2 mb-4">
            <span className="w-2 h-2 bg-red-500 rounded-full" />
            <span className="w-2 h-2 bg-yellow-500 rounded-full" />
            <span className="w-2 h-2 bg-green-500 rounded-full" />
            <span className="ml-2 opacity-50 font-black">SYSTEM_ANALYSIS</span>
        </div>
        
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 10 }}
            className="flex items-center gap-3"
          >
            {STEPS.map((step, idx) => {
              const Icon = step.icon;
              const isActive = idx === currentStep;
              const isPast = idx < currentStep;

              return (
                <div 
                  key={idx} 
                  className={`flex items-center gap-2 transition-opacity duration-500 ${isActive ? "opacity-100" : isPast ? "opacity-30" : "opacity-10"}`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? "text-emerald-400 animate-pulse" : ""}`} />
                  {isActive && <span>{step.message}</span>}
                </div>
              );
            })}
          </motion.div>
        </AnimatePresence>

        <div className="pt-4 border-t border-white/10 flex justify-between items-center opacity-50">
            <span>MEM_USAGE: 42.1MB</span>
            <span>CPU_LOAD: {Math.floor(Math.random() * 20) + 40}%</span>
        </div>
      </div>
    </div>
  );
}
