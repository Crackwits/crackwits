"use client";

/**
 * First-touch attribution. The visitor may land on any page with ?utm_… and only later open /briefus,
 * so the landing URL, referrer and UTMs are remembered for the browser session (sessionStorage; nothing
 * is sent anywhere until the visitor submits the brief form).
 */
const KEY = "cw-attribution";
const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"] as const;

export type Attribution = {
  pageUrl?: string;
  referrer?: string;
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
  utmTerm?: string;
  utmContent?: string;
};

const camel = (key: (typeof UTM_KEYS)[number]) =>
  key.replace(/_(\w)/g, (_, c: string) => c.toUpperCase()) as keyof Attribution;

/** Call once per page load. A URL that carries UTMs replaces what was stored; otherwise the first landing is kept. */
export function captureAttribution(): void {
  try {
    const params = new URLSearchParams(window.location.search);
    const hasUtm = UTM_KEYS.some((key) => params.get(key));
    if (!hasUtm && sessionStorage.getItem(KEY)) return;

    const next: Attribution = {
      pageUrl: window.location.href,
      referrer: document.referrer || undefined,
    };
    for (const key of UTM_KEYS) {
      const value = params.get(key);
      if (value) next[camel(key)] = value.slice(0, 120);
    }
    sessionStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    // Storage can be blocked (private mode); attribution is optional.
  }
}

export function readAttribution(): Attribution {
  let stored: Attribution = {};
  try {
    stored = JSON.parse(sessionStorage.getItem(KEY) ?? "{}") as Attribution;
  } catch {
    stored = {};
  }
  // The form page itself is what the visitor submitted from; keep the landing page separate.
  return { ...stored, pageUrl: stored.pageUrl ?? window.location.href };
}
