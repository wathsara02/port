"use client";

import Image from "next/image";
import { Project } from "@/types";

function ProjectCard({ project }: { project: Project }) {
  return (
    <div className="comic-panel comic-card-hover flex flex-col overflow-hidden" style={{ background: "white" }}>
      {/* Image */}
      <div className="relative w-full overflow-hidden border-b-3" style={{ height: 200, borderBottom: "3px solid var(--comic-black)" }}>
        {project.imageUrl ? (
          <Image src={project.imageUrl} alt={project.title} fill className="object-cover" unoptimized />
        ) : (
          <div className="w-full h-full halftone-blue flex items-center justify-center" style={{ background: "var(--comic-light-blue)" }}>
            <span className="font-bangers text-3xl text-white" style={{ WebkitTextStroke: "1px var(--comic-black)" }}>NO IMAGE</span>
          </div>
        )}
        {/* Featured badge */}
        {project.featured && (
          <div className="absolute top-3 right-3 font-bangers text-sm px-2 py-1 comic-panel-sm rotate-[3deg]" style={{ background: "var(--comic-yellow)", color: "var(--comic-black)" }}>
            ★ FEATURED
          </div>
        )}
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-5 gap-3">
        <h3 className="font-bangers text-2xl md:text-3xl" style={{ color: "var(--comic-blue)" }}>
          {project.title}
        </h3>

        <p className="text-sm font-bold leading-relaxed flex-1" style={{ fontFamily: "'Comic Neue', cursive" }}>
          {project.description}
        </p>

        {/* Tags */}
        {project.tags.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span key={tag} className="comic-panel-sm px-2 py-0.5 text-xs font-bangens font-bold tracking-wide" style={{ background: "var(--comic-yellow)", fontFamily: "'Bangers', cursive", letterSpacing: "0.05em" }}>
                {tag}
              </span>
            ))}
          </div>
        )}

        {/* Links */}
        <div className="flex gap-3 mt-2 pt-3" style={{ borderTop: "2px solid var(--comic-black)" }}>
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="comic-btn flex items-center gap-2 px-4 py-2 text-base font-bangers"
              style={{ background: "var(--comic-black)", color: "white" }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12Z"/></svg>
              GITHUB
            </a>
          )}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="comic-btn flex items-center gap-2 px-4 py-2 text-base font-bangers"
              style={{ background: "var(--comic-red)", color: "white" }}
            >
              ↗ LIVE
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

export default function ProjectsSection({ projects }: { projects: Project[] }) {
  return (
    <section id="projects" className="relative py-20 px-4 md:px-8" style={{ background: "var(--comic-blue)" }}>
      {/* Halftone overlay */}
      <div className="absolute inset-0 halftone opacity-20 pointer-events-none" />

      <div className="relative max-w-6xl mx-auto">
        {/* Section title */}
        <div className="flex items-center gap-4 mb-12">
          <div className="flex-1 h-1" style={{ background: "var(--comic-yellow)" }} />
          <div className="comic-panel px-6 py-3" style={{ background: "var(--comic-yellow)" }}>
            <h2 className="font-bangers text-4xl md:text-6xl" style={{ color: "var(--comic-blue)", WebkitTextStroke: "1.5px var(--comic-black)" }}>
              PROJECTS
            </h2>
          </div>
          <div className="flex-1 h-1" style={{ background: "var(--comic-yellow)" }} />
        </div>

        {/* Grid */}
        {projects.length === 0 ? (
          <div className="comic-panel p-10 text-center" style={{ background: "white" }}>
            <p className="font-bangers text-3xl" style={{ color: "var(--comic-red)" }}>NO PROJECTS YET!</p>
            <p className="mt-2 font-bold">Add some from the admin panel.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
