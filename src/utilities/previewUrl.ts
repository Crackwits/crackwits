import { siteUrl } from "./siteUrl";

/**
 * URL the admin opens for "Preview" and Live Preview. It goes through
 * `/next/preview`, which checks the secret and the admin session, turns on
 * Draft Mode and redirects to the page.
 */
export const previewUrl = (path: string): string => {
  const params = new URLSearchParams({ path, previewSecret: process.env.PREVIEW_SECRET ?? "" });
  return `${siteUrl()}/next/preview?${params.toString()}`;
};
