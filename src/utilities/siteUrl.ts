/** Canonical public origin of the site, without a trailing slash. */
export const siteUrl = (): string => (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/+$/, "");
