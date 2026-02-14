import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Certifications · Portfolio",
};

export default function CertificationsPage() {
  return (
    <main className="flex min-h-screen items-center justify-center px-6 py-16">
      <section className="mx-auto w-full max-w-4xl rounded-3xl bg-[#f9f0e4]/90 p-8 shadow-[0_22px_70px_rgba(93,70,45,0.28)] backdrop-blur-sm sm:p-12">
        <p className="mb-3 text-[11px] font-medium uppercase tracking-[0.32em] text-[#b7655d]">
          Studies & Recognition
        </p>
        <h1 className="mb-4 font-serif text-3xl tracking-[0.16em] text-[#262220] sm:text-4xl">
          Certifications
        </h1>
        <p className="mb-8 max-w-2xl text-sm text-[rgba(71,58,45,0.8)] sm:text-[0.95rem]">
          Courses, certifications, and recognitions that formalize parts of my journey in cloud computing, data engineering, and AI.
        </p>
        <div className="space-y-5">
          {/* Microsoft Fabric Analytics Engineer */}
          <div className="rounded-2xl border border-[#e4d1bc] bg-[#fbf4ea] p-6 text-left shadow-[0_4px_12px_rgba(93,70,45,0.08)]">
            <div className="mb-2 flex items-start justify-between gap-3">
              <h2 className="font-serif text-xl text-[#2b2118]">
                Microsoft Certified: Fabric Analytics Engineer Associate
              </h2>
              <span className="flex-shrink-0 text-2xl">📊</span>
            </div>
            <p className="mb-2 text-[11px] uppercase tracking-[0.22em] text-[rgba(120,92,63,0.8)]">
              Earned: Dec 17, 2025 · Expires: Dec 17, 2026 · Microsoft
            </p>
            <p className="text-sm text-[rgba(71,58,45,0.85)]">
              Validates expertise in designing and implementing analytics solutions using Microsoft Fabric, including data integration, transformation, and visualization.
            </p>
          </div>

          {/* Oracle Generative AI */}
          <div className="rounded-2xl border border-[#e4d1bc] bg-[#fbf4ea] p-6 text-left shadow-[0_4px_12px_rgba(93,70,45,0.08)]">
            <div className="mb-2 flex items-start justify-between gap-3">
              <h2 className="font-serif text-xl text-[#2b2118]">
                Oracle Cloud Infrastructure 2025 Certified Generative AI Professional
              </h2>
              <span className="flex-shrink-0 text-2xl">🤖</span>
            </div>
            <p className="mb-2 text-[11px] uppercase tracking-[0.22em] text-[rgba(120,92,63,0.8)]">
              Issued: Oct 29, 2025 · Valid until: Oct 29, 2027 · Oracle University
            </p>
            <p className="text-sm text-[rgba(71,58,45,0.85)]">
              Recognizes proficiency in building and deploying generative AI solutions on Oracle Cloud Infrastructure, covering LLMs, prompt engineering, and AI application development.
            </p>
          </div>

          {/* NVIDIA Deep Learning */}
          <div className="rounded-2xl border border-[#e4d1bc] bg-[#fbf4ea] p-6 text-left shadow-[0_4px_12px_rgba(93,70,45,0.08)]">
            <div className="mb-2 flex items-start justify-between gap-3">
              <h2 className="font-serif text-xl text-[#2b2118]">
                Fundamentals of Deep Learning
              </h2>
              <span className="flex-shrink-0 text-2xl">🧠</span>
            </div>
            <p className="mb-2 text-[11px] uppercase tracking-[0.22em] text-[rgba(120,92,63,0.8)]">
              Issued: Jul 31, 2025 · NVIDIA
            </p>
            <p className="text-sm text-[rgba(71,58,45,0.85)]">
              Demonstrates competence in deep learning fundamentals, neural network architectures, and GPU-accelerated training using NVIDIA technologies.
            </p>
          </div>

          {/* Azure Developer Associate */}
          <div className="rounded-2xl border border-[#e4d1bc] bg-[#fbf4ea] p-6 text-left shadow-[0_4px_12px_rgba(93,70,45,0.08)]">
            <div className="mb-2 flex items-start justify-between gap-3">
              <h2 className="font-serif text-xl text-[#2b2118]">
                Microsoft Certified: Azure Developer Associate
              </h2>
              <span className="flex-shrink-0 text-2xl">☁️</span>
            </div>
            <p className="mb-2 text-[11px] uppercase tracking-[0.22em] text-[rgba(120,92,63,0.8)]">
              Earned: Jun 8, 2025 · Expires: Jun 9, 2026 · Microsoft
            </p>
            <p className="text-sm text-[rgba(71,58,45,0.85)]">
              Validates skills in designing, building, testing, and maintaining cloud applications and services on Microsoft Azure using various development tools and technologies.
            </p>
          </div>

          {/* Postman API Fundamentals */}
          <div className="rounded-2xl border border-[#e4d1bc] bg-[#fbf4ea] p-6 text-left shadow-[0_4px_12px_rgba(93,70,45,0.08)]">
            <div className="mb-2 flex items-start justify-between gap-3">
              <h2 className="font-serif text-xl text-[#2b2118]">
                Postman API Fundamentals Student Expert
              </h2>
              <span className="flex-shrink-0 text-2xl">🔌</span>
            </div>
            <p className="mb-2 text-[11px] uppercase tracking-[0.22em] text-[rgba(120,92,63,0.8)]">
              Issued: Jun 5, 2025 · Postman
            </p>
            <p className="text-sm text-[rgba(71,58,45,0.85)]">
              Proficient in consuming APIs using Postman, including making GET, POST, PATCH, and DELETE requests, working with query parameters, headers, response codes, and API key authorization.
            </p>
          </div>

          {/* Google Cloud Associate Cloud Engineer */}
          <div className="rounded-2xl border border-[#e4d1bc] bg-[#fbf4ea] p-6 text-left shadow-[0_4px_12px_rgba(93,70,45,0.08)]">
            <div className="mb-2 flex items-start justify-between gap-3">
              <h2 className="font-serif text-xl text-[#2b2118]">
                Google Cloud Certified Associate Cloud Engineer
              </h2>
              <span className="flex-shrink-0 text-2xl">🌐</span>
            </div>
            <p className="mb-2 text-[11px] uppercase tracking-[0.22em] text-[rgba(120,92,63,0.8)]">
              Issued: Jun 9, 2023 · Expires: Jun 9, 2026 · Google Cloud
            </p>
            <p className="text-sm text-[rgba(71,58,45,0.85)]">
              Demonstrates ability to deploy applications, monitor operations, and manage enterprise solutions on Google Cloud Platform using core infrastructure services.
            </p>
          </div>

          {/* Google Data Analytics Professional Certificate */}
          <div className="rounded-2xl border border-[#e4d1bc] bg-[#fbf4ea] p-6 text-left shadow-[0_4px_12px_rgba(93,70,45,0.08)]">
            <div className="mb-2 flex items-start justify-between gap-3">
              <h2 className="font-serif text-xl text-[#2b2118]">
                Google Data Analytics Professional Certificate
              </h2>
              <span className="flex-shrink-0 text-2xl">📈</span>
            </div>
            <p className="mb-2 text-[11px] uppercase tracking-[0.22em] text-[rgba(120,92,63,0.8)]">
              Completed: Aug 1, 2023 · Google & Coursera
            </p>
            <p className="text-sm text-[rgba(71,58,45,0.85)]">
              Comprehensive program covering data-driven decision making, data analysis tools and techniques, SQL, data visualization, and statistical analysis for business insights.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}

