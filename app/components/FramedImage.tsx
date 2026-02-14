"use client";

import Image, { type ImageProps } from "next/image";
import { motion } from "framer-motion";

type FramedImageProps = {
  src: ImageProps["src"];
  alt: string;
};

export function FramedImage({ src, alt }: FramedImageProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96, y: 12 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.9, ease: [0.21, 0.6, 0.24, 1] }}
      className="relative mx-auto w-full max-w-2xl sm:max-w-3xl"
    >
      <div className="relative mx-auto aspect-[3/2] w-full max-w-[600px] sm:max-w-[700px] rounded-[32px] bg-gradient-to-br from-[#f7dfb0] via-[#e4c187] to-[#b5853c] p-[6px] shadow-[0_26px_80px_rgba(129,92,40,0.45)]">
        <div className="relative h-full w-full overflow-hidden rounded-[26px] bg-[#f5e7d4]">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_0%_0%,rgba(255,255,255,0.75),transparent_58%),radial-gradient(circle_at_100%_0%,rgba(255,255,255,0.55),transparent_52%),radial-gradient(circle_at_50%_120%,rgba(199,167,114,0.3),transparent_70%)] mix-blend-soft-light opacity-70" />
          <Image
            src={src}
            alt={alt}
            fill
            sizes="(min-width: 1024px) 700px, (min-width: 640px) 600px, 90vw"
            className="object-contain object-center"
            priority
          />
        </div>
      </div>
    </motion.div>
  );
}

