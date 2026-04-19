"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useUser } from "@auth0/nextjs-auth0";
import { LayoutDashboard, Activity, Trophy, ShieldAlert, LogOut, LogIn, Fingerprint, History } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { ClimateIdentity, identityUtils } from "@/lib/identity";
import { cn } from "@/lib/utils";
import IdentityPanel from "./IdentityPanel";

export default function GlobalNav() {
  const pathname = usePathname();
  const { user } = useUser();
  const [identity, setIdentity] = useState<ClimateIdentity | null>(null);
  const [isPanelOpen, setIsPanelOpen] = useState(false);
  useEffect(() => {
    if (user?.sub) {
      const data = identityUtils.getIdentity(user.sub) || identityUtils.initIdentity(user.sub);
      setIdentity(data);
    } else {
      setIdentity(null);
    }
  }, [user?.sub]);

  const navLinks = [
    { name: "Simulation", href: "/analyze", icon: Activity },
    { name: "Playbook", href: "/results", icon: LayoutDashboard },
  ];

  const handleDeactivate = () => {
    if (user?.sub) {
       identityUtils.clearIdentity(user.sub);
    }
    window.location.href = "/auth/logout?returnTo=http://localhost:3000";;
  };

  return (
    <header className="sticky top-0 z-[100] bg-white border-b-4 border-black no-print">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        {/* BRAND */}
        <Link href="/" className="flex items-center gap-3 group">
           <div className="bg-black text-white p-2 border-2 border-black group-hover:bg-emerald-500 transition-colors">
              <span className="font-black text-xs">C_OS</span>
           </div>
           <span className="font-black uppercase tracking-tighter text-xl hidden sm:block">ClimateOS</span>
        </Link>

        {/* NAVIGATION NODES */}
        <nav className="flex items-center gap-1 md:gap-4">
           {navLinks.map((link) => {
             const isActive = pathname === link.href;
             return (
               <Link 
                 key={link.href}
                 href={link.href}
                 className={cn(
                   "flex items-center gap-2 px-4 py-2 text-[10px] font-black uppercase tracking-widest transition-all border-2",
                   isActive 
                    ? "bg-black text-white border-black" 
                    : "border-transparent hover:border-black hover:bg-slate-50"
                 )}
               >
                 <link.icon className="w-4 h-4" />
                 <span className="hidden md:inline">{link.name}</span>
               </Link>
             );
           })}
        </nav>

        {/* IDENTITY & SESSION */}
        <div className="flex items-center gap-4">
           {user ? (
             <div className="flex items-center gap-3 sm:gap-6">
                {/* Identity Stats & Trigger */}
                {identity && (
                  <div className="flex items-center gap-2 sm:gap-6 border-x-2 border-slate-100 px-4 sm:px-6 h-20">
                     <div className="hidden lg:block text-right">
                        <p className="text-[8px] font-black uppercase text-slate-400">Best_Score</p>
                        <p className="text-sm font-black neo-mono">{identity.bestScore}</p>
                     </div>
                     <button 
                       onClick={() => setIsPanelOpen(true)}
                       className="group flex flex-col items-center justify-center gap-1 px-3 py-1 border-2 border-transparent hover:border-black hover:bg-slate-50 transition-all font-black uppercase"
                     >
                        <Trophy className="w-4 h-4 text-emerald-500 group-hover:scale-110 transition-transform" />
                        <span className="text-[7px] tracking-widest leading-none">Open Engine Control</span>
                     </button>
                  </div>
                )}

                <div className="flex items-center gap-3">
                   <div className="hidden sm:block text-right">
                      <p className="text-[8px] font-black uppercase opacity-40 leading-none">Identity_Active</p>
                      <p className="text-[10px] font-black uppercase truncate max-w-[100px]">{user.name}</p>
                   </div>
                   <button 
                     onClick={handleDeactivate}
                     className="p-2 border-2 border-transparent hover:border-black hover:bg-rose-50 text-rose-600 transition-all group"
                     title="Deactivate Node"
                   >
                      <LogOut className="w-4 h-4 group-hover:scale-110 transition-transform" />
                   </button>
                </div>
             </div>
           ) : (
             <a 
               href="/auth/login"
               className="flex items-center gap-2 px-4 py-2 border-2 border-black bg-black text-white text-[10px] font-black uppercase tracking-widest hover:bg-emerald-500 hover:text-black transition-all"
             >
                <LogIn className="w-4 h-4" />
                <span className="hidden sm:inline">Initialize</span>
             </a>
           )}
        </div>
      </div>

      {identity && (
        <IdentityPanel 
          isOpen={isPanelOpen} 
          onClose={() => setIsPanelOpen(false)} 
          identity={identity} 
        />
      )}
    </header>
  );
}
