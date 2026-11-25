import type { MetadataRoute } from "next";
import { siteUrl } from "@/utilities/siteUrl";

export default function robots(): MetadataRoute.Robots {
  const origin = siteUrl();
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/admin", "/api", "/next"] }],
    sitemap: `${origin}/sitemap.xml`,
    host: origin,
  };
}
