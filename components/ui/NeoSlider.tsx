import React from "react";
import { cn } from "@/lib/utils";

interface NeoSliderProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  step_number?: string;
  currentValue?: number;
}

export const NeoSlider = React.forwardRef<HTMLInputElement, NeoSliderProps>(
  ({ className, label, step_number, currentValue, ...props }, ref) => {
    return (
      <div className="space-y-3 w-full">
        <div className="flex justify-between items-center mb-1">
          {label && (
            <label className="text-xs font-black uppercase tracking-widest text-slate-400 inline-flex items-center gap-2">
              {step_number && `${step_number} / `}{label} 
              {currentValue !== undefined && (
                <span className="bg-black text-white px-2 py-0.5 text-[9px] font-black">{currentValue}%</span>
              )}
            </label>
          )}
        </div>
        <div className="relative h-12 flex items-center bg-slate-50 border-2 border-black px-4">
          <input
            type="range"
            ref={ref}
            className={cn(
              "w-full h-2 bg-slate-200 appearance-none cursor-pointer accent-black transition-all outline-none [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-6 [&::-webkit-slider-thumb]:h-6 [&::-webkit-slider-thumb]:bg-black [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-emerald-500",
              className
            )}
            {...props}
          />
        </div>
      </div>
    );
  }
);

NeoSlider.displayName = "NeoSlider";
