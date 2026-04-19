"use client";

import { useUser } from "@auth0/nextjs-auth0";
import { UserCheck, ShieldCheck, TrendingDown } from "lucide-react";

interface ClimateProfileProps {
  currentEmissions: number;
  bestAchievable: number;
  scoreImprovement: number;
}

export default function ClimateProfile({ currentEmissions, bestAchievable, scoreImprovement }: ClimateProfileProps) {
  const { user } = useUser();

  if (!user) return null;

  return (
    <div className="border-2 border-black bg-slate-900 text-white p-6 shadow-[4px_4px_0px_0px_rgba(16,185,129,1)] no-print">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
        <div className="flex items-center gap-4">
          <img src={user.picture || ''} className="w-12 h-12 border-2 border-emerald-500" alt="Avatar" />
          <div>
            <h3 className="text-xl font-black uppercase tracking-tighter leading-none">{user.name}</h3>
            <p className="text-[10px] font-black text-emerald-500 uppercase tracking-widest mt-1">Verified Climate Identity</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 w-full md:w-auto">
          <div className="space-y-1">
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Current Emissions</p>
            <p className="text-2xl font-black neo-mono">{currentEmissions.toLocaleString()} <span className="text-xs">KG/MO</span></p>
          </div>
          <div className="space-y-1">
            <p className="text-[10px] font-black text-emerald-500 uppercase tracking-widest">Best Achievable</p>
            <p className="text-2xl font-black neo-mono text-emerald-500">{bestAchievable.toLocaleString()} <span className="text-xs">KG/MO</span></p>
          </div>
          <div className="space-y-1">
            <p className="text-[10px] font-black text-emerald-500 uppercase tracking-widest">Score Delta</p>
            <p className="text-2xl font-black neo-mono flex items-center gap-2">
              <TrendingDown className="w-5 h-5" />
              +{scoreImprovement}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
