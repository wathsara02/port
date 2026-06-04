import { NextRequest, NextResponse } from "next/server";
import { getProjects, saveProjects } from "@/lib/data";
import { isAuthenticated } from "@/lib/auth";
import { Project } from "@/types";
import { randomUUID } from "crypto";

export async function GET() {
  return NextResponse.json(getProjects());
}

export async function POST(req: NextRequest) {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json();
  const projects = getProjects();

  const newProject: Project = {
    id: randomUUID(),
    title: body.title || "",
    description: body.description || "",
    githubUrl: body.githubUrl || "",
    liveUrl: body.liveUrl || "",
    imageUrl: body.imageUrl || "",
    tags: Array.isArray(body.tags) ? body.tags : [],
    featured: Boolean(body.featured),
  };

  projects.push(newProject);
  saveProjects(projects);

  return NextResponse.json(newProject, { status: 201 });
}
