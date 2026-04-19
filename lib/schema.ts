import { z } from "zod";

export const UserInputSchema = z.object({
  location: z.string().min(2, "Location is required"),
  commute_km_per_day: z.number().min(0),
  transport: z.enum(["car", "ev", "bike", "public"]),
  diet: z.enum(["veg", "mixed", "non-veg"]),
  electricity_kwh_per_month: z.number().min(0),
  renewable_percent: z.number().min(0).max(100),
  budget: z.enum(["low", "medium", "high"]),
  time: z.enum(["low", "medium", "high"]),
});

export type UserInput = z.infer<typeof UserInputSchema>;

export const ClimateActionSchema = z.object({
  title: z.string(),
  impact_co2_kg_per_month: z.number(),
  effort: z.enum(["low", "medium", "high"]),
  cost: z.string(),
  reasoning: z.string(),
  confidence: z.number().min(0).max(1),
  source: z.enum(["commute", "diet", "electricity"]),
  source_contribution_percent: z.number(),
  gemini_reasoning: z.string(),
  tradeoffs: z.array(z.string()).optional(),
  equivalents: z.object({
    driving_km: z.number(),
    electricity_days: z.number(),
  }).optional(),
});

export type ClimateAction = z.infer<typeof ClimateActionSchema>;

export const HeuristicsResultSchema = z.object({
  commute: z.number(),
  diet: z.number(),
  electricity: z.number(),
  total: z.number(),
});

export type HeuristicsResult = z.infer<typeof HeuristicsResultSchema>;

export const AnalyzeOutputSchema = z.object({
  summary: z.string(),
  actions: z.array(ClimateActionSchema),
  rejected_alternatives: z.array(z.object({
    action: z.string(),
    reason: z.string()
  })).optional(),
  total_monthly_reduction: z.number(),
  baseline_emissions: z.number(),
  after_emissions: z.number(),
  reduction_percent: z.number(),
  city_scale_impact: z.string(),
  breakdown: HeuristicsResultSchema,
  current_score: z.number(),
  projected_score: z.number(),
  hero_action: ClimateActionSchema.optional(),
  cars_removed_monthly: z.number(),
  source: z.enum(["gemini", "fallback"]).optional(),
});

export type AnalyzeOutput = z.infer<typeof AnalyzeOutputSchema>;
