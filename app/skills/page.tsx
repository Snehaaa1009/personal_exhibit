import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Skills · Portfolio",
};

export default function SkillsPage() {
  return (
    <main className="flex min-h-screen items-center justify-center px-6 py-16">
      <section className="mx-auto w-full max-w-5xl rounded-3xl bg-[#f9f0e4]/90 p-8 shadow-[0_22px_70px_rgba(93,70,45,0.28)] backdrop-blur-sm sm:p-12">
        <p className="mb-3 text-[11px] font-medium uppercase tracking-[0.32em] text-[#b7655d]">
          Craft & Practice
        </p>
        <h1 className="mb-4 font-serif text-3xl tracking-[0.16em] text-[#262220] sm:text-4xl">
          Skills
        </h1>
        <p className="mb-8 max-w-3xl text-sm text-[rgba(71,58,45,0.8)] sm:text-[0.95rem]">
          A snapshot of the languages, frameworks, and disciplines I reach for most
          often — from building production systems to shaping data and ML workflows.
        </p>

        <div className="grid gap-6 md:grid-cols-2">
          {/* Engineering & Development */}
          <div className="rounded-2xl border border-[#e4d1bc] bg-[#fbf4ea] p-5 text-left">
            <h2 className="mb-2 font-serif text-lg text-[#2b2118]">
              Engineering &amp; Development
            </h2>
            <ul className="space-y-1 text-sm text-[rgba(71,58,45,0.85)]">
              <li>
                <span className="font-semibold">Languages</span>: Java,TypeScript, JavaScript, Python, C++, C#
              </li>
              <li>
                <span className="font-semibold">Web &amp; APIs</span>: React, Next.js, Node.js, Express, REST APIs, microservices architecture
              </li>
              <li>
                <span className="font-semibold">Backend Frameworks</span>: .NET, FastAPI, Django
              </li>
              <li>
                <span className="font-semibold">Databases</span>: SQL, PostgreSQL, MySQL
              </li>
            </ul>
          </div>

          {/* Data & Analytics */}
          <div className="rounded-2xl border border-[#e4d1bc] bg-[#fbf4ea] p-5 text-left">
            <h2 className="mb-2 font-serif text-lg text-[#2b2118]">
              Data &amp; Analytics
            </h2>
            <ul className="space-y-1 text-sm text-[rgba(71,58,45,0.85)]">
              <li>
                <span className="font-semibold">SQL</span>: advanced queries, joins, window functions
              </li>
              <li>
                <span className="font-semibold">Python Data Stack</span>: Pandas, NumPy
              </li>
              <li>
                <span className="font-semibold">BI Tools</span>: Power BI, Tableau, Looker
              </li>
              <li>
                <span className="font-semibold">Data Ops</span>: data cleaning, validation, deduplication, ETL pipeline design
              </li>
              <li>
                <span className="font-semibold">Warehouse</span>: Snowflake, BigQuery
              </li>
            </ul>
          </div>

          {/* Data Engineering */}
          <div className="rounded-2xl border border-[#e4d1bc] bg-[#fbf4ea] p-5 text-left">
            <h2 className="mb-2 font-serif text-lg text-[#2b2118]">
              Data Engineering
            </h2>
            <ul className="space-y-1 text-sm text-[rgba(71,58,45,0.85)]">
              <li>Data modeling &amp; schema design</li>
              <li>Workflow orchestration &amp; automation</li>
              <li>Batch &amp; real-time data processing</li>
              <li>API integrations &amp; ingestion</li>
              <li>Database optimization &amp; query tuning</li>
              <li>Cloud-native data pipelines</li>
            </ul>
          </div>

          {/* Artificial Intelligence & ML */}
          <div className="rounded-2xl border border-[#e4d1bc] bg-[#fbf4ea] p-5 text-left">
            <h2 className="mb-2 font-serif text-lg text-[#2b2118]">
              Artificial Intelligence &amp; ML
            </h2>
            <ul className="space-y-1 text-sm text-[rgba(71,58,45,0.85)]">
              <li>
                <span className="font-semibold">Frameworks</span>: TensorFlow, PyTorch, scikit-learn, XGBoost
              </li>
              <li>
                <span className="font-semibold">Techniques</span>: model evaluation, feature engineering, experimentation
              </li>
              <li>
                <span className="font-semibold">Domains</span>: NLP, tabular ML, classification &amp; regression
              </li>
              <li>
                <span className="font-semibold">LLMs</span>: prompt engineering and AI-assisted tooling for development
              </li>
            </ul>
          </div>

          {/* DevOps & Cloud */}
          <div className="rounded-2xl border border-[#e4d1bc] bg-[#fbf4ea] p-5 text-left md:col-span-2">
            <h2 className="mb-2 font-serif text-lg text-[#2b2118]">
              DevOps &amp; Cloud
            </h2>
            <ul className="space-y-1 text-sm text-[rgba(71,58,45,0.85)] md:grid md:grid-cols-2 md:gap-x-6 md:space-y-0">
              <li>Docker &amp; Kubernetes</li>
              <li>GitHub Actions &amp; CI/CD workflows</li>
              <li>AWS basics (S3, EC2, Lambda)</li>
              <li>Linux, shell, and environment management</li>
            </ul>
          </div>
        </div>
      </section>
    </main>
  );
}

