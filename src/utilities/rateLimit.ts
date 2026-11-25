/**
 * Minimal in-memory sliding-window rate limiter. Works in the Node and Edge runtimes.
 *
 * Limits are per server process, which is right for a single Docker/VPS instance. If the app
 * is ever scaled to several instances, back this with a shared store (Redis, Upstash) instead.
 */

const hits = new Map<string, number[]>();
let lastSweep = 0;

export type RateLimitResult = { allowed: boolean; remaining: number; retryAfterSeconds: number };

export function rateLimit(key: string, limit: number, windowMs: number, now = Date.now()): RateLimitResult {
  // Drop stale keys now and then so the map cannot grow without bound.
  if (now - lastSweep > windowMs) {
    lastSweep = now;
    for (const [k, times] of hits) {
      if (times.length === 0 || now - times[times.length - 1] > windowMs) hits.delete(k);
    }
  }

  const recent = (hits.get(key) ?? []).filter((time) => now - time < windowMs);
  if (recent.length >= limit) {
    hits.set(key, recent);
    return {
      allowed: false,
      remaining: 0,
      retryAfterSeconds: Math.max(1, Math.ceil((recent[0] + windowMs - now) / 1000)),
    };
  }
  recent.push(now);
  hits.set(key, recent);
  return { allowed: true, remaining: limit - recent.length, retryAfterSeconds: 0 };
}

/**
 * Best-effort client IP. Only trustworthy behind a reverse proxy that overwrites
 * X-Forwarded-For (Vercel, nginx, Caddy, Traefik all do).
 */
export function clientIp(headers: Headers): string {
  const forwarded = headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  return forwarded || headers.get("x-real-ip") || "unknown";
}
