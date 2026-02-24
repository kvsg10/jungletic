"use client";

import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Clock, CheckCircle2, Edit3, Trash2 } from "lucide-react";

interface SavedPost {
  id: string;
  thumbnail: string;
  caption: string;
  status: "draft" | "scheduled" | "published";
  scheduledFor?: string;
}

const mockPosts: SavedPost[] = [
  {
    id: "1",
    thumbnail: "",
    caption: "🚀 Exciting news coming soon! Stay tuned...",
    status: "scheduled",
    scheduledFor: "Feb 24, 2026 at 12:00 PM",
  },
  {
    id: "2",
    thumbnail: "",
    caption: "Behind the scenes of our latest project 👀",
    status: "draft",
  },
  {
    id: "3",
    thumbnail: "",
    caption: "Thank you for 1K followers! 🎉",
    status: "published",
  },
];

const statusConfig = {
  draft: { label: "Draft", variant: "secondary" as const, icon: Edit3 },
  scheduled: { label: "Scheduled", variant: "warning" as const, icon: Clock },
  published: { label: "Published", variant: "success" as const, icon: CheckCircle2 },
};

export function SavedPosts() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Recent Posts</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {mockPosts.map((post) => {
          const status = statusConfig[post.status];
          const StatusIcon = status.icon;
          return (
            <div
              key={post.id}
              className="group flex items-start gap-3 rounded-lg border border-border p-3 transition-colors hover:bg-muted/50"
            >
              {/* Thumbnail placeholder */}
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-md bg-gradient-to-br from-pink-500/20 via-purple-500/20 to-orange-500/20">
                <StatusIcon className="h-5 w-5 text-muted-foreground" />
              </div>

              <div className="min-w-0 flex-1">
                <p className="truncate text-sm text-foreground">{post.caption}</p>
                <div className="mt-1 flex items-center gap-2">
                  <Badge variant={status.variant} className="text-[10px]">
                    {status.label}
                  </Badge>
                  {post.scheduledFor && (
                    <span className="text-[10px] text-muted-foreground">{post.scheduledFor}</span>
                  )}
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-1 opacity-0 transition-opacity group-hover:opacity-100">
                <button className="rounded p-1 text-muted-foreground hover:bg-accent hover:text-foreground">
                  <Edit3 className="h-3.5 w-3.5" />
                </button>
                <button className="rounded p-1 text-muted-foreground hover:bg-destructive/10 hover:text-destructive">
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
}
