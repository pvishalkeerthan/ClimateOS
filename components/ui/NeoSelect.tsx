import React from "react";
import { cn } from "@/lib/utils";
import { ChevronDown } from "lucide-react";

interface NeoSelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
  step_number?: string;
}

export const NeoSelect = React.forwardRef<HTMLSelectElement, NeoSelectProps>(
  ({ className, label, error, step_number, children, ...props }, ref) => {
    return (
      <div className="space-y-3 w-full">
        {label && (
          <label className="text-xs font-black uppercase tracking-widest text-slate-400">
            {step_number && `${step_number} / `}{label}
          </label>
        )}
        <div className="relative">
          <select
            ref={ref}
            className={cn(
              "neo-input pr-10 cursor-pointer",
              className
            )}
            {...props}
          >
            {children}
          </select>
          <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
            <ChevronDown className="w-5 h-5 text-black" />
          </div>
        </div>
        {error && (
          <p className="text-[10px] text-red-600 font-black uppercase tracking-tight">
            {error}
          </p>
        )}
      </div>
    );
  }
);

NeoSelect.displayName = "NeoSelect";
