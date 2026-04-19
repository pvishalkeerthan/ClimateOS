import React from "react";
import { cn } from "@/lib/utils";

interface NeoInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  step_number?: string;
}

export const NeoInput = React.forwardRef<HTMLInputElement, NeoInputProps>(
  ({ className, label, error, step_number, ...props }, ref) => {
    return (
      <div className="space-y-3 w-full">
        {label && (
          <label className="text-xs font-black uppercase tracking-widest text-slate-400">
            {step_number && `${step_number} / `}{label}
          </label>
        )}
        <input
          ref={ref}
          className={cn("neo-input", className)}
          {...props}
        />
        {error && (
          <p className="text-[10px] text-red-600 font-black uppercase tracking-tight">
            {error}
          </p>
        )}
      </div>
    );
  }
);

NeoInput.displayName = "NeoInput";
