import { NextRequest, NextResponse } from "next/server";
import { getProjects, saveProjects } from "@/lib/data";
import { isAuthenticated } from "@/lib/auth";

export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;
  const body = await req.json();
  const projects = getProjects();
  const idx = projects.findIndex((p) => p.id === id);

  if (idx === -1) return NextResponse.json({ error: "Not found" }, { status: 404 });

  projects[idx] = {
    ...projects[idx],
    title: body.title ?? projects[idx].title,
    description: body.description ?? projects[idx].description,
    githubUrl: body.githubUrl ?? projects[idx].githubUrl,
    liveUrl: body.liveUrl ?? projects[idx].liveUrl,
    imageUrl: body.imageUrl ?? projects[idx].imageUrl,
    tags: Array.isArray(body.tags) ? body.tags : projects[idx].tags,
    featured: body.featured !== undefined ? Boolean(body.featured) : projects[idx].featured,
  };

  saveProjects(projects);
  return NextResponse.json(projects[idx]);
}

export async function DELETE(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;
  const projects = getProjects().filter((p) => p.id !== id);
  saveProjects(projects);
  return NextResponse.json({ ok: true });
}
