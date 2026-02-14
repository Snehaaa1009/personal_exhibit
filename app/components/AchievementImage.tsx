"use client";

import { useState } from "react";

export function AchievementImage({ src, alt }: { src: string; alt: string }) {
  const [imageError, setImageError] = useState(false);

  if (imageError) {
    return (
      <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-[#f5e7d4] to-[#e4d1bc]">
        <div className="text-center">
          <div className="mb-2 text-4xl">🏆</div>
          <p className="text-xs font-medium uppercase tracking-wider text-[rgba(87,70,52,0.6)]">
            Achievement Photo
          </p>
        </div>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className="h-full w-full object-cover"
      onError={() => setImageError(true)}
    />
  );
}
