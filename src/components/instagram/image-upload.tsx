"use client";

import React, { useCallback, useState, useRef } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  ImagePlus,
  X,
  RotateCw,
  ZoomIn,
  ZoomOut,
  Crop,
  Layers,
} from "lucide-react";

interface ImageUploadProps {
  images: string[];
  onImagesChange: (images: string[]) => void;
  maxImages?: number;
}

export function ImageUpload({ images, onImagesChange, maxImages = 10 }: ImageUploadProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFiles = useCallback(
    (files: FileList | null) => {
      if (!files) return;
      const remaining = maxImages - images.length;
      const newFiles = Array.from(files).slice(0, remaining);

      newFiles.forEach((file) => {
        if (!file.type.startsWith("image/")) return;
        const reader = new FileReader();
        reader.onload = (e) => {
          const result = e.target?.result as string;
          onImagesChange([...images, result]);
        };
        reader.readAsDataURL(file);
      });
    },
    [images, maxImages, onImagesChange]
  );

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback(() => {
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragging(false);
      handleFiles(e.dataTransfer.files);
    },
    [handleFiles]
  );

  const removeImage = (index: number) => {
    const updated = images.filter((_, i) => i !== index);
    onImagesChange(updated);
    if (activeIndex >= updated.length) {
      setActiveIndex(Math.max(0, updated.length - 1));
    }
  };

  return (
    <div className="space-y-3">
      {/* Main Upload / Preview Area */}
      {images.length === 0 ? (
        <div
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          onClick={() => fileInputRef.current?.click()}
          className={cn(
            "group relative flex aspect-square cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed transition-all duration-200",
            isDragging
              ? "border-primary bg-primary/5 scale-[1.02]"
              : "border-border hover:border-primary/50 hover:bg-muted/50"
          )}
        >
          <div className="flex flex-col items-center gap-3 text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-pink-500/10 via-purple-500/10 to-orange-500/10 transition-transform group-hover:scale-110">
              <ImagePlus className="h-8 w-8 text-muted-foreground transition-colors group-hover:text-primary" />
            </div>
            <div>
              <p className="text-sm font-medium text-foreground">
                Drop images here or click to upload
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                PNG, JPG, WEBP up to 10MB • Max {maxImages} images
              </p>
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-3">
          {/* Active Image Preview */}
          <div className="relative aspect-square overflow-hidden rounded-xl border border-border bg-black">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={images[activeIndex]}
              alt={`Upload ${activeIndex + 1}`}
              className="h-full w-full object-contain"
            />

            {/* Image Controls Overlay */}
            <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-1 rounded-lg border border-white/20 bg-black/60 p-1 backdrop-blur-sm">
              <button className="rounded-md p-1.5 text-white/70 transition-colors hover:bg-white/10 hover:text-white">
                <ZoomIn className="h-4 w-4" />
              </button>
              <button className="rounded-md p-1.5 text-white/70 transition-colors hover:bg-white/10 hover:text-white">
                <ZoomOut className="h-4 w-4" />
              </button>
              <button className="rounded-md p-1.5 text-white/70 transition-colors hover:bg-white/10 hover:text-white">
                <Crop className="h-4 w-4" />
              </button>
              <button className="rounded-md p-1.5 text-white/70 transition-colors hover:bg-white/10 hover:text-white">
                <RotateCw className="h-4 w-4" />
              </button>
            </div>

            {/* Carousel Indicator */}
            {images.length > 1 && (
              <div className="absolute top-3 right-3 rounded-full bg-black/60 px-2.5 py-1 text-xs font-medium text-white backdrop-blur-sm">
                {activeIndex + 1} / {images.length}
              </div>
            )}
          </div>

          {/* Thumbnail Strip */}
          <div className="flex items-center gap-2">
            {images.map((img, i) => (
              <div key={i} className="group relative">
                <button
                  onClick={() => setActiveIndex(i)}
                  className={cn(
                    "relative h-16 w-16 overflow-hidden rounded-lg border-2 transition-all",
                    i === activeIndex
                      ? "border-primary shadow-md shadow-primary/20"
                      : "border-transparent opacity-60 hover:opacity-100"
                  )}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={img} alt="" className="h-full w-full object-cover" />
                </button>
                <button
                  onClick={() => removeImage(i)}
                  className="absolute -right-1.5 -top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-destructive text-white opacity-0 shadow-sm transition-opacity group-hover:opacity-100"
                >
                  <X className="h-3 w-3" />
                </button>
              </div>
            ))}

            {/* Add More Button */}
            {images.length < maxImages && (
              <button
                onClick={() => fileInputRef.current?.click()}
                className="flex h-16 w-16 items-center justify-center rounded-lg border-2 border-dashed border-border text-muted-foreground transition-colors hover:border-primary hover:text-primary"
              >
                <ImagePlus className="h-5 w-5" />
              </button>
            )}
          </div>
        </div>
      )}

      {/* Aspect Ratio Selector */}
      {images.length > 0 && (
        <div className="flex items-center gap-2">
          <Layers className="h-4 w-4 text-muted-foreground" />
          <div className="flex gap-1">
            {["1:1", "4:5", "16:9"].map((ratio) => (
              <button
                key={ratio}
                className={cn(
                  "rounded-md px-2.5 py-1 text-xs font-medium transition-colors",
                  ratio === "1:1"
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-muted-foreground hover:text-foreground"
                )}
              >
                {ratio}
              </button>
            ))}
          </div>
        </div>
      )}

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        multiple
        className="hidden"
        onChange={(e) => handleFiles(e.target.files)}
      />
    </div>
  );
}
