import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Extra Curriculars · Portfolio",
};

export default function ExtracurricularsPage() {
  return (
    <main className="flex min-h-screen items-center justify-center px-6 py-16">
      <section className="mx-auto w-full max-w-4xl rounded-3xl bg-[#f9f0e4]/90 p-8 shadow-[0_22px_70px_rgba(93,70,45,0.28)] backdrop-blur-sm sm:p-12">
        <p className="mb-3 text-[11px] font-medium uppercase tracking-[0.32em] text-[#b7655d]">
          Beyond the Page
        </p>
        <h1 className="mb-4 font-serif text-3xl tracking-[0.16em] text-[#262220] sm:text-4xl">
          Extra Curriculars
        </h1>
        <p className="mb-8 max-w-2xl text-sm text-[rgba(71,58,45,0.8)] sm:text-[0.95rem]">
          Communities, side projects, and initiatives that reflect how I learn, share, and create outside of formal roles.
        </p>
        <div className="space-y-5">
          {/* Program Representative */}
          <div className="rounded-2xl border border-[#e4d1bc] bg-[#fbf4ea] p-6 text-left shadow-[0_4px_12px_rgba(93,70,45,0.08)]">
            <h2 className="mb-2 font-serif text-xl text-[#2b2118]">
              Program Representative
            </h2>
            <p className="mb-2 text-[11px] uppercase tracking-[0.22em] text-[rgba(120,92,63,0.8)]">
              VIT-AP University · Undergraduate Program
            </p>
            <p className="text-sm text-[rgba(71,58,45,0.85)]">
              Served as the elected Program Representative for a cohort of 1,200+ undergraduate students, acting as the primary liaison between students and faculty administration.
            </p>
          </div>

          {/* CTA Club Treasurer */}
          <div className="rounded-2xl border border-[#e4d1bc] bg-[#fbf4ea] p-6 text-left shadow-[0_4px_12px_rgba(93,70,45,0.08)]">
            <h2 className="mb-2 font-serif text-xl text-[#2b2118]">
              CTA Club Treasurer
            </h2>
            <p className="mb-2 text-[11px] uppercase tracking-[0.22em] text-[rgba(120,92,63,0.8)]">
              Competitive Technical Activities Club
            </p>
            <p className="text-sm text-[rgba(71,58,45,0.85)]">
              Managed club finances, budgeting for technical competitions, and coordinated funding for student participation in hackathons.
            </p>
          </div>

          {/* CSI Chapter Secretary */}
          <div className="rounded-2xl border border-[#e4d1bc] bg-[#fbf4ea] p-6 text-left shadow-[0_4px_12px_rgba(93,70,45,0.08)]">
            <h2 className="mb-2 font-serif text-xl text-[#2b2118]">
              CSI Chapter Secretary
            </h2>
            <p className="mb-2 text-[11px] uppercase tracking-[0.22em] text-[rgba(120,92,63,0.8)]">
              Computer Society of India
            </p>
            <p className="text-sm text-[rgba(71,58,45,0.85)]">
              Managed chapter communications, organized technical events, and maintained member records for the CSI student chapter.
            </p>
          </div>

          {/* Women in Computer Science Engineering */}
          <div className="rounded-2xl border border-[#e4d1bc] bg-[#fbf4ea] p-6 text-left shadow-[0_4px_12px_rgba(93,70,45,0.08)]">
            <h2 className="mb-2 font-serif text-xl text-[#2b2118]">
              Active Member
            </h2>
            <p className="mb-2 text-[11px] uppercase tracking-[0.22em] text-[rgba(120,92,63,0.8)]">
              Women in Computer Science Engineering Club · University of Florida
            </p>
            <p className="text-sm text-[rgba(71,58,45,0.85)]">
              Active member of the Women in Computer Science Engineering club at UF, participating in networking events, technical workshops, and initiatives supporting women in technology.
            </p>
          </div>

          {/* Event Staff Member */}
          <div className="rounded-2xl border border-[#e4d1bc] bg-[#fbf4ea] p-6 text-left shadow-[0_4px_12px_rgba(93,70,45,0.08)]">
            <h2 className="mb-2 font-serif text-xl text-[#2b2118]">
              Event Staff Member
            </h2>
            <p className="mb-2 text-[11px] uppercase tracking-[0.22em] text-[rgba(120,92,63,0.8)]">
              Stephen C. O'Connell Center · University of Florida
            </p>
            <p className="text-sm text-[rgba(71,58,45,0.85)]">
              Supporting event operations and guest services at the university's premier sports and entertainment venue.
            </p>
          </div>

          {/* Game Room Student Assistant */}
          <div className="rounded-2xl border border-[#e4d1bc] bg-[#fbf4ea] p-6 text-left shadow-[0_4px_12px_rgba(93,70,45,0.08)]">
            <h2 className="mb-2 font-serif text-xl text-[#2b2118]">
              Game Room Student Assistant
            </h2>
            <p className="mb-2 text-[11px] uppercase tracking-[0.22em] text-[rgba(120,92,63,0.8)]">
              University of Florida
            </p>
            <p className="text-sm text-[rgba(71,58,45,0.85)]">
              Managing recreational facilities and providing assistance to students in campus game room activities.
            </p>
          </div>

          {/* UF Bookstore Assistant */}
          <div className="rounded-2xl border border-[#e4d1bc] bg-[#fbf4ea] p-6 text-left shadow-[0_4px_12px_rgba(93,70,45,0.08)]">
            <h2 className="mb-2 font-serif text-xl text-[#2b2118]">
              UF Bookstore Assistant
            </h2>
            <p className="mb-2 text-[11px] uppercase tracking-[0.22em] text-[rgba(120,92,63,0.8)]">
              University of Florida
            </p>
            <p className="text-sm text-[rgba(71,58,45,0.85)]">
              Assisting students with textbook purchases, merchandise, and general bookstore operations.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}

