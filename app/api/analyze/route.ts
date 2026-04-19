import { NextRequest, NextResponse } from "next/server";
import { UserInputSchema } from "@/lib/schema";
import { calculateHeuristics } from "@/lib/heuristics";
import { analyzeClimate } from "@/lib/gemini";
import { getCache, setCache } from "@/lib/cache";
import { generateFallbackPlaybook } from "@/lib/fallbackEngine";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const validatedInput = UserInputSchema.parse(body);
    
    // 1. Cache Check
    const cacheKey = JSON.stringify(validatedInput);
    const cachedResult = getCache(cacheKey);
    if (cachedResult) {
       console.log("Serving from Cache [ACTIVE]");
       return NextResponse.json(cachedResult);
    }

    // 2. Demo Mode Check
    const { searchParams } = new URL(req.url);
    const isDemo = searchParams.get("demo") === "true";
    
    const heuristics = calculateHeuristics(validatedInput);

    if (isDemo) {
      console.log("Demo Mode [ACTIVE]: Bypassing Gemini");
      const fallbackResult = generateFallbackPlaybook(validatedInput, heuristics);
      setCache(cacheKey, fallbackResult);
      return NextResponse.json(fallbackResult);
    }

    // 3. Inference with Fallback Resilience
    try {
      const result = await analyzeClimate(validatedInput, heuristics);
      setCache(cacheKey, result);
      return NextResponse.json(result);
    } catch (apiError) {
      console.error("Gemini Failure -> Activating Fallback Engine:", apiError);
      const fallbackResult = generateFallbackPlaybook(validatedInput, heuristics);
      setCache(cacheKey, fallbackResult);
      return NextResponse.json(fallbackResult);
    }
  } catch (error: any) {
    console.error("API Analyze Error:", error);
    return NextResponse.json(
      { error: error.message || "Failed to analyze climate data" },
      { status: 400 }
    );
  }
}
