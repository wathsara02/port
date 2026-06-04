import { NextRequest, NextResponse } from "next/server";
import { getEducation, saveEducation } from "@/lib/data";
import { isAuthenticated } from "@/lib/auth";
import { Education } from "@/types";
import { randomUUID } from "crypto";

export async function GET() {
  return NextResponse.json(getEducation());
}

export async function POST(req: NextRequest) {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json();
  const list = getEducation();

  const item: Education = {
    id: randomUUID(),
    institution: body.institution || "",
    degree: body.degree || "",
    period: body.period || "",
    description: body.description || "",
  };

  list.push(item);
  saveEducation(list);
  return NextResponse.json(item, { status: 201 });
}
