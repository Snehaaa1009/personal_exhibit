 "use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { FramedImage } from "./FramedImage";

export function HeroSection() {
  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.9, ease: "easeOut" }}
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[radial-gradient(circle_at_top,_#fdf7ee,transparent_60%),linear-gradient(to_bottom,_#f7eee2,_#e9d6c3)] px-5 py-10 sm:px-8"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_10%_0%,rgba(255,255,255,0.7),transparent_55%),radial-gradient(circle_at_90%_0%,rgba(244,218,194,0.65),transparent_60%),radial-gradient(circle_at_50%_120%,rgba(191,151,104,0.45),transparent_75%)] opacity-80 mix-blend-soft-light" />

      <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-col items-center text-center">
        <div className="mb-3 text-[11px] font-medium tracking-[0.32em] text-[#b7655d] sm:text-[12px]">
          PERSONAL EXHIBITION
        </div>

        <h1 className="mb-3 max-w-3xl font-serif text-[2.4rem] leading-tight tracking-[0.12em] text-[#262220] sm:text-[3rem] sm:leading-[1.1] md:text-[3.4rem]">
          SNEHA EDUPUGANTI
        </h1>

        <div className="mb-6 text-[11px] font-medium uppercase tracking-[0.32em] text-[rgba(111,89,66,0.9)] sm:text-xs">
          SOFTWARE ENGINEER · DATA ENGINEER · AI ENTHUSIAST
        </div>

        <p className="mb-10 max-w-xl font-sans text-sm text-[rgba(71,58,45,0.78)] sm:text-[0.9rem]">
        A collection of scalable systems, intelligent architectures, and data-driven explorations —
        work shaped at the intersection of engineering, insight, and intention.
        </p>

        <div className="relative mb-9 w-full">
          <FramedImage src="/images/professional-photo.jpg" alt="Sneha Edupuganti - Software Engineer, Data Engineer, and AI Enthusiast" />
        </div>

        <div className="mb-4 font-serif text-xs italic text-[rgba(60,47,36,0.88)] sm:text-sm">
          “A portfolio of quietly opinionated, carefully considered work.”
        </div>

        <div className="mb-9 text-[9px] font-medium tracking-[0.26em] text-[rgba(111,89,66,0.85)] sm:text-[10px]">
          AVAILABLE FOR SELECT COLLABORATIONS · VIEW SELECTED WORK
        </div>

        <nav className="mt-6 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-[10px] font-medium tracking-[0.22em] text-[rgba(102,80,58,0.9)] sm:text-[11px]">
          <Link href="/projects" className="uppercase hover:text-[#b26c3a]">
            Projects
          </Link>
          <span className="text-[rgba(140,115,90,0.5)]">·</span>
          <Link href="/skills" className="uppercase hover:text-[#b26c3a]">
            Skills
          </Link>
          <span className="text-[rgba(140,115,90,0.5)]">·</span>
          <Link href="/experience" className="uppercase hover:text-[#b26c3a]">
            Experience
          </Link>
          <span className="text-[rgba(140,115,90,0.5)]">·</span>
          <Link href="/extracurriculars" className="uppercase hover:text-[#b26c3a]">
            Extra Curriculars
          </Link>
          <span className="text-[rgba(140,115,90,0.5)]">·</span>
          <Link href="/certifications" className="uppercase hover:text-[#b26c3a]">
            Certifications
          </Link>
          <span className="text-[rgba(140,115,90,0.5)]">·</span>
          <Link href="/achievements" className="uppercase hover:text-[#b26c3a]">
            Achievements
          </Link>
          <span className="text-[rgba(140,115,90,0.5)]">·</span>
          <Link href="/education" className="uppercase hover:text-[#b26c3a]">
            Education
          </Link>
          <span className="text-[rgba(140,115,90,0.5)]">·</span>
          <Link href="/contact" className="uppercase hover:text-[#b26c3a]">
            Contact
          </Link>
        </nav>
      </div>
    </motion.main>
  );
}

