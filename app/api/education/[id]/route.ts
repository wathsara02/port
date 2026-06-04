import { NextRequest, NextResponse } from "next/server";
import { getEducation, saveEducation } from "@/lib/data";
import { isAuthenticated } from "@/lib/auth";

export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;
  const body = await req.json();
  const list = getEducation();
  const idx = list.findIndex((e) => e.id === id);

  if (idx === -1) return NextResponse.json({ error: "Not found" }, { status: 404 });

  list[idx] = {
    ...list[idx],
    institution: body.institution ?? list[idx].institution,
    degree: body.degree ?? list[idx].degree,
    period: body.period ?? list[idx].period,
    description: body.description ?? list[idx].description,
  };

  saveEducation(list);
  return NextResponse.json(list[idx]);
}

export async function DELETE(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;
  saveEducation(getEducation().filter((e) => e.id !== id));
  return NextResponse.json({ ok: true });
}
