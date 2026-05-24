import { NextRequest, NextResponse } from "next/server";

export function middleware(req: NextRequest) {
  const token = req.cookies.get("token")?.value;

  const isDashboardRoute =
    req.nextUrl.pathname.startsWith("/dashboard");

  const isAuthPage =
    req.nextUrl.pathname === "/login" ||
    req.nextUrl.pathname === "/register";

  // Protect dashboard routes
  if (!token && isDashboardRoute) {
    return NextResponse.redirect(
      new URL("/login", req.url)
    );
  }

  // Prevent logged-in users from auth pages
  if (token && isAuthPage) {
    return NextResponse.redirect(
      new URL("/dashboard", req.url)
    );
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/dashboard/:path*",
    "/login",
    "/register",
  ],
};