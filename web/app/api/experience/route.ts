import { NextRequest, NextResponse } from "next/server";
import {
  createExperience,
  listExperiences,
} from "@/lib/experienceRepo";

export async function GET() {
  try {
    const experiences = await listExperiences();
    return NextResponse.json(experiences);
  } catch (error) {
    console.error("GET /api/experience error:", error);
    return NextResponse.json(
      { error: "Failed to list experiences" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { password, ...data } = body;

    if (!data.title) {
      return NextResponse.json(
        { error: "Title is required" },
        { status: 400 }
      );
    }

    const experience = await createExperience(data, password);
    return NextResponse.json(experience, { status: 201 });
  } catch (error) {
    console.error("POST /api/experience error:", error);
    return NextResponse.json(
      { error: "Failed to create experience" },
      { status: 500 }
    );
  }
}
