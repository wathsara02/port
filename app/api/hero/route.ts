import { NextRequest, NextResponse } from "next/server";
import { getHero, saveHero } from "@/lib/data";
import { isAuthenticated } from "@/lib/auth";

export async function GET() {
  return NextResponse.json(getHero());
}

export async function PUT(req: NextRequest) {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json();
  const current = getHero();

  const updated = {
    name: body.name ?? current.name,
    title: body.title ?? current.title,
    tagline: body.tagline ?? current.tagline,
    bio: body.bio ?? current.bio,
    imageUrl: body.imageUrl ?? current.imageUrl,
    roles: body.roles ?? current.roles ?? [],
    techStack: body.techStack ?? current.techStack ?? [],
  };

  saveHero(updated);
  return NextResponse.json(updated);
}
