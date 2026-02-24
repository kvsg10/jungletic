"use client";

import React, { useState } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Sparkles,
  Hash,
  AtSign,
  Smile,
  Copy,
  Check,
  RefreshCw,
  Wand2,
  X,
} from "lucide-react";

interface CaptionEditorProps {
  caption: string;
  onCaptionChange: (caption: string) => void;
  hashtags: string[];
  onHashtagsChange: (hashtags: string[]) => void;
}

const POPULAR_HASHTAGS: Record<string, string[]> = {
  "General": ["instagood", "photooftheday", "love", "beautiful", "happy", "picoftheday", "follow", "art"],
  "Business": ["entrepreneur", "business", "marketing", "startup", "success", "branding", "growth", "digital"],
  "Lifestyle": ["lifestyle", "fashion", "travel", "food", "fitness", "health", "nature", "photography"],
  "Tech": ["technology", "coding", "developer", "innovation", "ai", "software", "design", "web"],
};

const CAPTION_TEMPLATES = [
  { label: "Product Launch", text: "🚀 Introducing [Product Name]!\n\nWe're excited to share something we've been working on. [Brief description of what it does and why it matters.]\n\n✨ Key features:\n• Feature 1\n• Feature 2\n• Feature 3\n\nAvailable now — link in bio!" },
  { label: "Behind the Scenes", text: "👀 Behind the scenes at [Company/Project]...\n\nHere's a sneak peek at what we're building. Stay tuned for the big reveal!\n\nWhat do you think? Drop a comment below 👇" },
  { label: "Tips & Value", text: "💡 [Number] tips for [topic]:\n\n1️⃣ Tip one\n2️⃣ Tip two\n3️⃣ Tip three\n4️⃣ Tip four\n5️⃣ Tip five\n\nSave this post for later! 🔖\nShare with someone who needs this 📤" },
  { label: "Engagement", text: "🤔 Quick question for you...\n\n[Ask an interesting question related to your niche]\n\nDrop your answer below! We love hearing from you 💬\n\n👉 Follow @yourbrand for more content like this" },
  { label: "Testimonial", text: "⭐ \"[Customer quote here]\"\n\n— [Customer Name], [Title/Company]\n\nNothing makes us happier than hearing stories like this. Thank you for trusting us!\n\nReady to experience the difference? Link in bio 🔗" },
];

const MAX_CAPTION_LENGTH = 2200;
const MAX_HASHTAGS = 30;

