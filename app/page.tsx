import HeroSection from "@/components/HeroSection";
import ProjectsSection from "@/components/ProjectsSection";
import WorkSection from "@/components/WorkSection";
import EducationSection from "@/components/EducationSection";
import { getHero, getProjects, getExperience, getEducation } from "@/lib/data";

export const dynamic = "force-dynamic";

export default async function Home() {
  const hero = getHero();
  const projects = getProjects();
  const experience = getExperience();
  const education = getEducation();

  return (
    <main>
      <HeroSection hero={hero} />
      <div className="panel-gap" />
      <ProjectsSection projects={projects} />
      <div className="panel-gap" />
      <WorkSection experience={experience} />
      <div className="panel-gap" />
      <EducationSection education={education} />
    </main>
  );
}
