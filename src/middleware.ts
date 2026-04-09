// Clerk middleware — currently bypassed (no valid keys yet).
// Once you have real Clerk keys in .env.local, restore this:
//
// import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";
// const isProtectedRoute = createRouteMatcher(["/dashboard(.*)", "/editor(.*)", "/settings(.*)", "/brand-kit(.*)"]);
// export default clerkMiddleware(async (auth, req) => { if (isProtectedRoute(req)) await auth.protect(); });

import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export default function middleware(_req: NextRequest) {
  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)",
  ],
};
