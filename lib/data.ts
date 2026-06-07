import fs from "fs";
import path from "path";
import { Project, Experience, Education, Hero } from "@/types";

const dataDir = path.join(process.cwd(), "data");

// Parses "2020 – Present" or "2018 – 2022" → end year (Present = 9999)
function periodEndYear(period: string): number {
  const end = period.split(/[-–—]/).pop()?.trim() ?? "";
  if (/present/i.test(end)) return 9999;
  const y = parseInt(end);
  return isNaN(y) ? 0 : y;
}

function periodStartYear(period: string): number {
  const start = period.split(/[-–—]/)[0]?.trim() ?? "";
  const y = parseInt(start);
  return isNaN(y) ? 0 : y;
}

function byDateDesc(a: { period: string }, b: { period: string }): number {
  const endDiff = periodEndYear(b.period) - periodEndYear(a.period);
  return endDiff !== 0 ? endDiff : periodStartYear(b.period) - periodStartYear(a.period);
}

function readJSON<T>(filename: string): T {
  const file = path.join(dataDir, filename);
  return JSON.parse(fs.readFileSync(file, "utf-8")) as T;
}

function writeJSON<T>(filename: string, data: T): void {
  const file = path.join(dataDir, filename);
  fs.writeFileSync(file, JSON.stringify(data, null, 2), "utf-8");
}

export function getProjects(): Project[] {
  return readJSON<Project[]>("projects.json");
}

export function saveProjects(projects: Project[]): void {
  writeJSON("projects.json", projects);
}

export function getExperience(): Experience[] {
  return readJSON<Experience[]>("experience.json").sort(byDateDesc);
}

export function saveExperience(experience: Experience[]): void {
  writeJSON("experience.json", experience);
}

export function getEducation(): Education[] {
  return readJSON<Education[]>("education.json").sort(byDateDesc);
}

export function saveEducation(education: Education[]): void {
  writeJSON("education.json", education);
}

export function getHero(): Hero {
  return readJSON<Hero>("hero.json");
}

export function saveHero(hero: Hero): void {
  writeJSON("hero.json", hero);
}
