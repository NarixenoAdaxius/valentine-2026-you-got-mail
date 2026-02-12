import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const { password } = await request.json();
    const editorPassword = process.env.EDITOR_PASSWORD;

    if (!editorPassword) {
      // No password set — allow access (dev mode)
      return NextResponse.json({ success: true });
    }

    if (password === editorPassword) {
      return NextResponse.json({ success: true });
    }

    return NextResponse.json(
      { error: "Invalid password" },
      { status: 401 }
    );
  } catch {
    return NextResponse.json(
      { error: "Bad request" },
      { status: 400 }
    );
  }
}
