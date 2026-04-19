import { GoogleGenerativeAI } from "@google/generative-ai";
import { UserInput, AnalyzeOutput, AnalyzeOutputSchema, HeuristicsResult } from "./schema";
import { EMISSION_FACTORS } from "./heuristics";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");

const SYSTEM_PROMPT = `
You are the ClimateOS Decision Engine. Your goal is to select the single most effective climate action for a user and provide 4 auxiliary high-impact actions.

Rules:
1. Compare multiple possible strategies internally.
2. Select the BEST action as 'hero_action'.
3. Identify 2 'rejected_alternatives' and explain WHY they were not selected (e.g., too expensive for this budget, lower impact).
4. For every action, provide 'tradeoffs' (what the user gives up).
5. For every action, provide 'impact_co2_kg_per_month'.
6. Keep summary minimal and deterministic.

Output strictly in JSON format:
{
  "summary": "...",
  "selected_action": "...",
  "rejected_alternatives": [
    { "action": "...", "reason": "..." }
  ],
  "actions": [
    {
      "title": "...",
      "impact_co2_kg_per_month": number,
      "effort": "low|medium|high",
      "cost": "$0 / Lifestyle Change|Minor Cost|Investment Required",
      "reasoning": "...",
      "gemini_reasoning": "...",
      "confidence": number,
      "source": "commute|diet|electricity",
      "source_contribution_percent": number,
      "tradeoffs": ["..."]
    }
  ]
}
`;

export async function analyzeClimate(input: UserInput, heuristics: HeuristicsResult): Promise<AnalyzeOutput> {
  const model = genAI.getGenerativeModel({ 
    model: "gemini-2.0-flash",
    systemInstruction: SYSTEM_PROMPT 
  });

  const prompt = `
Context:
Profile: ${input.location}, ${input.transport}, ${input.diet}, Budget: ${input.budget}, Time: ${input.time}
Current Emissions (KG/Month): Commute: ${heuristics.commute}, Diet: ${heuristics.diet}, Electricity: ${heuristics.electricity}, Total: ${heuristics.total}

Constraint: Target top emission source. Explain tradeoffs. Compare alternatives.
`;

  async function callGeminiWithRetry(retries = 2, delay = 1000): Promise<string> {
    try {
      const result = await model.generateContent(prompt);
      const response = await result.response;
      return response.text();
    } catch (err: any) {
      if ((err?.status === 429 || err?.message?.includes("429")) && retries > 0) {
        console.warn(`Gemini 429 detected. Retrying in ${delay}ms...`);
        await new Promise(res => setTimeout(res, delay));
        return callGeminiWithRetry(retries - 1, delay * 2);
      }
      throw err;
    }
  }

  try {
    const text = await callGeminiWithRetry();
    
    const jsonStr = text.replace(/```json|```/g, "").trim();
    let data;
    try {
      data = JSON.parse(jsonStr);
    } catch (e) {
      console.error("JSON Parse Error:", e);
      throw new Error("Invalid response format from Gemini");
    }

    // Helper for equivalents
    const calculateEquivalents = (kg: number) => ({
      driving_km: Math.round(kg / EMISSION_FACTORS.transport.car),
      electricity_days: Math.round(kg / (EMISSION_FACTORS.electricity * 10)) // assuming 10kwh/day avg
    });

    // Post-processing
    const rawActions = (data.actions || []);
    const actions = rawActions
      .map((a: any) => ({
        ...a,
        source: ["commute", "diet", "electricity"].includes(a.source) ? a.source : "diet",
        source_contribution_percent: Math.min(100, Math.max(0, a.source_contribution_percent || 0)),
        confidence: Math.max(0.7, Math.min(1, a.confidence || 0.9)),
        gemini_reasoning: a.gemini_reasoning || a.reasoning || "System optimization.",
        equivalents: calculateEquivalents(a.impact_co2_kg_per_month)
      }))
      .sort((a: any, b: any) => b.impact_co2_kg_per_month - a.impact_co2_kg_per_month)
      .slice(0, 5);

    const total_monthly_reduction = Math.min(heuristics.total, actions.reduce((sum: number, a: any) => sum + a.impact_co2_kg_per_month, 0));
    const after_emissions = Number(Math.max(0, heuristics.total - total_monthly_reduction).toFixed(2));
    
    const current_score = Math.max(0, Math.min(100, Math.round((1 - heuristics.total / 1000) * 100)));
    const projected_score = Math.max(0, Math.min(100, Math.round((1 - after_emissions / 1000) * 100)));

    const finalOutput = {
      summary: data.summary || "Quantified strategic plan.",
      actions,
      rejected_alternatives: data.rejected_alternatives || [],
      total_monthly_reduction: Number(total_monthly_reduction.toFixed(2)),
      baseline_emissions: heuristics.total,
      after_emissions,
      reduction_percent: Number(((total_monthly_reduction / heuristics.total) * 100).toFixed(1)),
      city_scale_impact: `If just 10,000 people adopted this, it would remove ${Math.round(total_monthly_reduction * 10000 / 120)} cars per month.`,
      breakdown: heuristics,
      current_score,
      projected_score,
      hero_action: actions[0],
      cars_removed_monthly: Math.round(total_monthly_reduction / 120),
      source: "gemini" as const
    } as any;

    return AnalyzeOutputSchema.parse(finalOutput);
  } catch (error) {
    console.error("Gemini Analyze Error:", error);
    throw error;
  }
}
