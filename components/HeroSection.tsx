"use client";

import Image from "next/image";
import { Hero } from "@/types";

export default function HeroSection({ hero }: { hero: Hero }) {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden" style={{ background: "var(--comic-yellow)" }}>
      {/* Halftone background */}
      <div className="absolute inset-0 halftone opacity-60" />

      {/* Top border bar */}
      <div className="absolute top-0 left-0 right-0 h-4" style={{ background: "var(--comic-black)" }} />

      {/* Decorative action words */}
      <span className="absolute top-12 left-6 font-bangers text-5xl md:text-7xl action-text rotate-[-12deg] select-none pointer-events-none" style={{ color: "var(--comic-red)" }}>
        POW!
      </span>
      <span className="absolute bottom-16 right-6 font-bangers text-4xl md:text-6xl action-text rotate-[8deg] select-none pointer-events-none" style={{ color: "var(--comic-blue)" }}>
        ZAP!
      </span>
      <span className="absolute top-24 right-10 font-bangers text-3xl md:text-5xl action-text rotate-[15deg] select-none pointer-events-none" style={{ color: "var(--comic-light-blue)" }}>
        WOW!
      </span>

      {/* Main hero card */}
      <div className="relative z-10 flex flex-col md:flex-row items-center gap-8 md:gap-16 px-6 py-12 max-w-5xl w-full mx-auto">

        {/* Image panel */}
        <div className="flex-shrink-0">
          <div
            className="comic-panel relative overflow-hidden rounded-sm"
            style={{
              width: 260,
              height: 320,
              background: "var(--comic-light-blue)",
            }}
          >
            {/* Diagonal stripe decoration */}
            <div className="absolute inset-0 opacity-20"
              style={{
                backgroundImage: "repeating-linear-gradient(45deg, var(--comic-black) 0px, var(--comic-black) 2px, transparent 2px, transparent 14px)"
              }}
            />
            {hero.imageUrl ? (
              <Image src={hero.imageUrl} alt={hero.name} fill className="object-cover" />
            ) : (
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-2">
                {/* Placeholder silhouette */}
                <svg viewBox="0 0 100 120" width="140" height="170" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <circle cx="50" cy="32" r="22" fill="#1d3557" stroke="#0a0a0a" strokeWidth="3"/>
                  <path d="M10 110 Q10 70 50 70 Q90 70 90 110" fill="#1d3557" stroke="#0a0a0a" strokeWidth="3"/>
                  {/* Cape */}
                  <path d="M18 80 Q0 100 5 118 L50 105 L95 118 Q100 100 82 80" fill="#e63946" stroke="#0a0a0a" strokeWidth="2.5"/>
                  {/* Belt */}
                  <rect x="32" y="95" width="36" height="8" rx="2" fill="#f4d03f" stroke="#0a0a0a" strokeWidth="2"/>
                  <rect x="44" y="95" width="12" height="8" rx="1" fill="#0a0a0a"/>
                </svg>
                <span className="font-bangers text-white text-lg tracking-widest drop-shadow">YOUR HERO</span>
              </div>
            )}
            {/* "Photo" label */}
            <div className="absolute bottom-0 left-0 right-0 py-1 text-center font-bangers text-sm tracking-widest text-white" style={{ background: "var(--comic-black)" }}>
              SECRET IDENTITY
            </div>
          </div>
        </div>

        {/* Text panel */}
        <div className="flex-1 flex flex-col gap-5">
          {/* Name */}
          <div className="comic-panel p-4 md:p-6" style={{ background: "var(--comic-red)" }}>
            <p className="font-bangers text-sm md:text-base tracking-widest text-white mb-1">THE AMAZING</p>
            <h1 className="font-bangers text-5xl md:text-7xl leading-none text-white" style={{ WebkitTextStroke: "2px var(--comic-black)" }}>
              {hero.name || "YOUR NAME"}
            </h1>
            <p className="font-bangers text-xl md:text-2xl tracking-widest mt-1" style={{ color: "var(--comic-yellow)" }}>
              {hero.title || "DEVELOPER EXTRAORDINAIRE"}
            </p>
          </div>

          {/* Tagline speech bubble */}
          <div className="speech-bubble p-4 md:p-5 mb-4">
            <p className="font-bangers text-xl md:text-2xl" style={{ color: "var(--comic-blue)" }}>
              &ldquo;{hero.tagline || "Turning coffee into code since day one!"}&rdquo;
            </p>
          </div>

          {/* Bio */}
          <div className="comic-panel p-4" style={{ background: "white" }}>
            <p className="text-base md:text-lg font-bold leading-relaxed" style={{ fontFamily: "'Comic Neue', cursive" }}>
              {hero.bio || "A passionate developer fighting bugs and building the future, one commit at a time."}
            </p>
          </div>

          {/* Scroll CTA */}
          <div className="flex gap-4 mt-2">
            <a href="#projects" className="comic-btn px-6 py-3 text-xl font-bangers" style={{ background: "var(--comic-blue)", color: "white" }}>
              SEE MY WORK ↓
            </a>
            <a href="/admin" className="comic-btn px-6 py-3 text-xl font-bangers" style={{ background: "white", color: "var(--comic-black)" }}>
              ADMIN
            </a>
          </div>
        </div>
      </div>

      {/* Bottom border bar */}
      <div className="absolute bottom-0 left-0 right-0 h-4" style={{ background: "var(--comic-black)" }} />
    </section>
  );
}
