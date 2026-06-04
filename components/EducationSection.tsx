"use client";

import { Education } from "@/types";

function EducationCard({ edu, index }: { edu: Education; index: number }) {
  const colors = ["var(--comic-blue)", "var(--comic-red)", "var(--comic-light-blue)"];
  const bg = colors[index % colors.length];

  return (
    <div className="comic-panel comic-card-hover overflow-hidden" style={{ background: "white" }}>
      {/* Top accent bar */}
      <div className="h-3" style={{ background: bg }} />

      <div className="p-6 flex flex-col md:flex-row gap-4 items-start">
        {/* Graduation cap icon */}
        <div className="flex-shrink-0 w-16 h-16 comic-panel-sm flex items-center justify-center font-bangers text-3xl" style={{ background: bg, color: "var(--comic-yellow)" }}>
          🎓
        </div>

        <div className="flex-1">
          <div className="flex flex-col md:flex-row md:items-center gap-2 mb-2">
            <h3 className="font-bangers text-2xl md:text-3xl flex-1" style={{ color: bg }}>
              {edu.institution}
            </h3>
            <div className="comic-panel-sm px-3 py-1 font-bangers text-sm self-start" style={{ background: "var(--comic-yellow)", color: "var(--comic-black)" }}>
              {edu.period}
            </div>
          </div>

          <p className="font-bangers text-lg mb-3" style={{ color: "var(--comic-black)" }}>
            {edu.degree}
          </p>

          <div className="speech-bubble p-3">
            <p className="text-sm font-bold leading-relaxed" style={{ fontFamily: "'Comic Neue', cursive" }}>
              {edu.description}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function EducationSection({ education }: { education: Education[] }) {
  return (
    <section id="education" className="relative py-20 px-4 md:px-8" style={{ background: "var(--comic-yellow)" }}>
      <div className="absolute inset-0 halftone-blue opacity-30 pointer-events-none" />

      <div className="relative max-w-4xl mx-auto">
        {/* Section title */}
        <div className="flex items-center gap-4 mb-12">
          <div className="flex-1 h-1" style={{ background: "var(--comic-blue)" }} />
          <div className="comic-panel px-6 py-3" style={{ background: "var(--comic-blue)" }}>
            <h2 className="font-bangers text-4xl md:text-6xl text-white" style={{ WebkitTextStroke: "1.5px var(--comic-black)" }}>
              EDUCATION
            </h2>
          </div>
          <div className="flex-1 h-1" style={{ background: "var(--comic-blue)" }} />
        </div>

        {education.length === 0 ? (
          <div className="comic-panel p-10 text-center" style={{ background: "white" }}>
            <p className="font-bangers text-3xl" style={{ color: "var(--comic-red)" }}>NO EDUCATION YET!</p>
            <p className="mt-2 font-bold">Add some from the admin panel.</p>
          </div>
        ) : (
          <div className="flex flex-col gap-6">
            {education.map((edu, i) => (
              <EducationCard key={edu.id} edu={edu} index={i} />
            ))}
          </div>
        )}
      </div>

      {/* Footer bar */}
      <div className="mt-20 text-center">
        <div className="inline-block comic-panel px-8 py-4" style={{ background: "var(--comic-red)" }}>
          <p className="font-bangers text-2xl text-white tracking-widest">TO BE CONTINUED...</p>
        </div>
      </div>
    </section>
  );
}
