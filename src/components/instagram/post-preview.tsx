"use client";

import React, { useState } from "react";
import { cn } from "@/lib/utils";
import {
  Heart,
  MessageCircle,
  Send,
  Bookmark,
  MoreHorizontal,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

interface PostPreviewProps {
  images: string[];
  caption: string;
  hashtags: string[];
  username?: string;
}

export function PostPreview({
  images,
  caption,
  hashtags,
  username = "jungletic",
}: PostPreviewProps) {
  const [liked, setLiked] = useState(false);
  const [saved, setSaved] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [expanded, setExpanded] = useState(false);

  const hashtagText = hashtags.map((h) => `#${h}`).join(" ");
  const fullCaption = caption + (hashtags.length > 0 ? "\n\n" + hashtagText : "");
  const shouldTruncate = fullCaption.length > 125 && !expanded;

  return (
    <div className="mx-auto w-full max-w-[360px]">
      {/* Phone Frame */}
      <div className="overflow-hidden rounded-3xl border-2 border-border bg-background shadow-2xl shadow-black/10">
        {/* Status Bar */}
        <div className="flex items-center justify-between bg-background px-4 py-2">
          <span className="text-xs font-semibold text-foreground">9:41</span>
          <div className="flex items-center gap-1">
            <div className="flex gap-0.5">
              <div className="h-2.5 w-0.5 rounded-full bg-foreground" />
              <div className="h-3 w-0.5 rounded-full bg-foreground" />
              <div className="h-3.5 w-0.5 rounded-full bg-foreground" />
              <div className="h-2 w-0.5 rounded-full bg-muted-foreground" />
            </div>
            <div className="ml-1 h-3 w-6 rounded-sm border border-foreground">
              <div className="ml-auto h-full w-3/4 rounded-sm bg-foreground" />
            </div>
          </div>
        </div>

        {/* Post Header */}
        <div className="flex items-center gap-3 px-3 py-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-amber-400 via-pink-500 to-purple-600 p-[2px]">
            <div className="flex h-full w-full items-center justify-center rounded-full bg-background text-[10px] font-bold text-foreground">
              {username[0].toUpperCase()}
            </div>
          </div>
          <div className="flex-1">
            <p className="text-xs font-semibold text-foreground">{username}</p>
          </div>
          <MoreHorizontal className="h-4 w-4 text-foreground" />
        </div>

        {/* Post Image */}
        <div className="relative aspect-square bg-black">
          {images.length > 0 ? (
            <>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={images[currentSlide]}
                alt="Post preview"
                className="h-full w-full object-contain"
              />
              {/* Carousel Controls */}
              {images.length > 1 && (
                <>
                  {currentSlide > 0 && (
                    <button
                      onClick={() => setCurrentSlide(currentSlide - 1)}
                      className="absolute left-2 top-1/2 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full bg-black/50 text-white backdrop-blur-sm"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                  )}
                  {currentSlide < images.length - 1 && (
                    <button
                      onClick={() => setCurrentSlide(currentSlide + 1)}
                      className="absolute right-2 top-1/2 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full bg-black/50 text-white backdrop-blur-sm"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  )}
                  {/* Dots */}
                  <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1">
                    {images.map((_, i) => (
                      <div
                        key={i}
                        className={cn(
                          "h-1.5 w-1.5 rounded-full transition-all",
                          i === currentSlide
                            ? "bg-blue-500 w-2.5"
                            : "bg-white/60"
                        )}
                      />
                    ))}
                  </div>
                </>
              )}
            </>
          ) : (
            <div className="flex h-full items-center justify-center">
              <p className="text-sm text-white/40">Upload an image to preview</p>
            </div>
          )}
        </div>

        {/* Post Actions */}
        <div className="px-3 py-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button onClick={() => setLiked(!liked)}>
                <Heart
                  className={cn(
                    "h-6 w-6 transition-all",
                    liked
                      ? "fill-red-500 text-red-500 scale-110"
                      : "text-foreground hover:text-foreground/70"
                  )}
                />
              </button>
              <button>
                <MessageCircle className="h-6 w-6 text-foreground hover:text-foreground/70" />
              </button>
              <button>
                <Send className="h-5 w-5 text-foreground hover:text-foreground/70" />
              </button>
            </div>
            <button onClick={() => setSaved(!saved)}>
              <Bookmark
                className={cn(
                  "h-6 w-6 transition-all",
                  saved
                    ? "fill-foreground text-foreground"
                    : "text-foreground hover:text-foreground/70"
                )}
              />
            </button>
          </div>

          {/* Likes */}
          <p className="mt-2 text-xs font-semibold text-foreground">
            {liked ? "1,248" : "1,247"} likes
          </p>

          {/* Caption */}
          <div className="mt-1">
            {(caption || hashtags.length > 0) ? (
              <p className="text-xs text-foreground leading-relaxed">
                <span className="font-semibold">{username}</span>{" "}
                {shouldTruncate ? (
                  <>
                    {fullCaption.slice(0, 125)}...
                    <button
                      onClick={() => setExpanded(true)}
                      className="ml-1 text-muted-foreground"
                    >
                      more
                    </button>
                  </>
                ) : (
                  <span className="whitespace-pre-line">{fullCaption}</span>
                )}
              </p>
            ) : (
              <p className="text-xs text-muted-foreground italic">
                Your caption will appear here...
              </p>
            )}
          </div>

          {/* Timestamp */}
          <p className="mt-2 text-[10px] uppercase text-muted-foreground">
            Just now
          </p>
        </div>
      </div>
    </div>
  );
}
