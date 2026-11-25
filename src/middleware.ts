import { NextResponse, type NextRequest } from "next/server";

import { clientIp, rateLimit } from "@/utilities/rateLimit";

/**
 * Throttles the admin authentication endpoints per IP. This sits on top of Payload's
 * per-account lockout (5 wrong passwords = 10 minute lock), which stops guessing against one
 * account; this stops one machine trying many accounts or flooding reset emails.
 */
const RULES: Record<string, { limit: number; windowMs: number }> = {
  "/api/users/login": { limit: 10, windowMs: 15 * 60_000 },
  "/api/users/forgot-password": { limit: 5, windowMs: 15 * 60_000 },
  "/api/users/reset-password": { limit: 5, windowMs: 15 * 60_000 },
  "/api/users/first-register": { limit: 5, windowMs: 15 * 60_000 },
};

export function middleware(request: NextRequest): NextResponse {
  const rule = RULES[request.nextUrl.pathname];
  if (!rule || request.method !== "POST") return NextResponse.next();

  const result = rateLimit(`${request.nextUrl.pathname}:${clientIp(request.headers)}`, rule.limit, rule.windowMs);
  if (result.allowed) return NextResponse.next();

  return NextResponse.json(
    { errors: [{ message: "Too many attempts. Please wait a few minutes and try again." }] },
    { status: 429, headers: { "Retry-After": String(result.retryAfterSeconds), "Cache-Control": "no-store" } },
  );
}

export const config = { matcher: ["/api/users/:path*"] };