export function CaptionEditor({
  caption,
  onCaptionChange,
  hashtags,
  onHashtagsChange,
}: CaptionEditorProps) {
  const [hashtagInput, setHashtagInput] = useState("");
  const [activeCategory, setActiveCategory] = useState("General");
  const [isGenerating, setIsGenerating] = useState(false);
  const [copied, setCopied] = useState(false);
  const [showTemplates, setShowTemplates] = useState(false);

  const addHashtag = (tag: string) => {
    const clean = tag.replace(/^#/, "").toLowerCase().trim();
    if (clean && !hashtags.includes(clean) && hashtags.length < MAX_HASHTAGS) {
      onHashtagsChange([...hashtags, clean]);
    }
  };

  const removeHashtag = (tag: string) => {
    onHashtagsChange(hashtags.filter((h) => h !== tag));
  };

  const handleHashtagKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" || e.key === ",") {
      e.preventDefault();
      addHashtag(hashtagInput);
      setHashtagInput("");
    }
  };

  const generateCaption = async () => {
    setIsGenerating(true);
    // Simulate AI generation — replace with real AI call
    await new Promise((r) => setTimeout(r, 1500));
    const generated = "✨ Every great journey starts with a single step. Today, we're taking ours.\n\nExcited to share what we've been working on behind the scenes. This is just the beginning.\n\nDouble tap if you're ready for what's next! 👇";
    onCaptionChange(generated);
    setIsGenerating(false);
  };

  const copyFullPost = () => {
    const hashtagString = hashtags.map((h) => `#${h}`).join(" ");
    const fullText = caption + (hashtags.length > 0 ? "\n\n•\n•\n•\n\n" + hashtagString : "");
    navigator.clipboard.writeText(fullText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-4">
      {/* Caption Textarea */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <label className="text-sm font-medium text-foreground">Caption</label>
          <span
            className={cn(
              "text-xs font-medium",
              caption.length > MAX_CAPTION_LENGTH
                ? "text-destructive"
                : caption.length > MAX_CAPTION_LENGTH * 0.9
                ? "text-amber-500"
                : "text-muted-foreground"
            )}
          >
            {caption.length} / {MAX_CAPTION_LENGTH}
          </span>
        </div>

        <div className="relative">
          <textarea
            value={caption}
            onChange={(e) => onCaptionChange(e.target.value)}
            placeholder="Write your caption here... Use the AI button to generate one!"
            rows={6}
            className="w-full resize-none rounded-lg border border-input bg-background px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
          />

          {/* Toolbar */}
          <div className="absolute bottom-2 left-2 flex items-center gap-1">
            <button className="rounded p-1 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground">
              <Smile className="h-4 w-4" />
            </button>
            <button className="rounded p-1 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground">
              <AtSign className="h-4 w-4" />
            </button>
            <button className="rounded p-1 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground">
              <Hash className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap gap-2">
          <Button
            size="sm"
            variant="outline"
            className="gap-1.5"
            onClick={generateCaption}
            disabled={isGenerating}
          >
            {isGenerating ? (
              <RefreshCw className="h-3.5 w-3.5 animate-spin" />
            ) : (
              <Sparkles className="h-3.5 w-3.5 text-amber-500" />
            )}
            {isGenerating ? "Generating..." : "AI Caption"}
          </Button>
          <Button
            size="sm"
            variant="outline"
            className="gap-1.5"
            onClick={() => setShowTemplates(!showTemplates)}
          >
            <Wand2 className="h-3.5 w-3.5 text-violet-500" />
            Templates
          </Button>
          <Button
            size="sm"
            variant="outline"
            className="gap-1.5 ml-auto"
            onClick={copyFullPost}
          >
            {copied ? (
              <Check className="h-3.5 w-3.5 text-emerald-500" />
            ) : (
              <Copy className="h-3.5 w-3.5" />
            )}
            {copied ? "Copied!" : "Copy All"}
          </Button>
        </div>
      </div>

      {/* Templates Dropdown */}
      {showTemplates && (
        <div className="space-y-2 rounded-lg border border-border bg-muted/30 p-3">
          <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
            Caption Templates
          </p>
          <div className="space-y-1.5">
            {CAPTION_TEMPLATES.map((t) => (
              <button
                key={t.label}
                onClick={() => {
                  onCaptionChange(t.text);
                  setShowTemplates(false);
                }}
                className="w-full rounded-md px-3 py-2 text-left text-sm transition-colors hover:bg-accent"
              >
                <span className="font-medium text-foreground">{t.label}</span>
                <p className="mt-0.5 text-xs text-muted-foreground line-clamp-1">
                  {t.text.split("\n")[0]}
                </p>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Hashtags Section */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <label className="text-sm font-medium text-foreground">
            Hashtags
          </label>
          <span className="text-xs text-muted-foreground">
            {hashtags.length} / {MAX_HASHTAGS}
          </span>
        </div>

        {/* Hashtag Input */}
        <div className="flex gap-2">
          <input
            type="text"
            value={hashtagInput}
            onChange={(e) => setHashtagInput(e.target.value)}
            onKeyDown={handleHashtagKeyDown}
            placeholder="Type a hashtag and press Enter..."
            className="h-9 flex-1 rounded-lg border border-input bg-background px-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
          />
          <Button
            size="sm"
            variant="secondary"
            onClick={() => {
              addHashtag(hashtagInput);
              setHashtagInput("");
            }}
            disabled={!hashtagInput.trim()}
          >
            Add
          </Button>
        </div>

        {/* Active Hashtags */}
        {hashtags.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {hashtags.map((tag) => (
              <Badge
                key={tag}
                variant="secondary"
                className="cursor-pointer gap-1 pl-2 transition-colors hover:bg-destructive/10 hover:text-destructive"
                onClick={() => removeHashtag(tag)}
              >
                #{tag}
                <X className="h-3 w-3" />
              </Badge>
            ))}
          </div>
        )}

        {/* Popular Hashtags */}
        <div className="space-y-2">
          <div className="flex gap-1">
            {Object.keys(POPULAR_HASHTAGS).map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={cn(
                  "rounded-md px-2.5 py-1 text-xs font-medium transition-colors",
                  cat === activeCategory
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                )}
              >
                {cat}
              </button>
            ))}
          </div>
          <div className="flex flex-wrap gap-1.5">
            {POPULAR_HASHTAGS[activeCategory].map((tag) => (
              <button
                key={tag}
                onClick={() => addHashtag(tag)}
                disabled={hashtags.includes(tag)}
                className={cn(
                  "rounded-full border px-2.5 py-1 text-xs transition-colors",
                  hashtags.includes(tag)
                    ? "border-primary/30 bg-primary/10 text-primary cursor-default"
                    : "border-border text-muted-foreground hover:border-primary/50 hover:text-foreground"
                )}
              >
                #{tag}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
