import { NextRequest, NextResponse } from "next/server";
import type { AIRequest, AIResponse, ApiResponse } from "@/types";

// ── POST /api/ai ── AI Chat Completion Endpoint ─────────────────────────────
//
// This endpoint is AI-compatible and follows the OpenAI-style request format.
// To connect a real AI provider, set OPENAI_API_KEY in .env.local and
// uncomment the provider integration below.
//
export async function POST(request: NextRequest) {
  try {
    const body: AIRequest = await request.json();

    if (!body.messages || body.messages.length === 0) {
      return NextResponse.json<ApiResponse<null>>(
        { success: false, error: "Messages array is required" },
        { status: 400 }
      );
    }

    // ── Option 1: Mock response (default) ──────────────────────────────────
    const mockResponse: AIResponse = {
      id: `ai-${Date.now()}`,
      content: `I received your message: "${body.messages[body.messages.length - 1].content}". Connect an AI provider to get real responses.`,
      model: body.model || "mock-model",
      usage: {
        prompt_tokens: 0,
        completion_tokens: 0,
        total_tokens: 0,
      },
    };

    return NextResponse.json<ApiResponse<AIResponse>>({
      success: true,
      data: mockResponse,
    });

    // ── Option 2: Real OpenAI Integration ──────────────────────────────────
    // Uncomment below and add `OPENAI_API_KEY` to .env.local
    //
    // const apiKey = process.env.OPENAI_API_KEY;
    // if (!apiKey) {
    //   return NextResponse.json<ApiResponse<null>>(
    //     { success: false, error: "OPENAI_API_KEY not configured" },
    //     { status: 500 }
    //   );
    // }
    //
    // const response = await fetch("https://api.openai.com/v1/chat/completions", {
    //   method: "POST",
    //   headers: {
    //     "Content-Type": "application/json",
    //     Authorization: `Bearer ${apiKey}`,
    //   },
    //   body: JSON.stringify({
    //     model: body.model || "gpt-4",
    //     messages: body.messages,
    //     temperature: body.temperature ?? 0.7,
    //     max_tokens: body.max_tokens ?? 1000,
    //   }),
    // });
    //
    // const data = await response.json();
    // return NextResponse.json<ApiResponse<AIResponse>>({
    //   success: true,
    //   data: {
    //     id: data.id,
    //     content: data.choices[0].message.content,
    //     model: data.model,
    //     usage: data.usage,
    //   },
    // });
  } catch (error) {
    return NextResponse.json<ApiResponse<null>>(
      { success: false, error: "Internal server error" },
      { status: 500 }
    );
  }
}
