import { NextRequest, NextResponse } from "next/server";
import { GoogleGenAI } from "@google/genai";
import { z } from "zod";
import { fromError } from "zod-validation-error";

// Schema for input validation
const optimizeSchema = z.object({
  text: z.string()
  .min(3, "Text must be at least 3 characters long.")
  .max(10000, "Text must be under 10,000 characters."),
  sectionType: z.enum(["summary", "experience", "education", "project", "general"]).optional(),
  additionalInstructions: z.string().max(1000, "Instructions must be under 1,000 characters.").optional()
});

export async function POST(req: NextRequest) {
  try {
    let body;
    try {
      body = await req.json();
    } catch {
      return NextResponse.json(
        { error: "Invalid JSON format in request body." },
        { status: 400 }
      );
    }

    // Validate request payload
    const validationResult = optimizeSchema.safeParse(body);
    if (!validationResult.success) {
      const validationError = fromError(validationResult.error);
      return NextResponse.json(
        { error: validationError.message },
        { status: 400 }
      );
    }

    const { text, sectionType = "general", additionalInstructions = "" } = validationResult.data;

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      console.error("[Generate-CV API] Error: GEMINI_API_KEY environment variable is not configured.");
      return NextResponse.json(
        { error: "AI optimization service is currently unavailable. Please verify API key configuration." },
        { status: 500 }
      );
    }

    // Initialize the official @google/genai SDK
    const ai = new GoogleGenAI({ apiKey });

    // Design context-aware prompts based on the section type
    const contextPromptMap = {
      summary: "Rewrite this professional summary to be high-impact, keyword-rich, and tailored for a modern resume.",
      experience: "Rewrite this work experience description. Focus on impact, achievements, and technical competencies. Start each point with a strong action verb.",
      education: "Refine this education entry or relevant coursework details to sound professional and academic.",
      project: "Optimize this project description. Focus on key deliverables, architectural/design decisions, and technologies used.",
      general: "Rewrite the following resume section to improve clarity, grammar, and ATS compatibility."
    };

    const sectionInstruction = contextPromptMap[sectionType];
    const userInstructions = additionalInstructions 
      ? `\nAdditional Custom Request: ${additionalInstructions}` 
      : "";

    console.log(`[Generate-CV API] Optimizing section type: "${sectionType}"`);

    // Perform Gemini API content generation with resilience
    let response;
    try {
      response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: text,
        config: {
          systemInstruction: 
            "You are a professional resume writer and ATS (Applicant Tracking System) optimization specialist.\n" +
            `Goal: ${sectionInstruction}${userInstructions}\n\n` +
            "Strict Guidelines:\n" +
            "1. Start resume bullet points with strong action verbs (e.g. Engineered, Spearheaded, Optimized, Orchestrated) when optimizing experience.\n" +
            "2. Keep the output extremely concise and tailored to the typical space on a resume.\n" +
            "3. Maintain absolute factual accuracy. Do NOT invent projects, credentials, or metrics that are not in the raw input.\n" +
            "4. Return ONLY the refined plain text resume content. Do not include introductory/concluding greetings, markdown wrappers (like code fences), or meta commentary."
        }
      });
    } catch (apiError: any) {
      console.error("[Generate-CV API] Gemini SDK call failed:", apiError);
      return NextResponse.json(
        { error: `Gemini API invocation failed: ${apiError.message || "Unknown API error"}` },
        { status: 502 } // Bad Gateway (external service failed)
      );
    }

    const optimizedText = (response.text || "").trim();

    if (!optimizedText) {
      return NextResponse.json(
        { error: "The AI service returned an empty output. Please try rephrasing your input." },
        { status: 500 }
      );
    }

    return NextResponse.json({ optimizedText });
  } catch (error: any) {
    console.error("[Generate-CV API] Unhandled exception occurred:", error);
    return NextResponse.json(
      { error: error?.message || "Internal server error occurred." },
      { status: 500 }
    );
  }
}

