"use client";

import React, { useState } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Clock,
  Calendar,
  Send,
  Timer,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";

interface PostSchedulerProps {
  onPublish: () => void;
  onSchedule: (date: string, time: string) => void;
  hasImages: boolean;
  hasCaption: boolean;
}

const BEST_TIMES = [
  { time: "09:00", label: "9 AM", engagement: "High" },
  { time: "12:00", label: "12 PM", engagement: "Peak" },
  { time: "17:00", label: "5 PM", engagement: "High" },
  { time: "20:00", label: "8 PM", engagement: "Peak" },
];

export function PostScheduler({ onPublish, onSchedule, hasImages, hasCaption }: PostSchedulerProps) {
  const [mode, setMode] = useState<"now" | "schedule">("now");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");

  const isReady = hasImages && hasCaption;

  const checklist = [
    { label: "Image uploaded", done: hasImages },
    { label: "Caption written", done: hasCaption },
  ];

  return (
    <div className="space-y-4">
      {/* Readiness Checklist */}
      <Card>
        <CardContent className="p-4 space-y-3">
          <p className="text-sm font-medium text-foreground">Post Checklist</p>
          {checklist.map((item) => (
            <div key={item.label} className="flex items-center gap-2">
              {item.done ? (
                <CheckCircle2 className="h-4 w-4 text-emerald-500" />
              ) : (
                <AlertCircle className="h-4 w-4 text-muted-foreground" />
              )}
              <span
                className={cn(
                  "text-sm",
                  item.done ? "text-foreground" : "text-muted-foreground"
                )}
              >
                {item.label}
              </span>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Publish Mode */}
      <div className="flex gap-2">
        <button
          onClick={() => setMode("now")}
          className={cn(
            "flex flex-1 items-center justify-center gap-2 rounded-lg border-2 py-3 text-sm font-medium transition-all",
            mode === "now"
              ? "border-primary bg-primary/5 text-primary"
              : "border-border text-muted-foreground hover:border-primary/30"
          )}
        >
          <Send className="h-4 w-4" />
          Post Now
        </button>
        <button
          onClick={() => setMode("schedule")}
          className={cn(
            "flex flex-1 items-center justify-center gap-2 rounded-lg border-2 py-3 text-sm font-medium transition-all",
            mode === "schedule"
              ? "border-primary bg-primary/5 text-primary"
              : "border-border text-muted-foreground hover:border-primary/30"
          )}
        >
          <Clock className="h-4 w-4" />
          Schedule
        </button>
      </div>

      {/* Schedule Options */}
      {mode === "schedule" && (
        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-2">
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Date</label>
              <div className="relative">
                <Calendar className="absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
                <input
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="h-9 w-full rounded-lg border border-input bg-background pl-8 pr-3 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Time</label>
              <div className="relative">
                <Timer className="absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
                <input
                  type="time"
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  className="h-9 w-full rounded-lg border border-input bg-background pl-8 pr-3 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>
            </div>
          </div>

          {/* Best Times */}
          <div className="space-y-2">
            <p className="text-xs font-medium text-muted-foreground">
              Suggested best times for engagement
            </p>
            <div className="grid grid-cols-2 gap-1.5">
              {BEST_TIMES.map((bt) => (
                <button
                  key={bt.time}
                  onClick={() => setTime(bt.time)}
                  className={cn(
                    "flex items-center justify-between rounded-md border px-3 py-2 text-xs transition-colors",
                    time === bt.time
                      ? "border-primary bg-primary/5 text-foreground"
                      : "border-border text-muted-foreground hover:border-primary/30 hover:text-foreground"
                  )}
                >
                  <span className="font-medium">{bt.label}</span>
                  <Badge
                    variant={bt.engagement === "Peak" ? "default" : "secondary"}
                    className="text-[10px] px-1.5 py-0"
                  >
                    {bt.engagement}
                  </Badge>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Action Button */}
      <Button
        className="w-full gap-2"
        size="lg"
        disabled={!isReady || (mode === "schedule" && (!date || !time))}
        onClick={() => {
          if (mode === "now") {
            onPublish();
          } else {
            onSchedule(date, time);
          }
        }}
      >
        {mode === "now" ? (
          <>
            <Send className="h-4 w-4" />
            Publish Now
          </>
        ) : (
          <>
            <Clock className="h-4 w-4" />
            Schedule Post
          </>
        )}
      </Button>

      {!isReady && (
        <p className="text-center text-xs text-muted-foreground">
          Complete the checklist above to enable publishing.
        </p>
      )}
    </div>
  );
}
