import fs from "fs";
import path from "path";
import { Project, Experience, Education, Hero } from "@/types";

const dataDir = path.join(process.cwd(), "data");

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
  return readJSON<Experience[]>("experience.json");
}

export function saveExperience(experience: Experience[]): void {
  writeJSON("experience.json", experience);
}

export function getEducation(): Education[] {
  return readJSON<Education[]>("education.json");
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
