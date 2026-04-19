import { NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { action, profile } = body;

    console.log("Explain Request:", { actionTitle: action?.title, user: profile?.user });

    if (!action || !action.title) {
      return NextResponse.json({ error: "Invalid action data" }, { status: 400 });
    }

    const model = genAI.getGenerativeModel({ 
      model: "gemini-1.5-flash",
      systemInstruction: "You are a climate scientist. Provide a deep-dive technical explanation for why a specific action is effective for a given user profile. Use markdown."
    });

    const prompt = `
Action: ${JSON.stringify(action)}
User Profile: ${JSON.stringify(profile)}

Explain:
1. The physics/chemistry of how this specific action reduces CO2.
2. Why it is particularly high ROI for this user's profile.
3. One specific pro-tip for successful implementation.

Limit to 150 words. Use bold headers.
`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();

    return NextResponse.json({ explanation: text });
  } catch (error: any) {
    console.error("Explain API Error Detail:", error.message || error);
    return NextResponse.json({ 
      error: "Failed to generate explanation", 
      details: error.message 
    }, { status: 500 });
  }
}
