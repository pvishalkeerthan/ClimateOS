"use client";

import { useRef, useState } from "react";
import { toPng } from "html-to-image";
import { Share2, Download, Check, Sparkles, Printer, ShieldCheck, Award, Landmark } from "lucide-react";
import { AnalyzeOutput } from "@/lib/schema";

interface ImpactCardProps {
  results: AnalyzeOutput;
}

export default function ImpactCard({ results }: ImpactCardProps) {
  const certificateRef = useRef<HTMLDivElement>(null);
  const [isExporting, setIsExporting] = useState(false);
  const [isCopied, setIsCopied] = useState(false);

  const handleExportCertificate = async () => {
    if (!certificateRef.current) return;
    setIsExporting(true);
    try {
      const dataUrl = await toPng(certificateRef.current, {
        cacheBust: true,
        backgroundColor: "#ffffff",
        pixelRatio: 2,
      });
      const link = document.createElement("a");
      link.download = `climateos-impact-certificate.png`;
      link.href = dataUrl;
      link.click();
    } catch (err) {
      console.error("Certificate export failed", err);
    } finally {
      setIsExporting(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const handleShare = async () => {
    const text = `I just upgraded my Climate Score to ${results.projected_score} on ClimateOS! My plan reduces ${results.total_monthly_reduction}kg CO2/month. Generate yours at: ${window.location.origin}`;
    try {
      if (navigator.share) {
        await navigator.share({
          title: "ClimateOS Impact Card",
          text,
          url: window.location.origin,
        });
      } else {
        await navigator.clipboard.writeText(text);
        setIsCopied(true);
        setTimeout(() => setIsCopied(false), 2000);
      }
    } catch (err) {
      console.error("Share failed", err);
    }
  };

  return (
    <div className="space-y-8">
      {/* Off-screen Certificate for export - Stable container */}
      <div 
        className="fixed top-0 pointer-events-none" 
        style={{ left: '-9999px', overflow: 'hidden', width: '1200px', height: '800px', zIndex: -1000 }}
      >
        <div 
          ref={certificateRef}
          className="bg-black p-12 text-white border-[16px] border-emerald-500 relative flex flex-col justify-between"
          style={{ width: '1200px', height: '800px' }}
        >
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-10 bg-[repeating-linear-gradient(45deg,transparent,transparent_20px,#10b981_20px,#10b981_21px)] pointer-events-none" />
          
          <div className="relative z-10 space-y-12">
            <div className="flex justify-between items-start">
               <div className="space-y-2">
                  <div className="bg-emerald-500 text-black px-4 py-1 inline-block font-black text-[10px] uppercase tracking-[0.4em]">Official Impact Registry</div>
                  <h2 className="text-6xl font-black uppercase tracking-tighter leading-none">Decision <br /> Certificate</h2>
               </div>
               <div className="border-4 border-emerald-500 p-4">
                  <Landmark className="w-12 h-12 text-emerald-500" />
               </div>
            </div>

            <div className="space-y-4">
               <p className="text-slate-400 font-extrabold uppercase text-xs tracking-widest">Strategic Verification</p>
               <h3 className="text-4xl font-black uppercase tracking-tight leading-tight">
                  This validates the carbon displacement <br /> potential of {results.hero_action?.title}.
               </h3>
               <p className="text-xl text-emerald-400 font-black italic">Net Monthly Relief: {results.total_monthly_reduction} KG CO2</p>
            </div>
          </div>

          <div className="relative z-10 border-t-2 border-emerald-800/30 pt-10 flex justify-between items-end">
             <div className="space-y-3">
                <div className="flex items-center gap-4">
                   <div className="space-y-1">
                      <p className="text-[10px] font-black uppercase text-slate-500">System Projection</p>
                      <p className="text-4xl font-black neo-mono text-emerald-500">+{results.projected_score - results.current_score}pt</p>
                   </div>
                   <div className="h-12 w-px bg-emerald-800/30" />
                   <div className="space-y-1">
                      <p className="text-[10px] font-black uppercase text-slate-500">Global Score</p>
                      <p className="text-4xl font-black neo-mono">{results.projected_score}</p>
                   </div>
                </div>
                <p className="text-[9px] font-black uppercase tracking-[0.6em] text-slate-600">Issued by ClimateOS Decision Node // {new Date().toLocaleDateString()}</p>
             </div>
             <div className="bg-white text-black p-6 border-4 border-black font-black text-center rotate-3 shadow-[8px_8px_0px_0px_rgba(16,185,129,1)]">
                <p className="text-[8px] uppercase tracking-widest mb-1">Impact Confirmed</p>
                <p className="text-xl tracking-tighter leading-none">VALIDATED_STRATEGY</p>
             </div>
          </div>
        </div>
      </div>

      {/* Visible Action UI */}
      <div className="max-w-4xl mx-auto space-y-6 no-print">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <button
            onClick={handleExportCertificate}
            disabled={isExporting}
            className="neo-btn h-24 bg-emerald-600 text-white border-2 border-black flex items-center justify-center gap-4 text-2xl font-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] hover:bg-black transition-all"
          >
            {isExporting ? <Sparkles className="animate-spin w-8 h-8" /> : <Award className="w-8 h-8" />}
            OFFICIAL CERTIFICATE
          </button>
          
          <button
            onClick={handlePrint}
            className="neo-btn-outline h-24 bg-white border-2 border-black flex items-center justify-center gap-4 text-2xl font-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] active:translate-x-1 active:translate-y-1 transition-all"
          >
            <Printer className="w-8 h-8" />
            FULL REPORT (PDF)
          </button>
        </div>

        <button
          onClick={handleShare}
          className="w-full h-16 border-2 border-dashed border-slate-300 hover:border-black hover:bg-slate-50 transition-all flex items-center justify-center gap-3 text-xs font-black uppercase tracking-widest opacity-60 hover:opacity-100"
        >
          {isCopied ? <Check className="text-emerald-600 w-4 h-4" /> : <Share2 className="w-4 h-4" />}
          {isCopied ? "COPIED TO CLIPBOARD" : "COPY SHARE LINK"}
        </button>
      </div>
    </div>
  );
}
