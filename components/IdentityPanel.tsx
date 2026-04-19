import { useState } from "react";
import { ClimateIdentity } from "@/lib/identity";
import { X, History, ClipboardCheck, Sparkles, ChevronRight, Activity } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface IdentityPanelProps {
  isOpen: boolean;
  onClose: () => void;
  identity: ClimateIdentity;
}

export default function IdentityPanel({ isOpen, onClose, identity }: IdentityPanelProps) {
  const [expandedLogIdx, setExpandedLogIdx] = useState<number | null>(null);
  const completedCount = identity.trackedActions.filter(a => a.status === 'completed').length;
  const inProgressCount = identity.trackedActions.filter(a => a.status === 'in_progress').length;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Overlay */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 z-50 backdrop-blur-sm no-print"
          />

          {/* Panel */}
          <motion.div 
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed inset-y-0 right-0 w-full md:w-[450px] bg-white border-l-4 border-black z-[60] shadow-2xl overflow-y-auto no-print"
          >
            <div className="p-8 space-y-12">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                   <div className="bg-black text-white p-2">
                      <Sparkles className="w-5 h-5" />
                   </div>
                   <h3 className="text-2xl font-black uppercase tracking-tighter">System Control</h3>
                </div>
                <button onClick={onClose} className="p-2 hover:bg-slate-100 border-2 border-transparent hover:border-black transition-all">
                   <X className="w-6 h-6" />
                </button>
              </div>

              {/* Identity Stats */}
              <div className="grid grid-cols-2 gap-4">
                 <div className="border-2 border-black p-4 space-y-1 bg-slate-50">
                    <p className="text-[10px] font-black uppercase text-slate-400">Total Improvement</p>
                    <p className="text-3xl font-black neo-mono text-emerald-600">+{identity.bestScore}</p>
                 </div>
                 <div className="border-2 border-black p-4 space-y-1 bg-slate-50">
                    <p className="text-[10px] font-black uppercase text-slate-400">Tactics Deployed</p>
                    <p className="text-3xl font-black neo-mono text-blue-600">{identity.trackedActions.length}</p>
                 </div>
              </div>

              {/* Progress Tracker */}
              <div className="space-y-6 text-black">
                 <div className="flex items-center gap-2">
                    <ClipboardCheck className="w-5 h-5" />
                    <h4 className="text-lg font-black uppercase tracking-tight">Active Deployment</h4>
                 </div>
                 <div className="space-y-3">
                    <div className="flex items-center justify-between text-[10px] font-black uppercase border-b border-slate-100 pb-2">
                       <span>Completed ({completedCount})</span>
                       <div className="h-1 bg-emerald-500" style={{ width: `${(completedCount / (identity.trackedActions.length || 1)) * 100}%` }} />
                    </div>
                    <div className="flex items-center justify-between text-[10px] font-black uppercase border-b border-slate-100 pb-2">
                       <span>In Transition ({inProgressCount})</span>
                       <div className="h-1 bg-blue-500" style={{ width: `${(inProgressCount / (identity.trackedActions.length || 1)) * 100}%` }} />
                    </div>
                 </div>
              </div>

              {/* Score History */}
              <div className="space-y-6">
                <div className="flex items-center gap-2">
                  <History className="w-5 h-5" />
                  <h4 className="text-lg font-black uppercase tracking-tight">System Logs</h4>
                </div>
                <div className="space-y-4">
                  {identity.history.map((log, i) => {
                    const isExpanded = expandedLogIdx === i;
                    return (
                      <motion.div 
                        key={i} 
                        initial={false}
                        onClick={() => setExpandedLogIdx(isExpanded ? null : i)}
                        className={`group border-2 border-black p-4 transition-all cursor-pointer ${isExpanded ? 'bg-black text-white' : 'hover:bg-slate-50'}`}
                      >
                         <div className="flex items-center justify-between">
                            <div className="space-y-0.5">
                               <p className="text-[9px] font-black uppercase opacity-40">
                                 {new Date(log.timestamp).toLocaleDateString()} @ {new Date(log.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                               </p>
                               <p className="text-xl font-black neo-mono">LOG_ENTRY_SCORE_{log.score}</p>
                            </div>
                            <ChevronRight className={`w-5 h-5 transition-transform ${isExpanded ? 'rotate-90' : ''}`} />
                         </div>
                         
                         <AnimatePresence>
                            {isExpanded && (
                              <motion.div 
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: "auto", opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                className="overflow-hidden"
                              >
                                 <div className="mt-4 pt-4 border-t border-dashed border-white/20 space-y-3">
                                    <div className="flex items-center justify-between text-[8px] font-black uppercase">
                                       <span className="opacity-60">Status: Archived_Playbook</span>
                                       <span className="text-emerald-400 flex items-center gap-1">
                                          <Sparkles className="w-2 h-2" /> Verified_Node
                                       </span>
                                    </div>
                                    <p className="text-[10px] leading-relaxed opacity-80">
                                       Historical snapshot of climate strategy recorded on this node. Direct restoration of detailed playbook for this specific timestamp is currently archived in the identity system.
                                    </p>
                                    <div className="flex items-center gap-2 pt-1">
                                       <Activity className="w-3 h-3 text-emerald-400" />
                                       <span className="text-[8px] font-black uppercase tracking-widest">Integrity: 100%</span>
                                    </div>
                                 </div>
                              </motion.div>
                            )}
                         </AnimatePresence>
                      </motion.div>
                    );
                  })}
                  {identity.history.length === 0 && (
                     <div className="p-8 text-center border-2 border-dashed border-slate-200">
                        <p className="text-xs font-bold text-slate-400 italic">No history logged in current node identity.</p>
                     </div>
                  )}
                </div>
              </div>

              <div className="pt-12 border-t-2 border-black text-[10px] font-black uppercase text-slate-400 tracking-widest text-center">
                 ClimateOS Identity Profile // {identity.sub.slice(0, 12)}...
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
