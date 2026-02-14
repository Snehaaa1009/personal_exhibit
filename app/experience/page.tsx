import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Experience · Portfolio",
};

export default function ExperiencePage() {
  return (
    <main className="flex min-h-screen items-center justify-center px-6 py-16">
      <section className="mx-auto w-full max-w-4xl rounded-3xl bg-[#f9f0e4]/90 p-8 shadow-[0_22px_70px_rgba(93,70,45,0.28)] backdrop-blur-sm sm:p-12">
        <p className="mb-3 text-[11px] font-medium uppercase tracking-[0.32em] text-[#b7655d]">
          Work in Practice
        </p>
        <h1 className="mb-4 font-serif text-3xl tracking-[0.16em] text-[#262220] sm:text-4xl">
          Experience
        </h1>
        <p className="mb-8 max-w-2xl text-sm text-[rgba(71,58,45,0.8)] sm:text-[0.95rem]">
          Roles, environments, and teams that have shaped how I think and build.
        </p>
        <div className="space-y-6">
          <div className="rounded-2xl border border-[#e4d1bc] bg-[#fbf4ea] p-6 text-left shadow-[0_8px_24px_rgba(93,70,45,0.12)]">
            <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="font-serif text-xl text-[#2b2118]">
                Software Engineer
              </h2>
              <span className="text-[11px] uppercase tracking-[0.22em] text-[rgba(120,92,63,0.8)]">
                Sep 2025 – Present
              </span>
            </div>
            <p className="mb-3 text-sm font-medium text-[rgba(87,70,52,0.9)]">
              University of Florida – George A. Smathers Libraries · Gainesville, FL
            </p>
            <p className="text-sm leading-relaxed text-[rgba(71,58,45,0.85)]">
              Design and operate production backend services and data pipelines in Python (FastAPI/Django) on Linux, powering analytics platforms used by internal and external stakeholders. Integrate REST APIs with React dashboards on Snowflake-backed data, build automated ETL pipelines with monitoring, and leverage AI-assisted tooling to improve development velocity and platform reliability.
            </p>
          </div>

          <div className="rounded-2xl border border-[#e4d1bc] bg-[#fbf4ea] p-6 text-left shadow-[0_8px_24px_rgba(93,70,45,0.12)]">
            <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="font-serif text-xl text-[#2b2118]">
                Finance Data Assistant
              </h2>
              <span className="text-[11px] uppercase tracking-[0.22em] text-[rgba(120,92,63,0.8)]">
                Apr 2025 – Feb 2026
              </span>
            </div>
            <p className="mb-3 text-sm font-medium text-[rgba(87,70,52,0.9)]">
              Lastinger Center for Learning, University of Florida · Gainesville, FL
            </p>
            <p className="text-sm leading-relaxed text-[rgba(71,58,45,0.85)]">
              Analyzed payroll, budget, and operational datasets using SQL and Excel to support internal reporting, compliance, and decision-making. Performed data validation and reconciliation, and worked with program managers to deliver ad-hoc analyses supporting workforce development initiatives.
            </p>
          </div>

          <div className="rounded-2xl border border-[#e4d1bc] bg-[#fbf4ea] p-6 text-left shadow-[0_8px_24px_rgba(93,70,45,0.12)]">
            <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="font-serif text-xl text-[#2b2118]">
                Software Engineer
              </h2>
              <span className="text-[11px] uppercase tracking-[0.22em] text-[rgba(120,92,63,0.8)]">
                Aug 2024 – Aug 2025
              </span>
            </div>
            <p className="mb-3 text-sm font-medium text-[rgba(87,70,52,0.9)]">
              University of Florida · Gainesville, FL
            </p>
            <p className="text-sm leading-relaxed text-[rgba(71,58,45,0.85)]">
              Designed and developed high-performance backend services using C# and ASP.NET Core, building scalable RESTful APIs and optimizing PostgreSQL database interactions to reduce latency by 67% and improve throughput by 180%. Implemented asynchronous processing, dependency injection, and layered architecture patterns, and built distributed microservices with Docker and Kubernetes for horizontal scaling and zero-downtime deployments.
            </p>
          </div>

          <div className="rounded-2xl border border-[#e4d1bc] bg-[#fbf4ea] p-6 text-left shadow-[0_8px_24px_rgba(93,70,45,0.12)]">
            <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="font-serif text-xl text-[#2b2118]">
                Software Engineering Intern
              </h2>
              <span className="text-[11px] uppercase tracking-[0.22em] text-[rgba(120,92,63,0.8)]">
                Jan 2024 – Apr 2024
              </span>
            </div>
            <p className="mb-3 text-sm font-medium text-[rgba(87,70,52,0.9)]">
              Aidoos Technologies · Bangalore, India
            </p>
            <p className="text-sm leading-relaxed text-[rgba(71,58,45,0.85)]">
              Developed backend services in Python and Node.js, exposing REST APIs backed by PostgreSQL for healthcare product features. Troubleshot production issues, automated build and deployment workflows using GitHub Actions, and collaborated with cross-functional teams in a fast-paced Agile environment.
            </p>
          </div>

          <div className="rounded-2xl border border-[#e4d1bc] bg-[#fbf4ea] p-6 text-left shadow-[0_8px_24px_rgba(93,70,45,0.12)]">
            <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="font-serif text-xl text-[#2b2118]">
                Data Analyst Intern
              </h2>
              <span className="text-[11px] uppercase tracking-[0.22em] text-[rgba(120,92,63,0.8)]">
                Aug 2023 – Nov 2023
              </span>
            </div>
            <p className="mb-3 text-sm font-medium text-[rgba(87,70,52,0.9)]">
              Nuevera Infotech · Remote
            </p>
            <p className="text-sm leading-relaxed text-[rgba(71,58,45,0.85)]">
              Analyzed and transformed large customer datasets (10M+ records) using Python and SQL to support enterprise analytics and reporting use cases. Performed data profiling, validation, and built automated reconciliation scripts to identify data inconsistencies, reducing downstream data quality issues by 25%.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}

