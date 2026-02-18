import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  const auth = request.cookies.get("auth")?.value;
  const { pathname } = request.nextUrl;

  // Always allow auth API
  if (pathname.startsWith("/api/auth")) {
    return NextResponse.next();
  }

  // Allow login page
  if (pathname === "/") {
    return NextResponse.next();
  }

  // Protect dashboard + other app pages
  if (
    pathname.startsWith("/dashboard") ||
    pathname.startsWith("/settings") ||
    pathname.startsWith("/users") ||
    pathname.startsWith("/payments") ||
    pathname.startsWith("/plots") ||
    pathname.startsWith("/reports") ||
    pathname.startsWith("/lease-records")
  ) {
    if (!auth) {
      return NextResponse.redirect(new URL("/", request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/dashboard/:path*",
    "/settings/:path*",
    "/users/:path*",
    "/payments/:path*",
    "/plots/:path*",
    "/reports/:path*",
    "/lease-records/:path*",
  ],
};

