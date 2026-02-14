import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact · Portfolio",
};

export default function ContactPage() {
  return (
    <main className="flex min-h-screen items-center justify-center px-6 py-16">
      <section className="mx-auto w-full max-w-4xl rounded-3xl bg-[#f9f0e4]/90 p-8 shadow-[0_22px_70px_rgba(93,70,45,0.28)] backdrop-blur-sm sm:p-12">
        <p className="mb-3 text-[11px] font-medium uppercase tracking-[0.32em] text-[#b7655d]">
          Get in Touch
        </p>
        <h1 className="mb-4 font-serif text-3xl tracking-[0.16em] text-[#262220] sm:text-4xl">
          Contact
        </h1>
        <p className="mb-10 max-w-2xl text-sm text-[rgba(71,58,45,0.8)] sm:text-[0.95rem]">
          I'm always open to discussing new opportunities, collaborations, or interesting projects. Feel free to reach out.
        </p>
        
        <div className="space-y-6">
          <div className="rounded-2xl border border-[#e4d1bc] bg-[#fbf4ea] p-6 text-left shadow-[0_4px_12px_rgba(93,70,45,0.08)]">
            <div className="mb-3 flex items-start gap-4">
              <div className="flex-shrink-0 text-2xl">📧</div>
              <div>
                <h2 className="mb-1 font-serif text-xl text-[#2b2118]">
                  Email
                </h2>
                <a
                  href="mailto:sneha.10.sec@gmail.com"
                  className="text-sm text-[rgba(71,58,45,0.85)] transition-colors hover:text-[#b7655d]"
                >
                  sneha.10.sec@gmail.com
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
