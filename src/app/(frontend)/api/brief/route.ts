import { NextResponse, type NextRequest } from "next/server";
import { getPayload } from "payload";
import config from "@payload-config";
import { z } from "zod";

import { briefEmailHtml, briefEmailSubject, briefEmailText, type BriefEmailInput } from "@/lib/briefEmail";
import { getBriefForm } from "@/lib/cms";
import { env, features, hrRecipients, isAllowedOrigin } from "@/lib/env";
import { clientIp, rateLimit } from "@/utilities/rateLimit";

export const runtime = "nodejs";

const MAX_BODY_BYTES = 8 * 1024;
const GENERIC_ERROR = "Something went wrong. Please try again in a moment.";

/** Removes control characters and collapses whitespace so values are safe in a subject line or log. */
const clean = (value: string): string =>
  value
    .replace(/\p{Cc}/gu, " ")
    .replace(/\s+/g, " ")
    .trim();

const text = (max: number) => z.string().transform(clean).pipe(z.string().min(1).max(max));

/** Optional short text: cleaned, cut to length, and dropped when empty or the wrong type. */
const opt = (max: number) =>
  z
    .string()
    .optional()
    .catch(undefined)
    .transform((value) => (value ? clean(value).slice(0, max) || undefined : undefined));

const briefSchema = z.object({
  fullName: text(120),
  email: z.string().transform(clean).pipe(z.string().email().max(254)),
  countryCode: z.string().regex(/^\+\d{1,4}$/),
  phone: z
    .string()
    .transform(clean)
    .pipe(z.string().regex(/^[0-9 ()\-.]{5,20}$/)),
  services: z.array(text(80)).max(12),
  /** Where the visitor came from. Optional and untrusted: trimmed, and only shown/stored as text. */
  attribution: z
    .object({
      pageUrl: opt(500),
      referrer: opt(500),
      utmSource: opt(120),
      utmMedium: opt(120),
      utmCampaign: opt(120),
      utmTerm: opt(120),
      utmContent: opt(120),
    })
    .optional(),
  /** Honeypot: real visitors never see or fill this field. */
  website: z.string().max(200).optional(),
  turnstileToken: z.string().max(4096).optional(),
});

const json = (body: unknown, status: number, headers: Record<string, string> = {}) =>
  NextResponse.json(body, { status, headers: { "Cache-Control": "no-store", ...headers } });

async function passesTurnstile(token: string | undefined, ip: string): Promise<boolean> {
  // No secret key: skip the check. src/lib/env.ts only allows that locally; a real production
  // deployment will not start without TURNSTILE_SECRET_KEY.
  if (!features.turnstile) return true;
  if (!token) return false;
  try {
    const body = new URLSearchParams({ secret: env.TURNSTILE_SECRET_KEY ?? "", response: token });
    if (ip !== "unknown") body.set("remoteip", ip);
    const response = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      body,
      signal: AbortSignal.timeout(5000),
    });
    const result = (await response.json()) as { success?: boolean };
    return result.success === true;
  } catch {
    return false;
  }
}

export async function POST(request: NextRequest): Promise<NextResponse> {
  const ip = clientIp(request.headers);

  // Same-site only: a browser always sends Origin on cross-origin POSTs.
  const origin = request.headers.get("origin");
  if (origin && !isAllowedOrigin(origin)) return json({ error: "Forbidden" }, 403);
  if (!request.headers.get("content-type")?.startsWith("application/json"))
    return json({ error: "Unsupported request" }, 415);

  const limit = rateLimit(`brief:${ip}`, 5, 10 * 60_000);
  if (!limit.allowed) {
    return json({ error: "Too many submissions. Please try again later." }, 429, {
      "Retry-After": String(limit.retryAfterSeconds),
    });
  }

  const raw = await request.text();
  if (raw.length > MAX_BODY_BYTES) return json({ error: "Request too large" }, 413);

  let parsed: z.infer<typeof briefSchema>;
  try {
    parsed = briefSchema.parse(JSON.parse(raw));
  } catch {
    return json({ error: "Please check your details and try again." }, 400);
  }

  // Bots fill every field. Pretend it worked so they do not adapt.
  if (parsed.website) return json({ ok: true }, 200);

  if (!(await passesTurnstile(parsed.turnstileToken, ip))) {
    return json({ error: "Verification failed. Please reload the page and try again." }, 400);
  }

  try {
    const form = await getBriefForm();
    const allowedServices = new Set(form.serviceOptions);
    if (!parsed.services.every((service) => allowedServices.has(service))) {
      return json({ error: "Please check your details and try again." }, 400);
    }

    const payload = await getPayload({ config });
    const submission = await payload.create({
      collection: "form-submissions",
      data: {
        fullName: parsed.fullName,
        email: parsed.email,
        phone: `${parsed.countryCode} ${parsed.phone}`,
        services: parsed.services.map((label) => ({ label })),
        attribution: parsed.attribution ?? {},
        status: "new",
      },
      context: { disableRevalidate: true },
    });

    // Real delivery needs SMTP. Locally (no SMTP) the message is still "sent" so Payload prints it in the
    // terminal, which makes the form easy to test. In production without SMTP nothing is logged: the
    // brief is only stored under Content → Briefs.
    if (features.smtp || env.NODE_ENV !== "production") {
      try {
        const settings = await payload.findGlobal({ slug: "site-settings", depth: 0 });
        const to = hrRecipients.length > 0 ? hrRecipients : [settings.contactEmail];
        const message: BriefEmailInput = {
          fullName: parsed.fullName,
          email: parsed.email,
          phone: `${parsed.countryCode} ${parsed.phone}`,
          services: parsed.services,
          receivedAt: new Date(),
          siteUrl: env.NEXT_PUBLIC_SITE_URL,
          attribution: parsed.attribution ?? {},
        };
        await payload.sendEmail({
          to,
          replyTo: parsed.email,
          // clean() already removed line breaks, so the subject cannot be used for header injection.
          subject: briefEmailSubject(parsed.fullName),
          text: briefEmailText(message),
          html: briefEmailHtml(message),
        });
        if (features.smtp) {
          await payload.update({
            collection: "form-submissions",
            id: submission.id,
            data: { emailed: true },
            context: { disableRevalidate: true },
          });
        }
      } catch (error) {
        // The brief is saved; a failed notification must not fail the visitor's request.
        // Log the mail server's own reason (e.g. "535 Username and Password not accepted") but never the
        // visitor's details or any credentials.
        const reason = error as { code?: string; response?: string; message?: string };
        const firstLine = (reason.response ?? reason.message ?? "").split(/\r?\n/)[0];
        payload.logger.error(
          `Brief ${submission.id}: notification email failed. ${reason.code ?? ""} ${firstLine}`.trim(),
        );
      }
    }

    return json({ ok: true }, 200);
  } catch (error) {
    console.error("Brief submission failed:", error instanceof Error ? error.name : "unknown error");
    return json({ error: GENERIC_ERROR }, 500);
  }
}
