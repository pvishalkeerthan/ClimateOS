import { UserInput, AnalyzeOutput, HeuristicsResult, ClimateAction } from "./schema";
import { EMISSION_FACTORS } from "./heuristics";

/**
 * Generates a deterministic strategic playbook based on heuristics when Gemini is unavailable.
 */
export function generateFallbackPlaybook(input: UserInput, heuristics: HeuristicsResult): AnalyzeOutput {
  const actions: ClimateAction[] = [];

  // 1. Commute Action
  if (heuristics.commute > 10) {
    const reduction = Math.round(heuristics.commute * 0.4);
    actions.push({
      title: "Optimize Commute Efficiency",
      impact_co2_kg_per_month: reduction,
      effort: "medium",
      cost: "Low-Med",
      reasoning: "Your transport emissions are significant. Carpooling or shift-working to avoid peak traffic reduces idling time.",
      gemini_reasoning: "Deterministic fallback: Priority transport optimization.",
      confidence: 0.95,
      source: "commute",
      source_contribution_percent: Math.round((reduction / heuristics.total) * 100),
      tradeoffs: ["Loss of personal flexibility", "Coordination overhead"],
      equivalents: {
        driving_km: Math.round(reduction / EMISSION_FACTORS.transport.car),
        electricity_days: Math.round(reduction / 10)
      }
    });
  }

  // 2. Diet Action
  if (heuristics.diet > 20) {
    const reduction = Math.round(heuristics.diet * 0.3);
    actions.push({
      title: "Low-Carbon Dietary Pivot",
      impact_co2_kg_per_month: reduction,
      effort: "low",
      cost: "Zero-Cost",
      reasoning: "Switching to plant-based meals 3x per week yields massive compound gains for your profile.",
      gemini_reasoning: "Deterministic fallback: High-yield dietary adjustment.",
      confidence: 0.9,
      source: "diet",
      source_contribution_percent: Math.round((reduction / heuristics.total) * 100),
      tradeoffs: ["Menu planning complexity", "Social eating adjustments"],
      equivalents: {
        driving_km: Math.round(reduction / EMISSION_FACTORS.transport.car),
        electricity_days: Math.round(reduction / 10)
      }
    });
  }

  // 3. Electricity Action
  if (heuristics.electricity > 10) {
    const reduction = Math.round(heuristics.electricity * 0.5);
    actions.push({
      title: "Renewable Energy Transition",
      impact_co2_kg_per_month: reduction,
      effort: "medium",
      cost: "Variable",
      reasoning: "Transitioning to a green energy tariff or installing smart monitoring will displace high-carbon grid reliance.",
      gemini_reasoning: "Deterministic fallback: Grid source displacement.",
      confidence: 0.98,
      source: "electricity",
      source_contribution_percent: Math.round((reduction / heuristics.total) * 100),
      tradeoffs: ["Potential tariff premium", "Hardware setup time"],
      equivalents: {
        driving_km: Math.round(reduction / EMISSION_FACTORS.transport.car),
        electricity_days: Math.round(reduction / 10)
      }
    });
  }

  // 4. Baseline / Generic Actions (Always added to ensure registry is never empty)
  actions.push({
    title: "Systemic Energy Audit",
    impact_co2_kg_per_month: 5,
    effort: "low",
    cost: "Zero-Cost",
    reasoning: "Regularly audit appliance draw. Phantom loads account for ~10% of residential energy waste.",
    gemini_reasoning: "Deterministic fallback: Baseline energy awareness.",
    confidence: 0.99,
    source: "electricity",
    source_contribution_percent: 1,
    tradeoffs: ["Minor time commitment"],
    equivalents: {
      driving_km: 20,
      electricity_days: 1
    }
  });

  actions.push({
    title: "Community Climate Advocacy",
    impact_co2_kg_per_month: 2,
    effort: "medium",
    cost: "Behavioral",
    reasoning: "Engaging in local policy discourse scales your individual impact by influencing grid-level decisions.",
    gemini_reasoning: "Deterministic fallback: Social/Policy displacement.",
    confidence: 1.0,
    source: "diet",
    source_contribution_percent: 1,
    tradeoffs: ["Social engagement required"],
    equivalents: {
      driving_km: 10,
      electricity_days: 1
    }
  });

  const sortedActions = actions.sort((a, b) => b.impact_co2_kg_per_month - a.impact_co2_kg_per_month);
  const total_monthly_reduction = sortedActions.reduce((sum, a) => sum + a.impact_co2_kg_per_month, 0);
  const after_emissions = Math.max(0, heuristics.total - total_monthly_reduction);

  const current_score = Math.max(0, Math.min(100, Math.round((1 - heuristics.total / 1000) * 100)));
  const projected_score = Math.max(0, Math.min(100, Math.round((1 - after_emissions / 1000) * 100)));

  return {
    summary: "Strategic displacement plan generated via deterministic ClimateOS heuristics engine (Fallback Mode).",
    actions: sortedActions,
    rejected_alternatives: [
      { action: "Full lifestyle cessation", reason: "Impractical and non-sustainable for long-term climate stability." }
    ],
    total_monthly_reduction,
    baseline_emissions: heuristics.total,
    after_emissions,
    reduction_percent: Number(((total_monthly_reduction / heuristics.total) * 100).toFixed(1)),
    city_scale_impact: `If just 10,000 people adopted this, it would remove ${Math.round(total_monthly_reduction * 10000 / 120)} cars per month.`,
    breakdown: heuristics,
    current_score,
    projected_score,
    hero_action: sortedActions[0],
    cars_removed_monthly: Math.round(total_monthly_reduction / 120),
    source: "fallback"
  };
}
