"use client";

import Image from "next/image";
import { Hero } from "@/types";
import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";

// ─── Cycling role text ────────────────────────────────────────────────────────

function CyclingRole({ roles }: { roles: string[] }) {
  const [index, setIndex] = useState(0);
  const items = roles.length > 0 ? roles : ["DEVELOPER", "DESIGNER", "HERO"];

  useEffect(() => {
    const id = setInterval(() => setIndex((i) => (i + 1) % items.length), 2200);
    return () => clearInterval(id);
  }, [items.length]);

  return (
    <div className="flex items-center gap-3 overflow-hidden">
      <span className="font-bangers text-xl tracking-widest flex-shrink-0" style={{ color: "var(--comic-black)" }}>
        I&apos;M A
      </span>
      <div
        className="overflow-hidden flex-shrink-0"
        style={{ height: "2.4rem", minWidth: 220 }}
      >
        <AnimatePresence mode="wait">
          <motion.span
            key={items[index]}
            className="comic-panel font-bangers text-xl tracking-widest px-4 py-1 block whitespace-nowrap"
            style={{ background: "var(--comic-red)", color: "white" }}
            initial={{ y: "110%", opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: "-110%", opacity: 0 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
          >
            {items[index]}
          </motion.span>
        </AnimatePresence>
      </div>
    </div>
  );
}

// ─── Tech stack marquee ───────────────────────────────────────────────────────

const BADGE_COLORS = [
  "var(--comic-red)",
  "var(--comic-blue)",
  "var(--comic-light-blue)",
  "var(--comic-black)",
];

function TechMarquee({ items }: { items: string[] }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const stack = items.length > 0 ? items : ["React", "TypeScript", "Node.js", "Python"];
  // Triple so the loop is seamless regardless of item count
  const tripled = [...stack, ...stack, ...stack];

  useEffect(() => {
    if (!trackRef.current) return;
    const el = trackRef.current;
    const singleWidth = el.scrollWidth / 3;

    const anim = gsap.to(el, {
      x: -singleWidth,
      duration: stack.length * 1.5,
      ease: "none",
      repeat: -1,
      modifiers: {
        x: (x) => `${parseFloat(x) % singleWidth}px`,
      },
    });

    return () => { anim.kill(); };
  }, [stack.length]);

  return (
    <div className="overflow-hidden w-full" style={{ maskImage: "linear-gradient(to right, transparent, black 10%, black 90%, transparent)" }}>
      <div ref={trackRef} className="flex gap-3 w-max py-1">
        {tripled.map((tech, i) => (
          <span
            key={i}
            className="font-bangers text-sm px-4 py-1.5 flex-shrink-0"
            style={{
              background: i % 7 === 0 ? "var(--comic-red)"
                : i % 7 === 2 ? "var(--comic-blue)"
                : i % 7 === 4 ? "var(--comic-light-blue)"
                : "var(--comic-black)",
              color: "white",
              border: "2px solid var(--comic-black)",
              boxShadow: "2px 2px 0 var(--comic-black)",
            }}
          >
            {tech}
          </span>
        ))}
      </div>
    </div>
  );
}

// ─── Hero section ─────────────────────────────────────────────────────────────

export default function HeroSection({ hero }: { hero: Hero }) {
  const boltTLRef = useRef<HTMLSpanElement>(null);
  const boltBRRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    gsap.to([boltTLRef.current, boltBRRef.current], {
      scale: 1.3,
      rotation: 15,
      duration: 0.5,
      yoyo: true,
      repeat: -1,
      ease: "power1.inOut",
      stagger: 0.25,
    });
  }, []);

  const badgeVariants = {
    hidden: { opacity: 0, x: -40, rotate: -6 },
    show: (i: number) => ({
      opacity: 1, x: 0, rotate: 0,
      transition: { delay: 0.2 + i * 0.12, type: "spring" as const, stiffness: 300, damping: 18 },
    }),
  };

  return (
    <section id="home" className="relative min-h-screen overflow-hidden" style={{ background: "var(--comic-bg)" }}>
      {/* Diagonal yellow wipe */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{ background: "var(--comic-yellow)", clipPath: "polygon(0 0, 0 0, 0 68%)" }}
        animate={{ clipPath: "polygon(0 0, 100% 0, 0 68%)" }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      />
      <div className="absolute inset-0 pointer-events-none halftone opacity-30" style={{ clipPath: "polygon(0 0, 100% 0, 0 68%)" }} />

      <span ref={boltTLRef} className="absolute top-8 left-8 select-none pointer-events-none font-bangers text-6xl inline-block">⚡</span>
      <span ref={boltBRRef} className="absolute bottom-8 right-8 select-none pointer-events-none font-bangers text-6xl inline-block">⚡</span>

      <div className="relative z-10 flex flex-col md:flex-row items-center justify-center gap-16 px-10 py-28 max-w-7xl mx-auto min-h-screen">

        {/* LEFT */}
        <div className="flex-1 flex flex-col gap-6 max-w-2xl">

          {/* Cycling role */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.15, duration: 0.4 }}
          >
            <CyclingRole roles={hero.roles ?? []} />
          </motion.div>

          {/* Name */}
          <motion.h1
            className="font-bangers leading-none"
            style={{
              fontSize: "clamp(5rem, 14vw, 10rem)",
              color: "var(--comic-yellow)",
              WebkitTextStroke: "4px var(--comic-black)",
              textShadow: "7px 7px 0 var(--comic-black)",
            }}
            initial={{ opacity: 0, scale: 1.4, y: -30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ delay: 0.4, type: "spring" as const, stiffness: 220, damping: 14 }}
          >
            {hero.name || "YOUR NAME!"}
          </motion.h1>

          {/* Tagline */}
          <motion.p
            className="font-bold text-2xl leading-snug max-w-lg"
            style={{ fontFamily: "'Comic Neue', cursive" }}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.65, duration: 0.5 }}
          >
            {hero.tagline || "Coffee-powered code crusader, shipping pixel-perfect apps faster than a speeding bullet."}
          </motion.p>

          {/* CTA buttons */}
          <div className="flex gap-5 flex-wrap">
            {[
              { href: "#missions", label: "SEE MISSIONS →", bg: "var(--comic-red)", color: "white" },
              { href: "#signal", label: "SAY HI! ✉", bg: "white", color: "var(--comic-black)" },
            ].map((btn, i) => (
              <motion.a
                key={btn.label}
                href={btn.href}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.85 + i * 0.15, type: "spring" as const, stiffness: 260, damping: 16 }}
                whileHover={{ scale: 1.05, y: -3 }}
                whileTap={{ scale: 0.96, y: 0 }}
                className="comic-btn px-10 py-4 font-bangers text-2xl"
                style={{ background: btn.bg, color: btn.color }}
              >
                {btn.label}
              </motion.a>
            ))}
          </div>

          {/* Tech stack marquee */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2, duration: 0.6 }}
            className="flex flex-col gap-2 pt-2"
          >
            <span className="font-bangers text-sm tracking-widest" style={{ color: "var(--comic-black)", opacity: 0.6 }}>
              ARSENAL:
            </span>
            <TechMarquee items={hero.techStack ?? []} />
          </motion.div>
        </div>

        {/* RIGHT */}
        <div className="flex-shrink-0 flex flex-col items-center gap-6">
          {/* Speech bubble */}
          <motion.div
            className="speech-bubble px-7 py-5 max-w-sm"
            initial={{ opacity: 0, scale: 0, originX: "10%", originY: "100%" }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1.0, type: "spring" as const, stiffness: 300, damping: 16 }}
          >
            <p className="font-bold text-base leading-snug" style={{ fontFamily: "'Comic Neue', cursive" }}>
              Hi! I&apos;m{" "}
              <span style={{ color: "var(--comic-red)" }}>{hero.name || "[Your Name]"}</span>
              {" "}—<br />
              {hero.bio || "I save the world one line of code at a time!"}
            </p>
          </motion.div>

          {/* Polaroid */}
          <motion.div
            className="comic-panel relative"
            style={{ width: 340, height: 390, background: "white", padding: "14px 14px 56px 14px" }}
            initial={{ opacity: 0, x: 80, rotate: 8 }}
            animate={{ opacity: 1, x: 0, rotate: 0 }}
            transition={{ delay: 0.5, type: "spring" as const, stiffness: 160, damping: 18 }}
            whileHover={{ rotate: 3, scale: 1.03, transition: { type: "spring" as const, stiffness: 300 } }}
          >
            <div
              className="w-full h-full flex items-center justify-center relative overflow-hidden"
              style={{ border: "3px dashed var(--comic-black)", borderRadius: "50%", background: "var(--comic-bg)" }}
            >
              {hero.imageUrl ? (
                <Image src={hero.imageUrl} alt={hero.name} fill className="object-cover rounded-full" />
              ) : (
                <span className="font-bangers text-xl tracking-widest text-center leading-tight px-6" style={{ color: "var(--comic-black)" }}>
                  YOUR<br />PHOTO<br />HERE
                </span>
              )}
            </div>
            {["-top-4 -left-4", "-top-4 -right-4", "-bottom-12 -left-4", "-bottom-12 -right-4"].map((pos, i) => (
              <div key={i} className={`absolute ${pos} w-3.5 h-10 bg-black`} style={{ transform: i % 2 === 0 ? "rotate(-10deg)" : "rotate(10deg)" }} />
            ))}
          </motion.div>

          {/* Meet the hero */}
          <motion.a
            href="#origin"
            className="comic-btn px-10 py-3 font-bangers text-xl tracking-widest"
            style={{ background: "var(--comic-yellow)", color: "var(--comic-black)" }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, type: "spring" as const, stiffness: 260 }}
            whileHover={{ scale: 1.06, y: -2 }}
            whileTap={{ scale: 0.97 }}
          >
            MEET THE HERO
          </motion.a>
        </div>
      </div>
    </section>
  );
}
