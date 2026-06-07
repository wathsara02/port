"use client";

import { Project } from "@/types";
import { motion } from "framer-motion";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const col = index % 3;
  const row = Math.floor(index / 3);

  return (
    <motion.div
      className="comic-panel flex flex-col overflow-hidden"
      style={{ background: "var(--comic-bg)" }}
      initial={{ opacity: 0, y: 50, scale: 0.94 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ type: "spring", stiffness: 200, damping: 22, delay: row * 0.08 + col * 0.1 }}
      whileHover={{ y: -8, rotate: [-0.5, 0.5, 0][col], boxShadow: "10px 10px 0px var(--comic-black)", transition: { duration: 0.15 } }}
    >
      <div className="p-8 flex flex-col gap-4 flex-1">
        <h3 className="font-bangers text-3xl" style={{ color: "var(--comic-black)" }}>
          {project.title.toUpperCase()}
        </h3>
        <p className="text-base leading-relaxed flex-1" style={{ fontFamily: "'Comic Neue', cursive" }}>
          {project.description}
        </p>

        {project.tags.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {project.tags.map((tag, ti) => (
              <motion.span
                key={tag}
                initial={{ opacity: 0, scale: 0.7 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: ti * 0.06 + 0.2, type: "spring", stiffness: 300 }}
                whileHover={{ scale: 1.1 }}
                className="text-sm font-bold px-4 py-1"
                style={{ border: "2px solid var(--comic-black)", borderRadius: 999, fontFamily: "'Comic Neue', cursive", background: "white" }}
              >
                {tag}
              </motion.span>
            ))}
          </div>
        )}

        <div className="flex gap-3 mt-2">
          {project.githubUrl && (
            <motion.a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="comic-btn flex-1 flex items-center justify-center gap-2 py-3 font-bangers text-lg"
              style={{ background: "var(--comic-black)", color: "white" }}
            >
              {"<> CODE"}
            </motion.a>
          )}
          {project.liveUrl && (
            <motion.a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="comic-btn flex-1 flex items-center justify-center gap-2 py-3 font-bangers text-lg"
              style={{ background: "var(--comic-yellow)", color: "var(--comic-black)" }}
            >
              ⚡ DEMO
            </motion.a>
          )}
          {!project.githubUrl && !project.liveUrl && (
            <span className="font-bangers text-base opacity-40">COMING SOON</span>
          )}
        </div>
      </div>
    </motion.div>
  );
}

export default function ProjectsSection({ projects }: { projects: Project[] }) {
  const titleRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!titleRef.current) return;
    const tl = gsap.timeline({
      scrollTrigger: { trigger: titleRef.current, start: "top 85%", once: true },
    });
    tl.from(titleRef.current.querySelector("h2"), {
      scale: 0.5,
      opacity: 0,
      duration: 0.5,
      ease: "back.out(1.7)",
    }).from(
      titleRef.current.querySelector("p"),
      { opacity: 0, y: 10, duration: 0.4, ease: "power2.out" },
      "-=0.1"
    );
  }, []);

  return (
    <section id="missions" className="relative py-28 px-6 md:px-12" style={{ background: "var(--comic-bg)" }}>
      <div className="absolute inset-0 halftone opacity-20 pointer-events-none" />
      <div className="relative max-w-7xl mx-auto">
        <div ref={titleRef} className="text-center mb-16">
          <h2
            className="font-bangers inline-flex items-center gap-4"
            style={{
              fontSize: "clamp(4rem, 10vw, 7rem)",
              color: "var(--comic-yellow)",
              WebkitTextStroke: "4px var(--comic-black)",
              textShadow: "5px 5px 0 var(--comic-black)",
            }}
          >
            MISSIONS <span style={{ WebkitTextStroke: "0", textShadow: "none" }}>🚀</span>
          </h2>
          <p className="font-bangers tracking-widest mt-2" style={{ color: "var(--comic-black)", fontSize: 16 }}>
            ★ HAND-PICKED BATTLES WON ★
          </p>
        </div>

        {projects.length === 0 ? (
          <div className="comic-panel p-14 text-center" style={{ background: "white" }}>
            <p className="font-bangers text-4xl" style={{ color: "var(--comic-red)" }}>NO MISSIONS YET!</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, i) => (
              <ProjectCard key={project.id} project={project} index={i} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
