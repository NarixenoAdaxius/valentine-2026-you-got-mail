import { NextRequest, NextResponse } from "next/server";
import { getExperienceBySlug } from "@/lib/experienceRepo";

type RouteContext = { params: Promise<{ slug: string }> };

export async function GET(
  _request: NextRequest,
  context: RouteContext
) {
  try {
    const { slug } = await context.params;
    const experience = await getExperienceBySlug(slug);
    if (!experience) {
      return NextResponse.json(
        { error: "Experience not found" },
        { status: 404 }
      );
    }
    return NextResponse.json(experience);
  } catch (error) {
    console.error("GET /api/experience/by-slug/[slug] error:", error);
    return NextResponse.json(
      { error: "Failed to get experience" },
      { status: 500 }
    );
  }
}
