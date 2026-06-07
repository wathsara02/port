"use client";

import { useState, useEffect } from "react";

const links = [
  { label: "HOME", href: "#home" },
  { label: "ORIGIN", href: "#origin" },
  { label: "ADVENTURES", href: "#adventures" },
  { label: "MISSIONS", href: "#missions" },
  { label: "SIGNAL", href: "#signal" },
];

export default function Navbar() {
  const [active, setActive] = useState("HOME");

  useEffect(() => {
    const sections = ["home", "origin", "adventures", "missions", "signal"];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id.toUpperCase());
        });
      },
      { threshold: 0.4 }
    );
    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <nav className="sticky top-0 z-50 flex items-stretch" style={{ borderBottom: "3px solid var(--comic-black)", background: "white" }}>
      {/* ME! badge */}
      <div
        className="flex items-center justify-center px-6 py-3 font-bangers text-lg text-white select-none"
        style={{ background: "var(--comic-red)", borderRight: "3px solid var(--comic-black)", minWidth: 72 }}
      >
        ME!
      </div>

      {/* Links */}
      <div className="flex items-stretch flex-1">
        {links.map((link) => {
          const isActive = active === link.label;
          return (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setActive(link.label)}
              className="flex items-center justify-center px-6 py-3 font-bangers text-base tracking-widest transition-colors"
              style={{
                borderRight: "2px solid var(--comic-black)",
                background: isActive ? "var(--comic-yellow)" : "white",
                color: "var(--comic-black)",
                textDecoration: "none",
              }}
            >
              {link.label}
            </a>
          );
        })}
      </div>
    </nav>
  );
}
