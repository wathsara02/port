"use client";

import { Education } from "@/types";
import { motion } from "framer-motion";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const COLORS = [
  "var(--comic-red)",
  "var(--comic-blue)",
  "var(--comic-light-blue)",
  "var(--comic-red)",
];

const MINI_STAMPS = ["BAM!", "ZAP!", "POW!", "WOW!"];

// Grid layouts per education count
// Each letter maps to education[index]
const GRID_CONFIGS: Record<number, { areas: string; cols: string; rows: string }> = {
  1: { areas: '"a"',           cols: "1fr",          rows: "minmax(340px,1fr)" },
  2: { areas: '"a b"',         cols: "1fr 1fr",       rows: "minmax(320px,1fr)" },
  3: { areas: '"a b" "a c"',   cols: "1.3fr 1fr",     rows: "minmax(240px,1fr) minmax(240px,1fr)" },
  4: { areas: '"a b" "c d"',   cols: "1fr 1fr",       rows: "minmax(260px,1fr) minmax(260px,1fr)" },
  5: { areas: '"a b" "a c" "d e"', cols: "1.2fr 1fr", rows: "1fr 1fr 1fr" },
};
const AREAS = ["a", "b", "c", "d", "e"];

// ─── Action Stamp (section corners) ──────────────────────────────────────────

function ActionStamp({ word, color, className, rotate = 0 }: {
  word: string; color: string; className: string; rotate?: number;
}) {
  return (
    <motion.div
      className={`absolute select-none pointer-events-none font-bangers flex items-center justify-center ${className}`}
      initial={{ scale: 0, rotate: rotate - 20, opacity: 0 }}
      whileInView={{ scale: 1, rotate, opacity: 1 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ type: "spring" as const, stiffness: 340, damping: 12 }}
      style={{
        background: color,
        color: color === "var(--comic-yellow)" ? "var(--comic-black)" : "white",
        clipPath: "polygon(50% 0%,61% 20%,82% 9%,73% 30%,98% 35%,78% 50%,95% 68%,72% 65%,74% 90%,50% 78%,26% 90%,28% 65%,5% 68%,22% 50%,2% 35%,27% 30%,18% 9%,39% 20%)",
        width: 110, height: 110, fontSize: 17,
      }}
    >
      {word}
    </motion.div>
  );
}

// ─── Panel ────────────────────────────────────────────────────────────────────

function Panel({ edu, index, featured }: { edu: Education; index: number; featured: boolean }) {
  const color = COLORS[index % COLORS.length];
  const num   = String(index + 1).padStart(2, "0");
  const stamp = MINI_STAMPS[index % MINI_STAMPS.length];

  return (
    <motion.div
      className="relative overflow-hidden h-full"
      style={{
        border: "4px solid var(--comic-black)",
        boxShadow: "6px 6px 0 var(--comic-black)",
        background: "white",
        minHeight: featured ? 300 : 200,
      }}
      initial={{ opacity: 0, y: 40, scale: 0.95 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.1, margin: "0px 0px -60px 0px" }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1], delay: index * 0.12 }}
      whileHover={{ y: -4, rotate: index % 2 === 0 ? -0.6 : 0.6, transition: { duration: 0.15 } }}
    >
      {/* Wipe-in overlay that sweeps away to reveal content */}
      <motion.div
        className="absolute inset-0 pointer-events-none z-20"
        style={{ background: COLORS[index % COLORS.length], transformOrigin: "left center" }}
        initial={{ scaleX: 1 }}
        whileInView={{ scaleX: 0 }}
        viewport={{ once: true, amount: 0.1, margin: "0px 0px -60px 0px" }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1], delay: index * 0.12 + 0.05 }}
      />

      {/* Big faded chapter number watermark */}
      <div
        className="absolute bottom-0 right-0 font-bangers select-none pointer-events-none leading-none"
        style={{ fontSize: featured ? 180 : 120, color: "rgba(0,0,0,0.045)", lineHeight: 1 }}
      >
        {num}
      </div>

      {/* Mini action stamp — top-right corner */}
      <div
        className="absolute font-bangers flex items-center justify-center select-none pointer-events-none"
        style={{
          top: -8, right: -8,
          width: 60, height: 60,
          background: color,
          color: color === "var(--comic-yellow)" ? "var(--comic-black)" : "white",
          clipPath: "polygon(50% 0%,61% 20%,82% 9%,73% 30%,98% 35%,78% 50%,95% 68%,72% 65%,74% 90%,50% 78%,26% 90%,28% 65%,5% 68%,22% 50%,2% 35%,27% 30%,18% 9%,39% 20%)",
          fontSize: 10,
          zIndex: 10,
        }}
      >
        {stamp}
      </div>

      {/* Left color bar */}
      <div className="absolute left-0 top-0 bottom-0" style={{ width: 10, background: color }} />

      {/* Content */}
      <div style={{ paddingLeft: 22, paddingRight: 20, paddingTop: 16, paddingBottom: 16, height: "100%", display: "flex", flexDirection: "column", gap: 10 }}>

        {/* Period badge */}
        <motion.div
          className="self-start"
          initial={{ opacity: 0, x: -16 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.1, margin: "0px 0px -60px 0px" }}
          transition={{ delay: index * 0.12 + 0.35, duration: 0.3 }}
        >
          <span
            className="font-bangers tracking-widest text-white px-3 py-1 inline-block"
            style={{ background: color, fontSize: featured ? 15 : 13, border: "2px solid var(--comic-black)", boxShadow: "2px 2px 0 var(--comic-black)" }}
          >
            {edu.period}
          </span>
        </motion.div>

        {/* Institution */}
        <motion.h3
          className="font-bangers leading-tight"
          style={{ color: "var(--comic-black)", fontSize: featured ? "clamp(1.3rem, 2.5vw, 1.9rem)" : "1.15rem" }}
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1, margin: "0px 0px -60px 0px" }}
          transition={{ delay: index * 0.12 + 0.42, duration: 0.35 }}
        >
          {edu.institution}
        </motion.h3>

        {/* Divider */}
        <motion.div
          style={{ height: 3, background: color, transformOrigin: "left center" }}
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: 0.1, margin: "0px 0px -60px 0px" }}
          transition={{ delay: index * 0.12 + 0.5, duration: 0.3, ease: "easeOut" }}
        />

        {/* Degree */}
        <motion.p
          className="font-bold"
          style={{ color, fontFamily: "'Comic Neue', cursive", fontSize: featured ? 14 : 12 }}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.1, margin: "0px 0px -60px 0px" }}
          transition={{ delay: index * 0.12 + 0.54 }}
        >
          {edu.degree}
        </motion.p>

        {/* Description */}
        <motion.p
          className={featured ? "line-clamp-4" : "line-clamp-3"}
          style={{ fontFamily: "'Comic Neue', cursive", fontSize: featured ? 13 : 12, color: "#555", lineHeight: 1.6, flex: 1 }}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.1, margin: "0px 0px -60px 0px" }}
          transition={{ delay: index * 0.12 + 0.6 }}
        >
          {edu.description}
        </motion.p>
      </div>
    </motion.div>
  );
}

