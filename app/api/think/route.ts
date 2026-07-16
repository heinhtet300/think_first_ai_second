import { NextResponse } from 'next/server';
import { GoogleGenAI } from '@google/genai';

export async function POST(request: Request) {
  try {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      console.error("❌ CRITICAL: GEMINI_API_KEY is missing from process.env!");
      return NextResponse.json({ error: "Backend configuration error: API key missing." }, { status: 500 });
    }

    const ai = new GoogleGenAI({ apiKey });
    
    const body = await request.json();
    const userQuestion = body.question || "";
    
    // Read the tracking state sent over by the frontend form submission
    const requestedMode = body.mode || "answer"; // Can be "hint" or "answer"
    const hintLevel = body.hintLevel || 1;

    // Dynamically adjust the tutor persona instructions based on what button was clicked
    let systemInstruction = "You are an encouraging curriculum tutor scaffolding a student's learning. ";
    if (requestedMode === "hint") {
      systemInstruction += `Provide a brief conceptual hint or nudge (strictly under 80 words) for Hint Level ${hintLevel}. Do not give away the direct final answer. Help the student think it through step-by-step.`;
    } else {
      systemInstruction += "Provide the full explanation and clear final answer to the student's question.";
    }

    const response = await ai.models.generateContent({
      model: 'gemini-3.1-flash-lite', 
      contents: `Student Question: "${userQuestion}"`,
      config: {
        systemInstruction: systemInstruction,
      }
    });

    const aiText = response.text?.trim() || "Let me process that, ask me again in a moment!";

    // Return the EXACT object properties expected by the frontend's ApiResponse type
    return NextResponse.json({ 
      reply: aiText,
      mode: requestedMode,
      hintLevel: requestedMode === "hint" ? hintLevel : undefined,
      showHintActions: requestedMode === "hint"
    });

  } catch (error) {
    console.error("🔴 Gemini Engine Error details:", error);
    return NextResponse.json(
      { error: "Failed to process reasoning loop" },
      { status: 500 }
    );
  }
}