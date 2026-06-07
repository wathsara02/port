"use client";

import { useState, FormEvent, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const fieldVariants = {
  hidden: { opacity: 0, x: -30 },
  show: (i: number) => ({
    opacity: 1, x: 0,
    transition: { delay: i * 0.12, type: "spring" as const, stiffness: 200, damping: 20 },
  }),
};

export default function ContactSection() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const envelopeRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (titleRef.current) {
      gsap.from(titleRef.current, {
        y: 60,
        opacity: 0,
        scale: 0.8,
        duration: 0.65,
        ease: "back.out(1.4)",
        scrollTrigger: { trigger: titleRef.current, start: "top 85%", once: true },
      });
    }
    if (envelopeRef.current) {
      gsap.from(envelopeRef.current, {
        y: -60,
        opacity: 0,
        rotation: -20,
        duration: 0.7,
        ease: "bounce.out",
        scrollTrigger: { trigger: envelopeRef.current, start: "top 90%", once: true },
        delay: 0.3,
      });
    }
  }, []);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSent(true);
  }

  return (
    <section id="signal" className="relative py-28 px-6 md:px-12" style={{ background: "var(--comic-yellow)" }}>
      <div className="absolute inset-0 pointer-events-none" style={{
        backgroundImage: "radial-gradient(circle, rgba(0,0,0,0.12) 2.5px, transparent 2.5px)",
        backgroundSize: "24px 24px",
      }} />

      <div className="relative max-w-3xl mx-auto flex flex-col items-center gap-10">
        <h2
          ref={titleRef}
          className="font-bangers text-center"
          style={{
            fontSize: "clamp(3.5rem, 9vw, 6rem)",
            color: "var(--comic-black)",
            WebkitTextStroke: "2px var(--comic-black)",
          }}
        >
          SEND A SIGNAL!
        </h2>

        {/* Envelope */}
        <svg ref={envelopeRef} width="100" height="76" viewBox="0 0 80 60" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="2" y="2" width="76" height="56" rx="3" fill="var(--comic-red)" stroke="var(--comic-black)" strokeWidth="3"/>
          <path d="M2 2 L40 35 L78 2" stroke="var(--comic-black)" strokeWidth="3" fill="none"/>
          <path d="M2 58 L28 32" stroke="var(--comic-black)" strokeWidth="3"/>
          <path d="M78 58 L52 32" stroke="var(--comic-black)" strokeWidth="3"/>
          <circle cx="40" cy="26" r="9" fill="var(--comic-yellow)" stroke="var(--comic-black)" strokeWidth="2"/>
          <text x="40" y="31" textAnchor="middle" fontSize="12" fill="var(--comic-black)" fontFamily="'Bangers', cursive">@</text>
        </svg>

        {sent ? (
          <motion.div
            initial={{ scale: 0.7, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 280, damping: 16 }}
            className="comic-panel px-12 py-10 text-center w-full"
            style={{ background: "white" }}
          >
            <p className="font-bangers text-5xl mb-3" style={{ color: "var(--comic-red)" }}>SIGNAL SENT!</p>
            <p className="font-bold text-lg" style={{ fontFamily: "'Comic Neue', cursive" }}>
              I&apos;ll respond faster than a speeding bullet.
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }}
              className="comic-btn mt-6 px-8 py-3 font-bangers text-2xl"
              style={{ background: "var(--comic-yellow)", color: "var(--comic-black)" }}
              onClick={() => setSent(false)}
            >
              SEND ANOTHER
            </motion.button>
          </motion.div>
        ) : (
          <motion.form
            onSubmit={handleSubmit}
            className="comic-panel w-full flex flex-col gap-7 p-10"
            style={{ background: "white" }}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          >
            {[
              { key: "name", label: "NAME", type: "text", placeholder: "Your name..." },
              { key: "email", label: "EMAIL", type: "email", placeholder: "Your email..." },
            ].map(({ key, label, type, placeholder }, i) => (
              <motion.div key={key} custom={i} variants={fieldVariants} initial="hidden" whileInView="show" viewport={{ once: true }} className="flex flex-col gap-2">
                <label className="font-bangers tracking-widest text-base">{label}</label>
                <input
                  type={type}
                  placeholder={placeholder}
                  required
                  value={form[key as "name" | "email"]}
                  onChange={(e) => setForm({ ...form, [key]: e.target.value })}
                  className="comic-input px-5 py-4 w-full text-base"
                />
              </motion.div>
            ))}

            <motion.div custom={2} variants={fieldVariants} initial="hidden" whileInView="show" viewport={{ once: true }} className="flex flex-col gap-2">
              <label className="font-bangers tracking-widest text-base">MESSAGE</label>
              <textarea
                placeholder="What's the mission?..."
                required
                rows={6}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="comic-input px-5 py-4 w-full resize-none text-base"
              />
            </motion.div>

            <motion.button
              type="submit"
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.98, y: 0 }}
              className="comic-btn py-4 font-bangers text-2xl tracking-widest w-full"
              style={{ background: "var(--comic-red)", color: "white" }}
            >
              SEND IT! ⚡
            </motion.button>
          </motion.form>
        )}

        {/* Social icons */}
        <motion.div
          className="flex gap-5"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.5 }}
        >
          {[
            {
              href: "https://github.com", label: "GitHub",
              icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12Z"/></svg>,
            },
            {
              href: "https://linkedin.com", label: "LinkedIn",
              icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>,
            },
            {
              href: "mailto:hello@example.com", label: "Email",
              icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="M2 4l10 9 10-9"/></svg>,
            },
          ].map((social) => (
            <motion.a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={social.label}
              whileHover={{ scale: 1.15, rotate: 8, y: -3 }}
              whileTap={{ scale: 0.95 }}
              className="comic-btn w-14 h-14 flex items-center justify-center"
              style={{ background: "white", color: "var(--comic-black)" }}
            >
              {social.icon}
            </motion.a>
          ))}
        </motion.div>

        <motion.p
          className="font-bangers text-base tracking-wide"
          style={{ color: "var(--comic-black)" }}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
        >
          © 2026 — Built with ⚡ and ink.
        </motion.p>
      </div>
    </section>
  );
}
