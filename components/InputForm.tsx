"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { UserInput, UserInputSchema } from "@/lib/schema";
import { Loader2, ArrowRight } from "lucide-react";

import { NeoInput } from "./ui/NeoInput";
import { NeoSelect } from "./ui/NeoSelect";
import { NeoSlider } from "./ui/NeoSlider";

interface InputFormProps {
  onSubmit: (data: UserInput) => void;
  isLoading: boolean;
}

export default function InputForm({ onSubmit, isLoading }: InputFormProps) {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<UserInput>({
    resolver: zodResolver(UserInputSchema),
    defaultValues: {
      location: "",
      commute_km_per_day: 0,
      transport: "car",
      diet: "mixed",
      electricity_kwh_per_month: 0,
      renewable_percent: 0,
      budget: "medium",
      time: "medium",
    },
  });

  const renewablePercent = watch("renewable_percent");

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-12 border-4 border-black p-8 md:p-14 bg-white max-w-4xl mx-auto shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] relative overflow-hidden"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
        <NeoInput 
          label="Location"
          step_number="01"
          placeholder="E.G. NEW YORK, NY"
          error={errors.location?.message}
          {...register("location")}
        />

        <NeoInput 
          type="number"
          label="Daily Commute (KM)"
          step_number="02"
          error={errors.commute_km_per_day?.message}
          {...register("commute_km_per_day", { valueAsNumber: true })}
        />

        <NeoSelect 
          label="Primary Transport"
          step_number="03"
          error={errors.transport?.message}
          {...register("transport")}
        >
          <option value="car">PERSONAL CAR (GAS)</option>
          <option value="ev">ELECTRIC VEHICLE</option>
          <option value="public">PUBLIC TRANSPORT</option>
          <option value="bike">CYCLING / WALKING</option>
        </NeoSelect>

        <NeoSelect 
          label="Dietary Habits"
          step_number="04"
          error={errors.diet?.message}
          {...register("diet")}
        >
          <option value="veg">VEGETARIAN / VEGAN</option>
          <option value="mixed">MIXED DIET</option>
          <option value="non-veg">MEAT INTENSIVE</option>
        </NeoSelect>

        <NeoInput 
          type="number"
          label="Electricity (KWH/Month)"
          step_number="05"
          error={errors.electricity_kwh_per_month?.message}
          {...register("electricity_kwh_per_month", { valueAsNumber: true })}
        />

        <NeoSlider 
          label="Renewable Energy"
          step_number="06"
          currentValue={renewablePercent}
          {...register("renewable_percent", { valueAsNumber: true })}
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 col-span-1 md:col-span-2">
          <NeoSelect 
            label="Budget Limit"
            step_number="07"
            error={errors.budget?.message}
            {...register("budget")}
          >
            <option value="low">LOW (FRUGAL)</option>
            <option value="medium">MEDIUM (MODERATE)</option>
            <option value="high">HIGH (FLEXIBLE)</option>
          </NeoSelect>

          <NeoSelect 
            label="Time Commitment"
            step_number="08"
            error={errors.time?.message}
            {...register("time")}
          >
            <option value="low">LOW (QUICK WINS)</option>
            <option value="medium">MEDIUM</option>
            <option value="high">HIGH (DEEP CHANGES)</option>
          </NeoSelect>
        </div>
      </div>

      <button
        type="submit"
        disabled={isLoading}
        className="neo-btn w-full bg-black border-2 border-black text-white py-6 text-2xl hover:bg-emerald-500 hover:text-black transition-all shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none mt-4"
      >
        {isLoading ? (
          <Loader2 className="animate-spin mx-auto w-8 h-8" />
        ) : (
          <div className="flex items-center justify-center gap-4">
            GENERATE IMPACT DECK
            <ArrowRight className="w-8 h-8" />
          </div>
        )}
      </button>
    </form>
  );
}
