import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const body = await req.json();

  const username = body.username?.trim().toLowerCase();
  const password = body.password?.trim();

  // TEMP validation
  if (username === "admin" && password === "admin@123") {
    const response = NextResponse.json({ success: true });

    response.cookies.set("auth", "true", {
      httpOnly: true,
      path: "/",
      sameSite: "lax",
    });

    return response;
  }

  return NextResponse.json(
    { success: false, message: "Invalid credentials" },
    { status: 401 }
  );
}

