import { NextRequest, NextResponse } from "next/server";
import type { ApiResponse } from "@/types";

// ── Types ───────────────────────────────────────────────────────────────────

interface GenerateCaptionRequest {
  topic?: string;
  tone?: "professional" | "casual" | "funny" | "inspirational";
  includeEmojis?: boolean;
  includeHashtags?: boolean;
  language?: string;
}

interface GenerateCaptionResponse {
  caption: string;
  hashtags: string[];
}

interface SchedulePostRequest {
  imageUrls: string[];
  caption: string;
  hashtags: string[];
  scheduledFor?: string; // ISO date string
}

interface SchedulePostResponse {
  id: string;
  status: "scheduled" | "published";
  scheduledFor?: string;
}

function stripEmojis(text: string): string {
  // Remove common emoji ranges
  return text
    .replace(/[\u2600-\u27BF\uFE0F]/g, "")
    .replace(/[\uD83C-\uDBFF\uDC00-\uDFFF]+/g, "")
    .replace(/\s{2,}/g, " ")
    .trim();
}

// ── POST /api/instagram ── Generate caption or schedule post ────────────────

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const action = body.action as string;

    // ── Generate Caption ────────────────────────────────────────────────
    if (action === "generate-caption") {
      const { topic, tone, includeEmojis, includeHashtags } =
        body as GenerateCaptionRequest & { action: string };

      // Simulated AI caption generation (replace with real AI call)
      const captions: Record<string, string> = {
        professional:
          "We're thrilled to announce our latest innovation. This marks a significant milestone in our journey to deliver exceptional value to our community.\n\nLearn more — link in bio.",
        casual:
          "hey everyone! 👋 just wanted to share something cool we've been working on. honestly super excited about this one\n\nwhat do you guys think? let us know in the comments!",
        funny:
          "POV: You finally launch the thing you've been working on for months and it actually works 😅\n\nNo bugs were harmed in the making of this post (okay maybe a few) 🐛",
        inspirational:
          "✨ Every great achievement was once considered impossible.\n\nToday we take another step forward. Not because it's easy, but because the best things in life never are.\n\nKeep pushing. Your breakthrough is closer than you think. 🌟",
      };

      const caption = captions[tone || "casual"] || captions.casual;

      const suggestedHashtags = [
        "jungletic",
        "innovation",
        topic?.toLowerCase().replace(/\s+/g, "") || "business",
        "growth",
        "motivation",
        "community",
        "digital",
        "startup",
      ];

      return NextResponse.json<ApiResponse<GenerateCaptionResponse>>({
        success: true,
        data: {
          caption: includeEmojis === false ? stripEmojis(caption) : caption,
          hashtags: includeHashtags !== false ? suggestedHashtags : [],
        },
      });
    }

    // ── Schedule / Publish Post ─────────────────────────────────────────
    if (action === "schedule" || action === "publish") {
      const { caption, hashtags, scheduledFor } =
        body as SchedulePostRequest & { action: string };

      if (!caption) {
        return NextResponse.json<ApiResponse<null>>(
          { success: false, error: "Caption is required" },
          { status: 400 }
        );
      }

      const post: SchedulePostResponse = {
        id: `ig-${Date.now()}`,
        status: action === "schedule" ? "scheduled" : "published",
        scheduledFor: scheduledFor || undefined,
      };

      return NextResponse.json<ApiResponse<SchedulePostResponse>>({
        success: true,
        data: post,
        message:
          action === "schedule"
            ? `Post scheduled for ${scheduledFor}`
            : "Post published successfully!",
      });
    }

    return NextResponse.json<ApiResponse<null>>(
      { success: false, error: 'Invalid action. Use "generate-caption", "schedule", or "publish".' },
      { status: 400 }
    );
  } catch {
    return NextResponse.json<ApiResponse<null>>(
      { success: false, error: "Internal server error" },
      { status: 500 }
    );
  }
}
