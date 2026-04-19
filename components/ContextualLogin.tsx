"use client";

import { motion } from "framer-motion";
import { ShieldCheck, ArrowRight, Sparkles } from "lucide-react";

export default function ContextualLogin() {
  return (
    <motion.div 
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="bg-black text-white p-8 md:p-12 border-4 border-emerald-500 shadow-[12px_12px_0px_0px_rgba(16,185,129,0.3)] flex flex-col md:flex-row items-center justify-between gap-8 group"
    >
      <div className="space-y-4 text-center md:text-left">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-500 text-black text-[10px] font-black uppercase tracking-[0.2em]">
          <Sparkles className="w-3 h-3" /> System Expansion Available
        </div>
        <h3 className="text-3xl md:text-4xl font-black uppercase tracking-tighter leading-none">
          Activate Your <br className="hidden md:block" /> <span className="text-emerald-500">Climate Identity</span>
        </h3>
        <p className="text-slate-400 font-bold max-w-md leading-snug">
          Save this result to your persistent record, track actions over time, and visualize your global system improvement.
        </p>
      </div>

      <div className="flex flex-col items-center gap-4">
        <a 
          href="/auth/login"
          className="neo-btn bg-emerald-500 text-black border-2 border-white px-10 py-5 text-xl font-black flex items-center gap-3 transition-all hover:bg-white hover:text-black hover:-translate-y-1"
        >
          SECURE IDENTITY <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform" />
        </a>
        <p className="text-[10px] font-black uppercase tracking-widest text-slate-500 flex items-center gap-2">
           <ShieldCheck className="w-4 h-4 text-emerald-500" /> Powered by Auth0 OIDC Layer
        </p>
      </div>
    </motion.div>
  );
}
