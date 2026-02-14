import type { Metadata } from "next";
import { AchievementImage } from "../components/AchievementImage";

export const metadata: Metadata = {
  title: "Achievements · Portfolio",
};

export default function AchievementsPage() {
  return (
    <main className="flex min-h-screen items-center justify-center px-6 py-16">
      <section className="mx-auto w-full max-w-5xl rounded-3xl bg-[#f9f0e4]/90 p-8 shadow-[0_22px_70px_rgba(93,70,45,0.28)] backdrop-blur-sm sm:p-12">
        <p className="mb-3 text-[11px] font-medium uppercase tracking-[0.32em] text-[#b7655d]">
          Recognition & Excellence
        </p>
        <h1 className="mb-4 font-serif text-3xl tracking-[0.16em] text-[#262220] sm:text-4xl">
          Achievements
        </h1>
        <p className="mb-8 max-w-2xl text-sm text-[rgba(71,58,45,0.8)] sm:text-[0.95rem]">
          Notable accomplishments and recognitions that highlight academic excellence and dedication.
        </p>
        <div className="space-y-8">
          <div className="group overflow-hidden rounded-2xl border border-[#e4d1bc] bg-[#fbf4ea] shadow-[0_8px_24px_rgba(93,70,45,0.12)] transition-shadow hover:shadow-[0_12px_32px_rgba(93,70,45,0.18)]">
            <div className="grid gap-6 md:grid-cols-[1fr,1.2fr]">
              <div className="relative aspect-video overflow-hidden bg-gradient-to-br from-[#f5e7d4] to-[#e4d1bc] md:aspect-auto md:h-full">
                <AchievementImage
                  src="/achievements/top-ranker.jpg"
                  alt="Top Ranker Achievement - VIT-AP University Awards Ceremony"
                />
              </div>
              <div className="flex flex-col justify-between p-6">
                <div>
                  <div className="mb-2 flex items-start justify-between gap-3">
                    <h2 className="font-serif text-2xl text-[#2b2118]">
                      Top Ranker
                    </h2>
                    <span className="flex-shrink-0 text-2xl">🏆</span>
                  </div>
                  <p className="mb-3 text-[11px] uppercase tracking-[0.22em] text-[rgba(120,92,63,0.8)]">
                    VIT-AP University · Computer Science Engineering
                  </p>
                  <p className="text-sm leading-relaxed text-[rgba(71,58,45,0.85)]">
                    Secured top ranker position in a cohort of 2,000 students for 3 consecutive times during undergraduate degree in Computer Science Engineering, demonstrating consistent academic excellence and dedication to learning.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
