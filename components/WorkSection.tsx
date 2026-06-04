"use client";

import { Experience } from "@/types";

function ExperienceCard({ exp, index }: { exp: Experience; index: number }) {
  const isEven = index % 2 === 0;
  return (
    <div className={`flex flex-col md:flex-row gap-0 items-stretch ${isEven ? "" : "md:flex-row-reverse"}`}>
      {/* Panel connector dot */}
      <div className="hidden md:flex flex-col items-center" style={{ width: 48, flexShrink: 0 }}>
        <div className="flex-1 w-1" style={{ background: "var(--comic-black)" }} />
        <div className="w-6 h-6 rounded-full border-4 my-1 flex-shrink-0" style={{ borderColor: "var(--comic-black)", background: "var(--comic-yellow)" }} />
        <div className="flex-1 w-1" style={{ background: "var(--comic-black)" }} />
      </div>

      {/* Card */}
      <div className="flex-1 comic-panel comic-card-hover mb-2 overflow-hidden" style={{ background: "white" }}>
        {/* Header bar */}
        <div className="px-5 py-3 flex items-center justify-between" style={{ background: isEven ? "var(--comic-red)" : "var(--comic-light-blue)", borderBottom: "3px solid var(--comic-black)" }}>
          <div>
            <h3 className="font-bangers text-2xl text-white" style={{ WebkitTextStroke: "1px var(--comic-black)" }}>
              {exp.role}
            </h3>
            <p className="font-bangers text-lg tracking-wide" style={{ color: "var(--comic-yellow)" }}>{exp.company}</p>
          </div>
          <div className="comic-panel-sm px-3 py-1 font-bangers text-sm" style={{ background: "var(--comic-yellow)", color: "var(--comic-black)", whiteSpace: "nowrap" }}>
            {exp.period}
          </div>
        </div>

        {/* Body */}
        <div className="p-5">
          <p className="font-bold leading-relaxed mb-4" style={{ fontFamily: "'Comic Neue', cursive" }}>
            {exp.description}
          </p>

          {exp.technologies.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {exp.technologies.map((tech) => (
                <span key={tech} className="comic-panel-sm px-2 py-0.5 text-xs font-bold" style={{ background: "var(--comic-bg)", fontFamily: "'Bangers', cursive", letterSpacing: "0.05em" }}>
                  {tech}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Spacer for timeline alignment on the other side */}
      <div className="hidden md:block" style={{ width: 48, flexShrink: 0 }} />
    </div>
  );
}

export default function WorkSection({ experience }: { experience: Experience[] }) {
  return (
    <section id="work" className="relative py-20 px-4 md:px-8" style={{ background: "var(--comic-bg)" }}>
      <div className="absolute inset-0 halftone-red opacity-30 pointer-events-none" />

      <div className="relative max-w-4xl mx-auto">
        {/* Section title */}
        <div className="flex items-center gap-4 mb-12">
          <div className="flex-1 h-1" style={{ background: "var(--comic-red)" }} />
          <div className="comic-panel px-6 py-3" style={{ background: "var(--comic-red)" }}>
            <h2 className="font-bangers text-4xl md:text-6xl text-white" style={{ WebkitTextStroke: "1.5px var(--comic-black)" }}>
              WORK EXPERIENCE
            </h2>
          </div>
          <div className="flex-1 h-1" style={{ background: "var(--comic-red)" }} />
        </div>

        {/* Timeline */}
        {experience.length === 0 ? (
          <div className="comic-panel p-10 text-center" style={{ background: "white" }}>
            <p className="font-bangers text-3xl" style={{ color: "var(--comic-blue)" }}>NO EXPERIENCE YET!</p>
            <p className="mt-2 font-bold">Add some from the admin panel.</p>
          </div>
        ) : (
          <div className="flex flex-col gap-6">
            {experience.map((exp, i) => (
              <ExperienceCard key={exp.id} exp={exp} index={i} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