// ─── Section ──────────────────────────────────────────────────────────────────

export default function EducationSection({ education }: { education: Education[] }) {
  const titleRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (titleRef.current) {
      gsap.from(titleRef.current, {
        scale: 1.5, opacity: 0, duration: 0.65, ease: "back.out(1.5)",
        scrollTrigger: { trigger: titleRef.current, start: "top 85%", once: true },
      });
    }
  }, []);

  // Pick grid config; for 6+ fall back to simple 2-col
  const count  = education.length;
  const config = GRID_CONFIGS[Math.min(count, 5)] ?? GRID_CONFIGS[4];

  return (
    <section id="origin" className="relative py-28 px-6 md:px-12 overflow-hidden" style={{ background: "var(--comic-bg)" }}>
      <div className="absolute inset-0 halftone opacity-20 pointer-events-none" />

      <ActionStamp word="ZAP!" color="var(--comic-light-blue)" className="top-8 left-8"  rotate={-12} />
      <ActionStamp word="BAM!" color="var(--comic-yellow)"     className="top-8 right-8" rotate={10}  />
      <ActionStamp word="POW!" color="var(--comic-red)"        className="bottom-8 right-8" rotate={8} />

      <div className="relative max-w-5xl mx-auto">
        {/* ── Title ── */}
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-5 flex-wrap justify-center">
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
              ORIGIN STORY
            </h2>
            <motion.div
              className="comic-panel px-4 py-2 font-bangers text-base"
              style={{ background: "var(--comic-black)", color: "var(--comic-yellow)" }}
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.1, margin: "0px 0px -60px 0px" }}
              transition={{ delay: 0.4, duration: 0.4 }}
            >
              CHAPTER ONE
            </motion.div>
          </div>
        </div>

        {/* ── Panels ── */}
        {count === 0 ? (
          <div className="comic-panel p-14 text-center" style={{ background: "white" }}>
            <p className="font-bangers text-4xl" style={{ color: "var(--comic-red)" }}>ORIGIN UNKNOWN!</p>
          </div>
        ) : (
          <div
            style={{
              display: "grid",
              gridTemplateAreas: config.areas,
              gridTemplateColumns: config.cols,
              gridTemplateRows: config.rows,
              gap: 14,
            }}
          >
            {education.slice(0, 5).map((edu, i) => (
              <div key={edu.id} style={{ gridArea: AREAS[i] }}>
                <Panel edu={edu} index={i} featured={i === 0 && count >= 3} />
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
