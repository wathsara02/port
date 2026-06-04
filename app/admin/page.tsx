"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function AdminLoginPage() {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");

    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    });

    if (res.ok) {
      router.push("/admin/dashboard");
    } else {
      setError("WRONG PASSWORD! TRY AGAIN!");
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden" style={{ background: "var(--comic-blue)" }}>
      {/* Halftone bg */}
      <div className="absolute inset-0 halftone opacity-30 pointer-events-none" />

      {/* Decorative action words */}
      <span className="absolute top-16 left-8 font-bangers text-6xl rotate-[-15deg] select-none" style={{ color: "var(--comic-yellow)", WebkitTextStroke: "2px var(--comic-black)", opacity: 0.5 }}>
        STOP!
      </span>
      <span className="absolute bottom-16 right-8 font-bangers text-6xl rotate-[10deg] select-none" style={{ color: "var(--comic-red)", WebkitTextStroke: "2px var(--comic-black)", opacity: 0.5 }}>
        HALT!
      </span>

      {/* Login box */}
      <div className="relative z-10 w-full max-w-md px-4">
        {/* Title badge */}
        <div className="flex justify-center mb-8">
          <div className="comic-panel px-8 py-4 rotate-[-2deg]" style={{ background: "var(--comic-red)" }}>
            <h1 className="font-bangers text-4xl md:text-5xl text-white tracking-wide" style={{ WebkitTextStroke: "1.5px var(--comic-black)" }}>
              ADMIN ZONE
            </h1>
          </div>
        </div>

        {/* Form panel */}
        <div className="comic-panel p-8" style={{ background: "var(--comic-yellow)" }}>
          {/* Secret identity text */}
          <div className="speech-bubble p-4 mb-6">
            <p className="font-bangers text-xl" style={{ color: "var(--comic-blue)" }}>
              Prove your identity, hero! Enter the secret password:
            </p>
          </div>

          <form onSubmit={handleLogin} className="flex flex-col gap-5">
            <div>
              <label className="font-bangers text-xl block mb-2" style={{ color: "var(--comic-black)" }}>
                PASSWORD:
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="comic-input w-full px-4 py-3 text-lg"
                placeholder="••••••••"
                required
                autoFocus
              />
            </div>

            {error && (
              <div className="comic-panel-sm p-3 text-center" style={{ background: "var(--comic-red)", color: "white" }}>
                <p className="font-bangers text-xl">{error}</p>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="comic-btn py-4 text-2xl"
              style={{ background: loading ? "#ccc" : "var(--comic-blue)", color: "white" }}
            >
              {loading ? "CHECKING..." : "ENTER! →"}
            </button>
          </form>
        </div>

        {/* Back link */}
        <div className="text-center mt-6">
          <a href="/" className="font-bangers text-xl underline" style={{ color: "var(--comic-yellow)" }}>
            ← BACK TO PORTFOLIO
          </a>
        </div>
      </div>
    </div>
  );
}
