import { NextRequest, NextResponse } from "next/server";
import { getExperience, saveExperience } from "@/lib/data";
import { isAuthenticated } from "@/lib/auth";
import { Experience } from "@/types";
import { randomUUID } from "crypto";

export async function GET() {
  return NextResponse.json(getExperience());
}

export async function POST(req: NextRequest) {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json();
  const list = getExperience();

  const item: Experience = {
    id: randomUUID(),
    company: body.company || "",
    role: body.role || "",
    period: body.period || "",
    description: body.description || "",
    technologies: Array.isArray(body.technologies) ? body.technologies : [],
  };

  list.push(item);
  saveExperience(list);
  return NextResponse.json(item, { status: 201 });
}
