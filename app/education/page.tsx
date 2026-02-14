import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Education · Portfolio",
};

export default function EducationPage() {
  return (
    <main className="flex min-h-screen items-center justify-center px-6 py-16">
      <section className="mx-auto w-full max-w-4xl rounded-3xl bg-[#f9f0e4]/90 p-8 shadow-[0_22px_70px_rgba(93,70,45,0.28)] backdrop-blur-sm sm:p-12">
        <p className="mb-3 text-[11px] font-medium uppercase tracking-[0.32em] text-[#b7655d]">
          Academic Journey
        </p>
        <h1 className="mb-4 font-serif text-3xl tracking-[0.16em] text-[#262220] sm:text-4xl">
          Education
        </h1>
        <p className="mb-8 max-w-2xl text-sm text-[rgba(71,58,45,0.8)] sm:text-[0.95rem]">
          Academic foundations that have shaped my understanding of computer science, engineering, and data systems.
        </p>
        <div className="space-y-6">
          <div className="rounded-2xl border border-[#e4d1bc] bg-[#fbf4ea] p-6 text-left shadow-[0_8px_24px_rgba(93,70,45,0.12)]">
            <div className="mb-3 flex items-start justify-between gap-3">
              <div>
                <h2 className="mb-1 font-serif text-2xl text-[#2b2118]">
                  Master of Science in Computer Science
                </h2>
                <p className="mb-2 text-sm font-medium text-[rgba(87,70,52,0.9)]">
                  University of Florida · Gainesville, FL
                </p>
              </div>
              <span className="flex-shrink-0 text-2xl">🎓</span>
            </div>
            <p className="mb-3 text-[11px] uppercase tracking-[0.22em] text-[rgba(120,92,63,0.8)]">
              In Progress / Completed
            </p>
            <p className="text-sm leading-relaxed text-[rgba(71,58,45,0.85)]">
              Advanced studies in computer science focusing on software engineering, data systems, artificial intelligence, and machine learning. Specialized coursework in distributed systems, database management, and cloud computing.
            </p>
          </div>

          <div className="rounded-2xl border border-[#e4d1bc] bg-[#fbf4ea] p-6 text-left shadow-[0_8px_24px_rgba(93,70,45,0.12)]">
            <div className="mb-3 flex items-start justify-between gap-3">
              <div>
                <h2 className="mb-1 font-serif text-2xl text-[#2b2118]">
                  Bachelor of Science in Computer Science Engineering
                </h2>
                <p className="mb-2 text-sm font-medium text-[rgba(87,70,52,0.9)]">
                  VIT-AP University · Andhra Pradesh, India
                </p>
              </div>
              <span className="flex-shrink-0 text-2xl">🎓</span>
            </div>
            <p className="mb-3 text-[11px] uppercase tracking-[0.22em] text-[rgba(120,92,63,0.8)]">
              Completed
            </p>
            <p className="text-sm leading-relaxed text-[rgba(71,58,45,0.85)]">
              Comprehensive undergraduate program covering computer science fundamentals, software engineering, data structures, algorithms, and database systems. Achieved top ranker position in a cohort of 2,000 students for 3 consecutive times, demonstrating consistent academic excellence.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
