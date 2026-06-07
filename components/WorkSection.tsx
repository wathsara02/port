"use client";

import { Experience } from "@/types";
import { motion } from "framer-motion";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const cardAccents = [
  "var(--comic-red)",
  "var(--comic-yellow)",
  "var(--comic-light-blue)",
  "var(--comic-red)",
];

function ExperienceCard({ exp, index }: { exp: Experience; index: number }) {
  const accent = cardAccents[index % cardAccents.length];
  const col = index % 2;
  const row = Math.floor(index / 2);

  return (
    <motion.div
      className="comic-panel flex flex-col overflow-hidden"
      style={{ background: "white" }}
      initial={{ opacity: 0, y: 60, rotate: col === 0 ? -2 : 2 }}
      whileInView={{ opacity: 1, y: 0, rotate: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ type: "spring", stiffness: 160, damping: 20, delay: row * 0.1 + col * 0.12 }}
      whileHover={{ y: -6, rotate: col === 0 ? -1 : 1, boxShadow: "9px 9px 0px var(--comic-black)", transition: { duration: 0.15 } }}
    >
      <div style={{ height: 8, background: accent }} />
      <div className="p-8 flex flex-col gap-4 flex-1">
        <div className="flex items-start justify-between gap-4 flex-wrap">
          <h3 className="font-bangers text-3xl" style={{ color: "var(--comic-black)" }}>{exp.company.toUpperCase()}</h3>
          <div className="font-bangers text-base px-4 py-1.5 flex-shrink-0" style={{ background: "var(--comic-black)", color: "var(--comic-yellow)" }}>
            {exp.period}
          </div>
        </div>
        <p className="font-bold text-base" style={{ color: accent === "var(--comic-yellow)" ? "var(--comic-blue)" : accent, fontFamily: "'Comic Neue', cursive" }}>
          {exp.role}
        </p>
        <ul className="flex flex-col gap-2 flex-1">
          {exp.description.split(/\.\s+/).filter(Boolean).map((line, i) => (
            <li key={i} className="flex items-start gap-3 text-base" style={{ fontFamily: "'Comic Neue', cursive" }}>
              <span style={{ color: "var(--comic-red)", flexShrink: 0, fontSize: 18 }}>▶</span>
              <span>{line.replace(/\.$/, "")}.</span>
            </li>
          ))}
        </ul>
        {exp.technologies.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-2 pt-3" style={{ borderTop: "2px dashed var(--comic-black)" }}>
            {exp.technologies.map((tech) => (
              <motion.span
                key={tech}
                whileHover={{ scale: 1.1, rotate: -2 }}
                className="font-bangers text-sm px-3 py-1"
                style={{ background: "var(--comic-bg)", border: "2px solid var(--comic-black)", borderRadius: 2 }}
              >
                {tech}
              </motion.span>
            ))}
          </div>
        )}
      </div>
    </motion.div>
  );
}

export default function WorkSection({ experience }: { experience: Experience[] }) {
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    if (titleRef.current) {
      gsap.from(titleRef.current, {
        y: -60,
        opacity: 0,
        scale: 1.3,
        duration: 0.65,
        ease: "back.out(1.2)",
        scrollTrigger: { trigger: titleRef.current, start: "top 85%", once: true },
      });
    }
    if (subtitleRef.current) {
      gsap.from(subtitleRef.current, {
        opacity: 0,
        letterSpacing: "0.5em",
        duration: 0.6,
        ease: "power2.out",
        scrollTrigger: { trigger: subtitleRef.current, start: "top 85%", once: true },
        delay: 0.3,
      });
    }
  }, []);

  return (
    <section id="adventures" className="relative py-28 px-6 md:px-12" style={{ background: "var(--comic-bg)" }}>
      <div className="absolute inset-0 halftone opacity-20 pointer-events-none" />
      <div className="relative max-w-6xl mx-auto">
        <div className="text-center mb-5">
          <h2
            ref={titleRef}
            className="font-bangers"
            style={{
              fontSize: "clamp(4rem, 10vw, 7rem)",
              color: "var(--comic-yellow)",
              WebkitTextStroke: "4px var(--comic-black)",
              textShadow: "5px 5px 0 var(--comic-black)",
            }}
          >
            ADVENTURES
          </h2>
        </div>
        <p ref={subtitleRef} className="text-center font-bangers tracking-widest mb-16" style={{ color: "var(--comic-black)", fontSize: 16 }}>
          ✕ MEANWHILE, AT THE OFFICE... ✕
        </p>

        {experience.length === 0 ? (
          <div className="comic-panel p-14 text-center" style={{ background: "white" }}>
            <p className="font-bangers text-4xl" style={{ color: "var(--comic-blue)" }}>NO ADVENTURES YET!</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {experience.map((exp, i) => (
              <ExperienceCard key={exp.id} exp={exp} index={i} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
