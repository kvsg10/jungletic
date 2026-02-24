"use client";

import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ImageUpload } from "@/components/instagram/image-upload";
import { CaptionEditor } from "@/components/instagram/caption-editor";
import { PostPreview } from "@/components/instagram/post-preview";
import { PostScheduler } from "@/components/instagram/post-scheduler";
import { SavedPosts } from "@/components/instagram/saved-posts";
import {
  Instagram,
  Sparkles,
  Image as ImageIcon,
  Type,
  Eye,
  Save,
  RefreshCw,
} from "lucide-react";

type Tab = "compose" | "preview";

export default function InstagramPage() {
  const [images, setImages] = useState<string[]>([]);
  const [caption, setCaption] = useState("");
  const [hashtags, setHashtags] = useState<string[]>([]);
  const [activeTab, setActiveTab] = useState<Tab>("compose");
  const [isPublishing, setIsPublishing] = useState(false);
  const [notification, setNotification] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  const showNotification = (type: "success" | "error", message: string) => {
    setNotification({ type, message });
    setTimeout(() => setNotification(null), 4000);
  };

  const handlePublish = async () => {
    setIsPublishing(true);
    try {
      const res = await fetch("/api/instagram", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "publish",
          caption,
          hashtags,
          imageUrls: images,
        }),
      });
      const data = await res.json();
      if (data.success) {
        showNotification("success", "Post published successfully! 🎉");
        // Reset form
        setImages([]);
        setCaption("");
        setHashtags([]);
      } else {
        showNotification("error", data.error || "Failed to publish post");
      }
    } catch {
      showNotification("error", "Something went wrong. Please try again.");
    }
    setIsPublishing(false);
  };

  const handleSchedule = async (date: string, time: string) => {
    setIsPublishing(true);
    try {
      const scheduledFor = `${date}T${time}:00`;
      const res = await fetch("/api/instagram", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "schedule",
          caption,
          hashtags,
          imageUrls: images,
          scheduledFor,
        }),
      });
      const data = await res.json();
      if (data.success) {
        showNotification("success", `Post scheduled for ${date} at ${time} ✅`);
      } else {
        showNotification("error", data.error || "Failed to schedule post");
      }
    } catch {
      showNotification("error", "Something went wrong. Please try again.");
    }
    setIsPublishing(false);
  };

  const handleAIGenerate = async () => {
    try {
      const res = await fetch("/api/instagram", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "generate-caption",
          tone: "casual",
          includeEmojis: true,
          includeHashtags: true,
        }),
      });
      const data = await res.json();
      if (data.success && data.data) {
        setCaption(data.data.caption);
        setHashtags(data.data.hashtags);
        showNotification("success", "AI generated your caption! ✨");
      }
    } catch {
      showNotification("error", "Failed to generate caption");
    }
  };

  const resetForm = () => {
    setImages([]);
    setCaption("");
    setHashtags([]);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Notification Toast */}
      {notification && (
        <div
          className={`fixed right-6 top-20 z-50 animate-fade-in rounded-lg border px-4 py-3 shadow-lg ${
            notification.type === "success"
              ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400"
              : "border-red-500/30 bg-red-500/10 text-red-700 dark:text-red-400"
          }`}
        >
          <p className="text-sm font-medium">{notification.message}</p>
        </div>
      )}

      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-amber-400 via-pink-500 to-purple-600 shadow-lg shadow-pink-500/25">
            <Instagram className="h-5 w-5 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-foreground">
              Instagram Creator
            </h1>
            <p className="text-sm text-muted-foreground">
              Create, preview, and schedule Instagram posts from your dashboard.
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" className="gap-1.5" onClick={handleAIGenerate}>
            <Sparkles className="h-3.5 w-3.5 text-amber-500" />
            AI Generate All
          </Button>
          <Button variant="ghost" size="sm" className="gap-1.5" onClick={resetForm}>
            <RefreshCw className="h-3.5 w-3.5" />
            Reset
          </Button>
        </div>
      </div>

      {/* Mobile Tab Switcher */}
      <div className="flex gap-1 rounded-lg bg-muted p-1 lg:hidden">
        <button
          onClick={() => setActiveTab("compose")}
          className={`flex flex-1 items-center justify-center gap-1.5 rounded-md py-2 text-sm font-medium transition-colors ${
            activeTab === "compose"
              ? "bg-background text-foreground shadow-sm"
              : "text-muted-foreground"
          }`}
        >
          <Type className="h-4 w-4" />
          Compose
        </button>
        <button
          onClick={() => setActiveTab("preview")}
          className={`flex flex-1 items-center justify-center gap-1.5 rounded-md py-2 text-sm font-medium transition-colors ${
            activeTab === "preview"
              ? "bg-background text-foreground shadow-sm"
              : "text-muted-foreground"
          }`}
        >
          <Eye className="h-4 w-4" />
          Preview
        </button>
      </div>

      {/* Main Layout */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left: Compose Area */}
        <div
          className={`space-y-6 lg:col-span-5 ${
            activeTab !== "compose" ? "hidden lg:block" : ""
          }`}
        >
          {/* Image Upload */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-base">
                <ImageIcon className="h-4 w-4 text-pink-500" />
                Images
                {images.length > 0 && (
                  <Badge variant="secondary" className="ml-auto">
                    {images.length} uploaded
                  </Badge>
                )}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ImageUpload images={images} onImagesChange={setImages} />
            </CardContent>
          </Card>

          {/* Caption Editor */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-base">
                <Type className="h-4 w-4 text-violet-500" />
                Caption & Hashtags
              </CardTitle>
            </CardHeader>
            <CardContent>
              <CaptionEditor
                caption={caption}
                onCaptionChange={setCaption}
                hashtags={hashtags}
                onHashtagsChange={setHashtags}
              />
            </CardContent>
          </Card>
        </div>

        {/* Center: Live Preview */}
        <div
          className={`lg:col-span-4 ${
            activeTab !== "preview" ? "hidden lg:block" : ""
          }`}
        >
          <div className="sticky top-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="flex items-center gap-2 text-sm font-medium text-foreground">
                <Eye className="h-4 w-4 text-muted-foreground" />
                Live Preview
              </h2>
              <Badge variant="outline" className="text-[10px]">
                Instagram Feed
              </Badge>
            </div>
            <PostPreview
              images={images}
              caption={caption}
              hashtags={hashtags}
            />
          </div>
        </div>

        {/* Right: Schedule & History */}
        <div className="space-y-6 lg:col-span-3">
          {/* Scheduler */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-base">
                <Save className="h-4 w-4 text-emerald-500" />
                Publish
              </CardTitle>
            </CardHeader>
            <CardContent>
              {isPublishing ? (
                <div className="flex flex-col items-center gap-3 py-8">
                  <RefreshCw className="h-8 w-8 animate-spin text-primary" />
                  <p className="text-sm text-muted-foreground">Processing...</p>
                </div>
              ) : (
                <PostScheduler
                  onPublish={handlePublish}
                  onSchedule={handleSchedule}
                  hasImages={images.length > 0}
                  hasCaption={caption.length > 0}
                />
              )}
            </CardContent>
          </Card>

          {/* Recent Posts */}
          <SavedPosts />
        </div>
      </div>
    </div>
  );
}
