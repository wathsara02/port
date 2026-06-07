"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import { Project, Experience, Education, Hero } from "@/types";

// ─── Reusable form components ────────────────────────────────────────────────

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-1">
      <label className="font-bangers text-base" style={{ color: "var(--comic-black)" }}>{label}</label>
      {children}
    </div>
  );
}

function Input({ value, onChange, placeholder, type = "text" }: { value: string; onChange: (v: string) => void; placeholder?: string; type?: string }) {
  return (
    <input
      type={type}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      className="comic-input px-3 py-2 text-sm w-full"
    />
  );
}

function Textarea({ value, onChange, placeholder }: { value: string; onChange: (v: string) => void; placeholder?: string }) {
  return (
    <textarea
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      rows={3}
      className="comic-input px-3 py-2 text-sm w-full resize-none"
    />
  );
}

function TagsInput({ value, onChange }: { value: string[]; onChange: (v: string[]) => void }) {
  const [input, setInput] = useState("");
  function add() {
    const trimmed = input.trim();
    if (trimmed && !value.includes(trimmed)) {
      onChange([...value, trimmed]);
    }
    setInput("");
  }
  return (
    <div>
      <div className="flex gap-2 mb-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); add(); } }}
          placeholder="Type and press Enter"
          className="comic-input px-3 py-2 text-sm flex-1"
        />
        <button type="button" onClick={add} className="comic-btn px-3 py-2 text-sm font-bangers" style={{ background: "var(--comic-blue)", color: "white" }}>
          ADD
        </button>
      </div>
      <div className="flex flex-wrap gap-2">
        {value.map((tag) => (
          <span key={tag} className="flex items-center gap-1 comic-panel-sm px-2 py-1 text-xs font-bangers" style={{ background: "var(--comic-yellow)" }}>
            {tag}
            <button type="button" onClick={() => onChange(value.filter((t) => t !== tag))} className="ml-1 font-bold text-red-600 hover:text-red-800">×</button>
          </span>
        ))}
      </div>
    </div>
  );
}

function ConfirmBtn({ onConfirm, label = "DELETE" }: { onConfirm: () => void; label?: string }) {
  const [confirming, setConfirming] = useState(false);
  if (confirming) {
    return (
      <span className="flex gap-2">
        <button className="comic-btn px-3 py-1.5 text-sm font-bangers" style={{ background: "var(--comic-red)", color: "white" }} onClick={onConfirm}>SURE!</button>
        <button className="comic-btn px-3 py-1.5 text-sm font-bangers" style={{ background: "white" }} onClick={() => setConfirming(false)}>CANCEL</button>
      </span>
    );
  }
  return (
    <button className="comic-btn px-3 py-1.5 text-sm font-bangers" style={{ background: "var(--comic-red)", color: "white" }} onClick={() => setConfirming(true)}>
      {label}
    </button>
  );
}

// ─── Hero Editor ──────────────────────────────────────────────────────────────

