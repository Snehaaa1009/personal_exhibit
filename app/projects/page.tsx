import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Projects · Portfolio",
};

export default function ProjectsPage() {
  return (
    <main className="flex min-h-screen items-center justify-center px-6 py-16">
      <section className="mx-auto w-full max-w-5xl rounded-3xl bg-[#f9f0e4]/90 p-8 shadow-[0_22px_70px_rgba(93,70,45,0.28)] backdrop-blur-sm sm:p-12">
        <p className="mb-3 text-[11px] font-medium uppercase tracking-[0.32em] text-[#b7655d]">
          Selected Work
        </p>
        <h1 className="mb-4 font-serif text-3xl tracking-[0.16em] text-[#262220] sm:text-4xl">
          Projects
        </h1>
        <p className="mb-10 max-w-2xl text-sm text-[rgba(71,58,45,0.8)] sm:text-[0.95rem]">
          Curated case studies of products, systems, and experiments — what I built, how I approached it, and the impact it had.
        </p>
        
        <div className="space-y-8">
          {/* AI-Powered CRM Lead Platform */}
          <div className="group overflow-hidden rounded-2xl border border-[#e4d1bc] bg-[#fbf4ea] shadow-[0_8px_24px_rgba(93,70,45,0.12)] transition-shadow hover:shadow-[0_12px_32px_rgba(93,70,45,0.18)]">
            <div className="grid gap-6 md:grid-cols-[1fr,1.2fr]">
              <div className="relative aspect-video overflow-hidden bg-gradient-to-br from-[#f5e7d4] to-[#e4d1bc] md:aspect-auto md:h-full">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="mb-2 text-4xl">🤖</div>
                    <p className="text-xs font-medium uppercase tracking-wider text-[rgba(87,70,52,0.6)]">
                      AI CRM Platform
                    </p>
                  </div>
                </div>
                {/* Placeholder for project image - replace with actual image */}
                {/* <Image
                  src="/projects/ai-crm-lead-scoring.jpg"
                  alt="AI-Powered CRM Lead Platform"
                  fill
                  className="object-cover"
                /> */}
              </div>
              <div className="flex flex-col justify-between p-6">
                <div>
                  <div className="mb-2 flex items-start justify-between gap-3">
                    <h2 className="font-serif text-2xl text-[#2b2118]">
                      AI-Powered CRM Lead Platform
                    </h2>
                    <Link
                      href="https://github.com/Snehaaa1009/ai-crm-lead-scoring"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-shrink-0 text-[#b7655d] transition-colors hover:text-[#9a5249]"
                      aria-label="View on GitHub"
                    >
                      <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                      </svg>
                    </Link>
                  </div>
                  <p className="mb-3 text-xs uppercase tracking-[0.22em] text-[rgba(120,92,63,0.85)]">
                    Dec 2025 – Jan 2026 · Python · FastAPI · XGBoost · SHAP · Docker
                  </p>
                  <p className="text-sm leading-relaxed text-[rgba(71,58,45,0.85)]">
                    Built a production-grade ML system delivering real-time, explainable lead scoring through scalable REST APIs. Integrated XGBoost models with SHAP explanations for interpretability, containerized with Docker for reliable deployment.
                  </p>
                </div>
                <Link
                  href="https://github.com/Snehaaa1009/ai-crm-lead-scoring"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.16em] text-[#b7655d] transition-colors hover:text-[#9a5249]"
                >
                  View Repository
                  <svg className="h-3 w-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </Link>
              </div>
            </div>
          </div>

          {/* Pneumonia Detection */}
          <div className="group overflow-hidden rounded-2xl border border-[#e4d1bc] bg-[#fbf4ea] shadow-[0_8px_24px_rgba(93,70,45,0.12)] transition-shadow hover:shadow-[0_12px_32px_rgba(93,70,45,0.18)]">
            <div className="grid gap-6 md:grid-cols-[1fr,1.2fr]">
              <div className="relative aspect-video overflow-hidden bg-gradient-to-br from-[#f5e7d4] to-[#e4d1bc] md:aspect-auto md:h-full">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="mb-2 text-4xl">🫁</div>
                    <p className="text-xs font-medium uppercase tracking-wider text-[rgba(87,70,52,0.6)]">
                      Medical AI
                    </p>
                  </div>
                </div>
                {/* Placeholder for project image */}
                {/* <Image
                  src="/projects/pneumonia-detection.jpg"
                  alt="Pneumonia Detection"
                  fill
                  className="object-cover"
                /> */}
              </div>
              <div className="flex flex-col justify-between p-6">
                <div>
                  <div className="mb-2 flex items-start justify-between gap-3">
                    <h2 className="font-serif text-2xl text-[#2b2118]">
                      Pneumonia Detection
                    </h2>
                    <Link
                      href="https://github.com/Snehaaa1009/Pneumonia_Detection"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-shrink-0 text-[#b7655d] transition-colors hover:text-[#9a5249]"
                      aria-label="View on GitHub"
                    >
                      <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                      </svg>
                    </Link>
                  </div>
                  <p className="mb-3 text-xs uppercase tracking-[0.22em] text-[rgba(120,92,63,0.85)]">
                    Python · TensorFlow · Keras · CNN · VGG16 · ResNet50V2
                  </p>
                  <p className="mb-3 text-sm leading-relaxed text-[rgba(71,58,45,0.85)]">
                    Built an automated deep learning pipeline for pneumonia detection from chest X-ray images using a dataset of 5,863 labeled images. Explored and compared multiple architectures including a custom Convolutional Neural Network, VGG16, and ResNet50V2.
                  </p>
                  <div className="mb-3 rounded-lg bg-[#f5e7d4]/50 p-3 text-xs text-[rgba(71,58,45,0.85)]">
                    <p className="mb-1 font-medium text-[rgba(87,70,52,0.9)]">Model Performance:</p>
                    <ul className="space-y-1 pl-4">
                      <li>• <span className="font-medium">ResNet50V2:</span> 87.98% accuracy, 0.89 precision, 0.88 recall, 0.88 F1-score</li>
                      <li>• <span className="font-medium">Custom CNN:</span> 74.52% accuracy, 0.78 precision, 0.79 recall, 0.74 F1-score</li>
                      <li>• <span className="font-medium">VGG16:</span> 72.28% accuracy, 0.76 precision, 0.77 recall, 0.72 F1-score</li>
                    </ul>
                  </div>
                  <p className="text-sm leading-relaxed text-[rgba(71,58,45,0.85)]">
                    Implemented data preprocessing, augmentation, and comprehensive evaluation with accuracy, precision, recall, F1-score, and confusion matrices. Included an IEEE-format research report documenting methodology, results, and future work.
                  </p>
                </div>
                <Link
                  href="https://github.com/Snehaaa1009/Pneumonia_Detection"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.16em] text-[#b7655d] transition-colors hover:text-[#9a5249]"
                >
                  View Repository
                  <svg className="h-3 w-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </Link>
              </div>
            </div>
          </div>

          {/* Pascal Compiler */}
          <div className="group overflow-hidden rounded-2xl border border-[#e4d1bc] bg-[#fbf4ea] shadow-[0_8px_24px_rgba(93,70,45,0.12)] transition-shadow hover:shadow-[0_12px_32px_rgba(93,70,45,0.18)]">
            <div className="grid gap-6 md:grid-cols-[1fr,1.2fr]">
              <div className="relative aspect-video overflow-hidden bg-gradient-to-br from-[#f5e7d4] to-[#e4d1bc] md:aspect-auto md:h-full">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="mb-2 text-4xl">⚙️</div>
                    <p className="text-xs font-medium uppercase tracking-wider text-[rgba(87,70,52,0.6)]">
                      Compiler System
                    </p>
                  </div>
                </div>
                {/* Placeholder for project image */}
                {/* <Image
                  src="/projects/pascal-compiler.jpg"
                  alt="Pascal Compiler"
                  fill
                  className="object-cover"
                /> */}
              </div>
              <div className="flex flex-col justify-between p-6">
                <div>
                  <div className="mb-2 flex items-start justify-between gap-3">
                    <h2 className="font-serif text-2xl text-[#2b2118]">
                      Pascal Compiler
                    </h2>
                    <Link
                      href="https://github.com/Snehaaa1009/Pascal-LLVM-Compiler"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-shrink-0 text-[#b7655d] transition-colors hover:text-[#9a5249]"
                      aria-label="View on GitHub"
                    >
                      <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                      </svg>
                    </Link>
                  </div>
                  <p className="mb-3 text-xs uppercase tracking-[0.22em] text-[rgba(120,92,63,0.85)]">
                    Jan 2025 – Apr 2025 · C++ · LLVM
                  </p>
                  <p className="text-sm leading-relaxed text-[rgba(71,58,45,0.85)]">
                    Implemented a compiler and optimization pipeline in C++ using LLVM, focusing on low-level performance, memory management, and execution efficiency. Achieved ~30% runtime improvement across 100+ test programs through advanced optimization techniques.
                  </p>
                </div>
                <Link
                  href="https://github.com/Snehaaa1009/Pascal-LLVM-Compiler"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.16em] text-[#b7655d] transition-colors hover:text-[#9a5249]"
                >
                  View Repository
                  <svg className="h-3 w-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </Link>
              </div>
            </div>
          </div>

          {/* Secure Notes API */}
          <div className="group overflow-hidden rounded-2xl border border-[#e4d1bc] bg-[#fbf4ea] shadow-[0_8px_24px_rgba(93,70,45,0.12)] transition-shadow hover:shadow-[0_12px_32px_rgba(93,70,45,0.18)]">
            <div className="grid gap-6 md:grid-cols-[1fr,1.2fr]">
              <div className="relative aspect-video overflow-hidden bg-gradient-to-br from-[#f5e7d4] to-[#e4d1bc] md:aspect-auto md:h-full">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="mb-2 text-4xl">🔒</div>
                    <p className="text-xs font-medium uppercase tracking-wider text-[rgba(87,70,52,0.6)]">
                      Secure API
                    </p>
                  </div>
                </div>
                {/* Placeholder for project image */}
                {/* <Image
                  src="/projects/secure-notes-api.jpg"
                  alt="Notify – Secure Notes API"
                  fill
                  className="object-cover"
                /> */}
              </div>
              <div className="flex flex-col justify-between p-6">
                <div>
                  <div className="mb-2 flex items-start justify-between gap-3">
                    <h2 className="font-serif text-2xl text-[#2b2118]">
                      Notify – Secure Notes API
                    </h2>
                    <Link
                      href="https://github.com/Snehaaa1009/Secure_notes_API"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-shrink-0 text-[#b7655d] transition-colors hover:text-[#9a5249]"
                      aria-label="View on GitHub"
                    >
                      <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                      </svg>
                    </Link>
                  </div>
                  <p className="mb-3 text-xs uppercase tracking-[0.22em] text-[rgba(120,92,63,0.85)]">
                    FastAPI · PostgreSQL · JWT · Docker
                  </p>
                  <p className="text-sm leading-relaxed text-[rgba(71,58,45,0.85)]">
                    Built a secure, production-ready REST API implementing JWT-based authentication, encrypted password storage, and Dockerized deployment for reliable and scalable backend services.
                  </p>
                </div>
                <Link
                  href="https://github.com/Snehaaa1009/Secure_notes_API"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.16em] text-[#b7655d] transition-colors hover:text-[#9a5249]"
                >
                  View Repository
                  <svg className="h-3 w-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

