import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { isAdminRequest } from "@/lib/admin-auth";

// Send visitors without an admin session to the login page before /allBookings renders.
// (The booking APIs also check the session themselves; this is the page-level redirect.)
export function proxy(request: NextRequest) {
  if (isAdminRequest(request)) return NextResponse.next();

  const loginUrl = new URL("/admin/login", request.url);
  loginUrl.searchParams.set("next", request.nextUrl.pathname);
  return NextResponse.redirect(loginUrl);
}

export const config = {
  matcher: ["/allBookings/:path*"],
};