function HeroEditor({ initial }: { initial: Hero }) {
  const [form, setForm] = useState<Hero>({ ...initial, roles: initial.roles ?? [], techStack: initial.techStack ?? [] });
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  function set(field: keyof Hero) {
    return (v: string) => setForm((f) => ({ ...f, [field]: v }));
  }

  async function save(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    await fetch("/api/hero", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
    setSaving(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }

  return (
    <form onSubmit={save} className="flex flex-col gap-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Field label="NAME"><Input value={form.name} onChange={set("name")} placeholder="Your Name" /></Field>
        <Field label="TITLE"><Input value={form.title} onChange={set("title")} placeholder="Full Stack Developer" /></Field>
      </div>
      <Field label="TAGLINE"><Input value={form.tagline} onChange={set("tagline")} placeholder="Turning coffee into code!" /></Field>
      <Field label="BIO"><Textarea value={form.bio} onChange={set("bio")} placeholder="Write about yourself..." /></Field>
      <Field label="PROFILE IMAGE URL"><Input value={form.imageUrl} onChange={set("imageUrl")} placeholder="https://..." /></Field>
      <Field label="ROLES (cycling animation — e.g. DEVELOPER, DESIGNER, HERO)">
        <TagsInput value={form.roles} onChange={(v) => setForm((f) => ({ ...f, roles: v }))} />
      </Field>
      <Field label="TECH STACK (marquee strip)">
        <TagsInput value={form.techStack} onChange={(v) => setForm((f) => ({ ...f, techStack: v }))} />
      </Field>
      <div className="flex justify-end">
        <button type="submit" disabled={saving} className="comic-btn px-6 py-3 font-bangers text-lg" style={{ background: saved ? "green" : "var(--comic-blue)", color: "white" }}>
          {saving ? "SAVING..." : saved ? "SAVED! ✓" : "SAVE HERO"}
        </button>
      </div>
    </form>
  );
}

// ─── GitHub Importer ──────────────────────────────────────────────────────────

interface GitHubRepo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  topics: string[];
  language: string | null;
  stargazers_count: number;
  fork: boolean;
}

function GitHubImporter({
  existingUrls,
  onImport,
  onClose,
}: {
  existingUrls: Set<string>;
  onImport: (data: Omit<Project, "id">) => Promise<void>;
  onClose: () => void;
}) {
  const [username, setUsername] = useState("");
  const [repos, setRepos] = useState<GitHubRepo[]>([]);
  const [selected, setSelected] = useState<Set<number>>(new Set());
  const [fetching, setFetching] = useState(false);
  const [importing, setImporting] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState(0);

  async function fetchRepos() {
    if (!username.trim()) return;
    setFetching(true);
    setError("");
    setRepos([]);
    setSelected(new Set());
    setDone(0);
    try {
      const res = await fetch(
        `https://api.github.com/users/${username.trim()}/repos?sort=updated&per_page=50&type=public`
      );
      if (res.status === 404) throw new Error("User not found on GitHub");
      if (res.status === 403) throw new Error("Rate limit hit — try again in a minute");
      if (!res.ok) throw new Error(`GitHub returned ${res.status}`);
      const data: GitHubRepo[] = await res.json();
      setRepos(data.filter((r) => !r.fork));
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to fetch");
    } finally {
      setFetching(false);
    }
  }

  const importable = repos.filter((r) => !existingUrls.has(r.html_url));

  function toggleRepo(id: number) {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  function toggleAll() {
    if (selected.size === importable.length) setSelected(new Set());
    else setSelected(new Set(importable.map((r) => r.id)));
  }

  async function importSelected() {
    setImporting(true);
    let count = 0;
    for (const repo of repos.filter((r) => selected.has(r.id))) {
      await onImport({
        title: repo.name,
        description: repo.description || "",
        githubUrl: repo.html_url,
        liveUrl: repo.homepage || "",
        imageUrl: "",
        tags: [
          ...(repo.topics || []),
          ...(repo.language ? [repo.language] : []),
        ],
        featured: false,
      });
      count++;
    }
    setDone(count);
    setSelected(new Set());
    setImporting(false);
  }

  return (
    <div className="comic-panel p-5 flex flex-col gap-4" style={{ background: "#eef4ff" }}>
      <div className="flex items-center justify-between">
        <h4 className="font-bangers text-xl" style={{ color: "var(--comic-blue)" }}>
          ⚡ IMPORT FROM GITHUB
        </h4>
        <button
          type="button"
          onClick={onClose}
          className="comic-btn px-3 py-1 font-bangers text-sm"
          style={{ background: "white" }}
        >
          ✕ CLOSE
        </button>
      </div>

      {/* Username row */}
      <div className="flex gap-2">
        <input
          type="text"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && fetchRepos()}
          placeholder="GitHub username..."
          className="comic-input px-3 py-2 text-sm flex-1"
        />
        <button
          type="button"
          onClick={fetchRepos}
          disabled={fetching || !username.trim()}
          className="comic-btn px-4 py-2 font-bangers text-sm"
          style={{
            background: "var(--comic-blue)",
            color: "white",
            opacity: !username.trim() ? 0.5 : 1,
          }}
        >
          {fetching ? "FETCHING..." : "FETCH REPOS"}
        </button>
      </div>

      {error && (
        <p className="font-bangers text-base" style={{ color: "var(--comic-red)" }}>
          ⚠ {error}
        </p>
      )}

      {done > 0 && (
        <p className="font-bangers text-base" style={{ color: "green" }}>
          ✓ {done} {done === 1 ? "REPO" : "REPOS"} IMPORTED!
        </p>
      )}

      {repos.length > 0 && (
        <>
          {/* Select all + import button */}
          <div className="flex items-center justify-between flex-wrap gap-2">
            <label className="flex items-center gap-2 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={selected.size === importable.length && importable.length > 0}
                onChange={toggleAll}
                className="w-4 h-4"
              />
              <span className="font-bangers text-sm">
                SELECT ALL ({importable.length} available)
              </span>
            </label>
            {selected.size > 0 && (
              <button
                type="button"
                onClick={importSelected}
                disabled={importing}
                className="comic-btn px-4 py-2 font-bangers text-sm"
                style={{ background: "var(--comic-blue)", color: "white" }}
              >
                {importing ? "IMPORTING..." : `IMPORT ${selected.size} SELECTED`}
              </button>
            )}
          </div>

          {/* Repo list */}
          <div className="flex flex-col gap-2 max-h-72 overflow-y-auto pr-1">
            {repos.map((repo) => {
              const alreadyImported = existingUrls.has(repo.html_url);
              return (
                <label
                  key={repo.id}
                  className={`flex items-start gap-3 p-3 comic-panel-sm ${alreadyImported ? "opacity-40" : "cursor-pointer"}`}
                  style={{ background: "white" }}
                >
                  <input
                    type="checkbox"
                    disabled={alreadyImported}
                    checked={selected.has(repo.id)}
                    onChange={() => toggleRepo(repo.id)}
                    className="w-4 h-4 mt-0.5 flex-shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-bangers text-base" style={{ color: "var(--comic-blue)" }}>
                        {repo.name}
                      </span>
                      {repo.language && (
                        <span
                          className="text-xs font-bangers comic-panel-sm px-1.5 py-0.5"
                          style={{ background: "var(--comic-bg)" }}
                        >
                          {repo.language}
                        </span>
                      )}
                      {repo.stargazers_count > 0 && (
                        <span className="text-xs" style={{ fontFamily: "'Comic Neue', cursive" }}>
                          ★ {repo.stargazers_count}
                        </span>
                      )}
                      {alreadyImported && (
                        <span className="text-xs font-bangers" style={{ color: "var(--comic-red)" }}>
                          IMPORTED
                        </span>
                      )}
                    </div>
                    {repo.description && (
                      <p
                        className="text-xs mt-0.5 line-clamp-1"
                        style={{ fontFamily: "'Comic Neue', cursive" }}
                      >
                        {repo.description}
                      </p>
                    )}
                  </div>
                </label>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}

// ─── Project CRUD ─────────────────────────────────────────────────────────────

const emptyProject = (): Omit<Project, "id"> => ({
  title: "", description: "", githubUrl: "", liveUrl: "", imageUrl: "", tags: [], featured: false,
});

function ProjectForm({ initial, onSave, onCancel }: {
  initial?: Project;
  onSave: (data: Omit<Project, "id">) => Promise<void>;
  onCancel: () => void;
}) {
  const [form, setForm] = useState<Omit<Project, "id">>(initial ? { ...initial } : emptyProject());
  const [saving, setSaving] = useState(false);

  function set(field: keyof Omit<Project, "id">) {
    return (v: string | string[] | boolean) => setForm((f) => ({ ...f, [field]: v }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    await onSave(form);
    setSaving(false);
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Field label="TITLE *"><Input value={form.title} onChange={set("title") as (v: string) => void} placeholder="Project Name" /></Field>
        <Field label="GITHUB URL"><Input value={form.githubUrl} onChange={set("githubUrl") as (v: string) => void} placeholder="https://github.com/..." /></Field>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Field label="LIVE URL"><Input value={form.liveUrl} onChange={set("liveUrl") as (v: string) => void} placeholder="https://..." /></Field>
        <Field label="IMAGE URL"><Input value={form.imageUrl} onChange={set("imageUrl") as (v: string) => void} placeholder="https://..." /></Field>
      </div>
      <Field label="DESCRIPTION"><Textarea value={form.description} onChange={set("description") as (v: string) => void} placeholder="What does this project do?" /></Field>
      <Field label="TAGS"><TagsInput value={form.tags} onChange={set("tags") as (v: string[]) => void} /></Field>
      <label className="flex items-center gap-3 cursor-pointer">
        <input type="checkbox" checked={form.featured} onChange={(e) => setForm((f) => ({ ...f, featured: e.target.checked }))} className="w-5 h-5" />
        <span className="font-bangers text-base">FEATURED PROJECT</span>
      </label>
      <div className="flex gap-3 justify-end">
        <button type="button" onClick={onCancel} className="comic-btn px-5 py-2 font-bangers text-base" style={{ background: "white" }}>CANCEL</button>
        <button type="submit" disabled={saving} className="comic-btn px-5 py-2 font-bangers text-base" style={{ background: "var(--comic-blue)", color: "white" }}>
          {saving ? "SAVING..." : initial ? "UPDATE" : "ADD PROJECT"}
        </button>
      </div>
    </form>
  );
}

function ProjectsManager({ initial }: { initial: Project[] }) {
  const [projects, setProjects] = useState<Project[]>(initial);
  const [adding, setAdding] = useState(false);
  const [editing, setEditing] = useState<string | null>(null);
  const [showGitHub, setShowGitHub] = useState(false);

  async function handleAdd(data: Omit<Project, "id">) {
    const res = await fetch("/api/projects", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
    const p = await res.json();
    setProjects((prev) => [...prev, p]);
    setAdding(false);
  }

  async function handleUpdate(id: string, data: Omit<Project, "id">) {
    const res = await fetch(`/api/projects/${id}`, { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
    const p = await res.json();
    setProjects((prev) => prev.map((x) => x.id === id ? p : x));
    setEditing(null);
  }

  async function handleDelete(id: string) {
    await fetch(`/api/projects/${id}`, { method: "DELETE" });
    setProjects((prev) => prev.filter((x) => x.id !== id));
  }

  return (
    <div className="flex flex-col gap-4">
      {projects.map((p) => (
        <div key={p.id} className="comic-panel p-4" style={{ background: "white" }}>
          {editing === p.id ? (
            <ProjectForm initial={p} onSave={(data) => handleUpdate(p.id, data)} onCancel={() => setEditing(null)} />
          ) : (
            <div className="flex items-start gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="font-bangers text-xl" style={{ color: "var(--comic-blue)" }}>{p.title}</span>
                  {p.featured && <span className="comic-panel-sm px-2 py-0.5 text-xs font-bangers" style={{ background: "var(--comic-yellow)" }}>★ FEATURED</span>}
                </div>
                <p className="text-sm mt-1 line-clamp-2" style={{ fontFamily: "'Comic Neue', cursive" }}>{p.description}</p>
                <div className="flex gap-2 flex-wrap mt-2">
                  {p.tags.map((t) => <span key={t} className="text-xs font-bangers comic-panel-sm px-1.5 py-0.5" style={{ background: "var(--comic-bg)" }}>{t}</span>)}
                </div>
              </div>
              <div className="flex gap-2 flex-shrink-0">
                <button className="comic-btn px-3 py-1.5 text-sm font-bangers" style={{ background: "var(--comic-blue)", color: "white" }} onClick={() => setEditing(p.id)}>EDIT</button>
                <ConfirmBtn onConfirm={() => handleDelete(p.id)} />
              </div>
            </div>
          )}
        </div>
      ))}

      {adding && (
        <div className="comic-panel p-4" style={{ background: "#f0f4ff" }}>
          <h4 className="font-bangers text-lg mb-3" style={{ color: "var(--comic-blue)" }}>NEW PROJECT</h4>
          <ProjectForm onSave={handleAdd} onCancel={() => setAdding(false)} />
        </div>
      )}

      {showGitHub && (
        <GitHubImporter
          existingUrls={new Set(projects.map((p) => p.githubUrl).filter(Boolean))}
          onImport={handleAdd}
          onClose={() => setShowGitHub(false)}
        />
      )}

      {!adding && !showGitHub && (
        <div className="flex gap-3">
          <button
            onClick={() => setAdding(true)}
            className="comic-btn py-3 font-bangers text-lg flex-1"
            style={{ background: "var(--comic-yellow)", color: "var(--comic-black)" }}
          >
            + ADD NEW PROJECT
          </button>
          <button
            onClick={() => setShowGitHub(true)}
            className="comic-btn py-3 font-bangers text-lg flex-1"
            style={{ background: "var(--comic-blue)", color: "white" }}
          >
            ⚡ IMPORT FROM GITHUB
          </button>
        </div>
      )}
    </div>
  );
}

// ─── Experience CRUD ──────────────────────────────────────────────────────────

const emptyExp = (): Omit<Experience, "id"> => ({ company: "", role: "", period: "", description: "", technologies: [] });

function ExperienceForm({ initial, onSave, onCancel }: {
  initial?: Experience;
  onSave: (data: Omit<Experience, "id">) => Promise<void>;
  onCancel: () => void;
}) {
  const [form, setForm] = useState<Omit<Experience, "id">>(initial ? { ...initial } : emptyExp());
  const [saving, setSaving] = useState(false);

  function set(field: keyof Omit<Experience, "id">) {
    return (v: string | string[]) => setForm((f) => ({ ...f, [field]: v }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    await onSave(form);
    setSaving(false);
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Field label="COMPANY *"><Input value={form.company} onChange={set("company") as (v: string) => void} placeholder="Company Name" /></Field>
        <Field label="ROLE *"><Input value={form.role} onChange={set("role") as (v: string) => void} placeholder="Senior Developer" /></Field>
      </div>
      <Field label="PERIOD"><Input value={form.period} onChange={set("period") as (v: string) => void} placeholder="2022 – Present" /></Field>
      <Field label="DESCRIPTION"><Textarea value={form.description} onChange={set("description") as (v: string) => void} placeholder="What did you do here?" /></Field>
      <Field label="TECHNOLOGIES"><TagsInput value={form.technologies} onChange={set("technologies") as (v: string[]) => void} /></Field>
      <div className="flex gap-3 justify-end">
        <button type="button" onClick={onCancel} className="comic-btn px-5 py-2 font-bangers text-base" style={{ background: "white" }}>CANCEL</button>
        <button type="submit" disabled={saving} className="comic-btn px-5 py-2 font-bangers text-base" style={{ background: "var(--comic-red)", color: "white" }}>
          {saving ? "SAVING..." : initial ? "UPDATE" : "ADD EXPERIENCE"}
        </button>
      </div>
    </form>
  );
}

function ExperienceManager({ initial }: { initial: Experience[] }) {
  const [list, setList] = useState<Experience[]>(initial);
  const [adding, setAdding] = useState(false);
  const [editing, setEditing] = useState<string | null>(null);

  async function handleAdd(data: Omit<Experience, "id">) {
    const res = await fetch("/api/experience", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
    const item = await res.json();
    setList((prev) => [...prev, item]);
    setAdding(false);
  }

  async function handleUpdate(id: string, data: Omit<Experience, "id">) {
    const res = await fetch(`/api/experience/${id}`, { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
    const item = await res.json();
    setList((prev) => prev.map((x) => x.id === id ? item : x));
    setEditing(null);
  }

  async function handleDelete(id: string) {
    await fetch(`/api/experience/${id}`, { method: "DELETE" });
    setList((prev) => prev.filter((x) => x.id !== id));
  }

  return (
    <div className="flex flex-col gap-4">
      {list.map((exp) => (
        <div key={exp.id} className="comic-panel p-4" style={{ background: "white" }}>
          {editing === exp.id ? (
            <ExperienceForm initial={exp} onSave={(data) => handleUpdate(exp.id, data)} onCancel={() => setEditing(null)} />
          ) : (
            <div className="flex items-start gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="font-bangers text-xl" style={{ color: "var(--comic-red)" }}>{exp.role}</span>
                  <span className="font-bangers text-lg" style={{ color: "var(--comic-blue)" }}>@ {exp.company}</span>
                  <span className="comic-panel-sm px-2 py-0.5 text-xs font-bangers" style={{ background: "var(--comic-yellow)" }}>{exp.period}</span>
                </div>
                <p className="text-sm mt-1 line-clamp-2" style={{ fontFamily: "'Comic Neue', cursive" }}>{exp.description}</p>
                <div className="flex gap-2 flex-wrap mt-2">
                  {exp.technologies.map((t) => <span key={t} className="text-xs font-bangers comic-panel-sm px-1.5 py-0.5" style={{ background: "var(--comic-bg)" }}>{t}</span>)}
                </div>
              </div>
              <div className="flex gap-2 flex-shrink-0">
                <button className="comic-btn px-3 py-1.5 text-sm font-bangers" style={{ background: "var(--comic-blue)", color: "white" }} onClick={() => setEditing(exp.id)}>EDIT</button>
                <ConfirmBtn onConfirm={() => handleDelete(exp.id)} />
              </div>
            </div>
          )}
        </div>
      ))}

      {adding ? (
        <div className="comic-panel p-4" style={{ background: "#fff0f0" }}>
          <h4 className="font-bangers text-lg mb-3" style={{ color: "var(--comic-red)" }}>NEW EXPERIENCE</h4>
          <ExperienceForm onSave={handleAdd} onCancel={() => setAdding(false)} />
        </div>
      ) : (
        <button onClick={() => setAdding(true)} className="comic-btn py-3 font-bangers text-lg w-full" style={{ background: "var(--comic-yellow)", color: "var(--comic-black)" }}>
          + ADD NEW EXPERIENCE
        </button>
      )}
    </div>
  );
}

// ─── Education CRUD ───────────────────────────────────────────────────────────

const emptyEdu = (): Omit<Education, "id"> => ({ institution: "", degree: "", period: "", description: "" });

function EducationForm({ initial, onSave, onCancel }: {
  initial?: Education;
  onSave: (data: Omit<Education, "id">) => Promise<void>;
  onCancel: () => void;
}) {
  const [form, setForm] = useState<Omit<Education, "id">>(initial ? { ...initial } : emptyEdu());
  const [saving, setSaving] = useState(false);

  function set(field: keyof Omit<Education, "id">) {
    return (v: string) => setForm((f) => ({ ...f, [field]: v }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    await onSave(form);
    setSaving(false);
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Field label="INSTITUTION *"><Input value={form.institution} onChange={set("institution")} placeholder="University of Heroes" /></Field>
        <Field label="DEGREE *"><Input value={form.degree} onChange={set("degree")} placeholder="B.Sc. Computer Science" /></Field>
      </div>
      <Field label="PERIOD"><Input value={form.period} onChange={set("period")} placeholder="2016 – 2020" /></Field>
      <Field label="DESCRIPTION"><Textarea value={form.description} onChange={set("description")} placeholder="What did you study?" /></Field>
      <div className="flex gap-3 justify-end">
        <button type="button" onClick={onCancel} className="comic-btn px-5 py-2 font-bangers text-base" style={{ background: "white" }}>CANCEL</button>
        <button type="submit" disabled={saving} className="comic-btn px-5 py-2 font-bangers text-base" style={{ background: "var(--comic-blue)", color: "white" }}>
          {saving ? "SAVING..." : initial ? "UPDATE" : "ADD EDUCATION"}
        </button>
      </div>
    </form>
  );
}

function EducationManager({ initial }: { initial: Education[] }) {
  const [list, setList] = useState<Education[]>(initial);
  const [adding, setAdding] = useState(false);
  const [editing, setEditing] = useState<string | null>(null);

  async function handleAdd(data: Omit<Education, "id">) {
    const res = await fetch("/api/education", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
    const item = await res.json();
    setList((prev) => [...prev, item]);
    setAdding(false);
  }

  async function handleUpdate(id: string, data: Omit<Education, "id">) {
    const res = await fetch(`/api/education/${id}`, { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
    const item = await res.json();
    setList((prev) => prev.map((x) => x.id === id ? item : x));
    setEditing(null);
  }

  async function handleDelete(id: string) {
    await fetch(`/api/education/${id}`, { method: "DELETE" });
    setList((prev) => prev.filter((x) => x.id !== id));
  }

  return (
    <div className="flex flex-col gap-4">
      {list.map((edu) => (
        <div key={edu.id} className="comic-panel p-4" style={{ background: "white" }}>
          {editing === edu.id ? (
            <EducationForm initial={edu} onSave={(data) => handleUpdate(edu.id, data)} onCancel={() => setEditing(null)} />
          ) : (
            <div className="flex items-start gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="font-bangers text-xl" style={{ color: "var(--comic-blue)" }}>{edu.institution}</span>
                  <span className="comic-panel-sm px-2 py-0.5 text-xs font-bangers" style={{ background: "var(--comic-yellow)" }}>{edu.period}</span>
                </div>
                <p className="font-bangers text-base mt-1">{edu.degree}</p>
                <p className="text-sm mt-1 line-clamp-2" style={{ fontFamily: "'Comic Neue', cursive" }}>{edu.description}</p>
              </div>
              <div className="flex gap-2 flex-shrink-0">
                <button className="comic-btn px-3 py-1.5 text-sm font-bangers" style={{ background: "var(--comic-blue)", color: "white" }} onClick={() => setEditing(edu.id)}>EDIT</button>
                <ConfirmBtn onConfirm={() => handleDelete(edu.id)} />
              </div>
            </div>
          )}
        </div>
      ))}

      {adding ? (
        <div className="comic-panel p-4" style={{ background: "#f0f4ff" }}>
          <h4 className="font-bangers text-lg mb-3" style={{ color: "var(--comic-blue)" }}>NEW EDUCATION</h4>
          <EducationForm onSave={handleAdd} onCancel={() => setAdding(false)} />
        </div>
      ) : (
        <button onClick={() => setAdding(true)} className="comic-btn py-3 font-bangers text-lg w-full" style={{ background: "var(--comic-yellow)", color: "var(--comic-black)" }}>
          + ADD NEW EDUCATION
        </button>
      )}
    </div>
  );
}

// ─── Main Dashboard ───────────────────────────────────────────────────────────

type Tab = "hero" | "projects" | "experience" | "education";

interface DashboardData {
  hero: Hero;
  projects: Project[];
  experience: Experience[];
  education: Education[];
}

export default function AdminDashboard() {
  const [tab, setTab] = useState<Tab>("hero");
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  const fetchData = useCallback(async () => {
    const [hero, projects, experience, education] = await Promise.all([
      fetch("/api/hero").then((r) => r.json()),
      fetch("/api/projects").then((r) => r.json()),
      fetch("/api/experience").then((r) => r.json()),
      fetch("/api/education").then((r) => r.json()),
    ]);
    setData({ hero, projects, experience, education });
    setLoading(false);
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/admin");
  }

  const tabs: { id: Tab; label: string; color: string }[] = [
    { id: "hero", label: "HERO INFO", color: "var(--comic-red)" },
    { id: "projects", label: "PROJECTS", color: "var(--comic-blue)" },
    { id: "experience", label: "EXPERIENCE", color: "var(--comic-red)" },
    { id: "education", label: "EDUCATION", color: "var(--comic-blue)" },
  ];

  return (
    <div className="min-h-screen" style={{ background: "var(--comic-bg)" }}>
      {/* Top bar */}
      <div className="sticky top-0 z-50" style={{ background: "var(--comic-black)", borderBottom: "3px solid var(--comic-yellow)" }}>
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <span className="font-bangers text-2xl md:text-3xl" style={{ color: "var(--comic-yellow)" }}>
              ★ ADMIN HQ
            </span>
            <a href="/" className="font-bangers text-sm md:text-base underline" style={{ color: "var(--comic-light-blue)" }}>
              ← VIEW PORTFOLIO
            </a>
          </div>
          <button onClick={handleLogout} className="comic-btn px-4 py-2 font-bangers text-sm md:text-base" style={{ background: "var(--comic-red)", color: "white" }}>
            LOGOUT
          </button>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Tab bar */}
        <div className="flex flex-wrap gap-2 mb-8">
          {tabs.map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className="comic-btn px-5 py-2.5 font-bangers text-lg md:text-xl"
              style={{
                background: tab === t.id ? t.color : "white",
                color: tab === t.id ? "white" : "var(--comic-black)",
                transform: tab === t.id ? "translate(2px, 2px)" : undefined,
                boxShadow: tab === t.id ? "2px 2px 0px var(--comic-black)" : undefined,
              }}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Content */}
        {loading ? (
          <div className="comic-panel p-12 text-center" style={{ background: "white" }}>
            <p className="font-bangers text-4xl" style={{ color: "var(--comic-blue)" }}>LOADING...</p>
          </div>
        ) : !data ? null : (
          <div className="comic-panel p-6" style={{ background: "var(--comic-yellow)" }}>
            {/* Section header */}
            <div className="mb-6 pb-4" style={{ borderBottom: "3px solid var(--comic-black)" }}>
              <h2 className="font-bangers text-3xl md:text-4xl" style={{ color: tab === "hero" || tab === "experience" ? "var(--comic-red)" : "var(--comic-blue)" }}>
                {tabs.find((t) => t.id === tab)?.label}
              </h2>
            </div>

            {tab === "hero" && <HeroEditor initial={data.hero} />}
            {tab === "projects" && <ProjectsManager initial={data.projects} />}
            {tab === "experience" && <ExperienceManager initial={data.experience} />}
            {tab === "education" && <EducationManager initial={data.education} />}
          </div>
        )}
      </div>
    </div>
  );
}
