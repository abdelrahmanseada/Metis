"use client";

import React, { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import type { ProjectImage } from "@/data/projects";

export function ProjectGallery({ images }: { images: ProjectImage[] }) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActiveIndex(null);
      } else if (event.key === "ArrowRight") {
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % images.length
        );
      } else if (event.key === "ArrowLeft") {
        setActiveIndex((prev) =>
          prev === null ? null : (prev - 1 + images.length) % images.length
        );
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [activeIndex, images.length]);

  const activeImage = activeIndex !== null ? images[activeIndex] : null;

  return (
    <div>
      <div
        className={`grid gap-5 sm:grid-cols-2 ${
          images.length >= 3 ? "lg:grid-cols-3" : ""
        }`}
      >
        {images.map((image, index) => (
          <button
            key={`${image.src}-${index}`}
            type="button"
            onClick={() => setActiveIndex(index)}
            className="group overflow-hidden rounded-xl border border-line bg-surface text-left transition-all duration-200 hover:border-line-strong"
            aria-label={`Open gallery image ${index + 1}: ${image.caption}`}
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-line bg-surface-subtle">
              <img
                src={image.src}
                alt={image.alt}
                className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                loading="lazy"
              />
              <span className="absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#07111F]/80 text-white opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                <Expand className="h-4 w-4" aria-hidden="true" />
              </span>
            </div>
            <p className="p-3.5 text-xs leading-relaxed text-ink-muted">
              {image.caption}
            </p>
          </button>
        ))}
      </div>

      {activeImage && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Image viewer: ${activeImage.caption}`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#07111F]/90 p-4 backdrop-blur-sm sm:p-8"
          onClick={() => setActiveIndex(null)}
        >
          <div
            className="relative w-full max-w-5xl overflow-hidden rounded-2xl border border-[#26436A] bg-[#0B1B33] shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#1E324F] px-5 py-3.5">
              <p className="font-mono text-xs text-[#9FB0C7]">
                Image {activeIndex + 1} of {images.length}
              </p>
              <button
                type="button"
                onClick={() => setActiveIndex(null)}
                aria-label="Close image viewer"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#26436A] text-[#F1F4F8] transition-colors hover:border-[#2EC4B6] hover:text-[#2EC4B6]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="relative bg-[#07111F]">
              <img
                src={activeImage.src}
                alt={activeImage.alt}
                className="max-h-[70vh] w-full object-contain"
              />
              {images.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveIndex(
                        (activeIndex - 1 + images.length) % images.length
                      )
                    }
                    aria-label="Previous image"
                    className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-[#07111F]/80 text-white transition-colors hover:border-[#2EC4B6] hover:text-[#2EC4B6]"
                  >
                    <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveIndex((activeIndex + 1) % images.length)
                    }
                    aria-label="Next image"
                    className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-[#07111F]/80 text-white transition-colors hover:border-[#2EC4B6] hover:text-[#2EC4B6]"
                  >
                    <ChevronRight className="h-5 w-5" aria-hidden="true" />
                  </button>
                </>
              )}
            </div>

            <div className="border-t border-[#1E324F] px-5 py-4">
              <p className="text-sm text-[#F1F4F8]">{activeImage.caption}</p>
              <p className="mt-1 text-xs text-[#9FB0C7]">{activeImage.alt}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
