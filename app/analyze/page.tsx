"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import InputForm from "@/components/InputForm";
import StepLoading from "@/components/StepLoading";
import { UserInput } from "@/lib/schema";
import { ArrowLeft, Activity } from "lucide-react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

export default function AnalyzePage() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  const handleAnalyze = async (data: UserInput) => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        throw new Error("Failed to analyze data. Check your API configuration.");
      }

      const result = await response.json();
      localStorage.setItem("climate_results", JSON.stringify(result));
      localStorage.setItem("climate_input", JSON.stringify(data));
      
      // Artificial delay to allow StepLoading to breathe and feel like a "simulation"
      await new Promise(resolve => setTimeout(resolve, 3000));
      
      router.push("/results");
    } catch (err: any) {
      setError(err.message);
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 px-6 py-12 md:px-12 relative overflow-hidden">
      <AnimatePresence mode="wait">
        {isLoading ? (
          <motion.div 
            key="loading"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex items-center justify-center min-h-screen"
          >
            <StepLoading />
          </motion.div>
        ) : (
          <motion.div 
            key="form"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-4xl mx-auto space-y-12 relative z-10"
          >
            <Link 
              href="/" 
              className="inline-flex items-center gap-2 text-slate-400 hover:text-slate-900 transition-colors group font-bold text-sm uppercase tracking-widest"
            >
              <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
              Home
            </Link>

            <div className="space-y-4">
              <div className="flex items-center gap-2 text-emerald-600 font-bold uppercase tracking-[0.2em] text-[10px]">
                <Activity className="w-4 h-4" />
                Climate Simulation Engine
              </div>
              <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight">
                Simulate Your Lifestyle
              </h1>
              <p className="text-slate-500 text-lg max-w-2xl font-medium">
                Provide your baseline habits and constraints. Our decision engine will 
                generate a high-fidelity strategic impact playbook.
              </p>
            </div>

            {error && (
              <div className="bg-rose-50 border border-rose-100 text-rose-600 p-5 rounded-xl text-sm font-bold flex items-center gap-3">
                <span className="w-2 h-2 bg-rose-600 rounded-full animate-pulse" />
                {error}
              </div>
            )}

            <InputForm onSubmit={handleAnalyze} isLoading={isLoading} />
            
            <div className="text-center py-12">
              <p className="text-slate-300 text-xs font-bold uppercase tracking-widest">
                Real-time Inference • Global Policy Alignment
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
