import type { Metadata } from "next";

import type { Img, Meta } from "@/lib/cms/types";

type Options = {
  meta?: Meta | null;
  /** Used when the editor left the SEO title empty, e.g. "Work" gives "Crackwits — Work". */
  label?: string;
  siteName: string;
  defaultTitle: string;
  defaultDescription: string;
  defaultImage?: Img | null;
  /** Canonical path, e.g. "/work/rawbank". */
  path: string;
  noindex?: boolean;
  type?: "website" | "article";
};

/** Builds page metadata (title, description, canonical, Open Graph, Twitter) from CMS SEO fields. */
export function buildMetadata({
  meta,
  label,
  siteName,
  defaultTitle,
  defaultDescription,
  defaultImage,
  path,
  noindex = false,
  type = "website",
}: Options): Metadata {
  const title = meta?.title ?? (label ? `${siteName} — ${label}` : defaultTitle);
  const description = meta?.description ?? defaultDescription;
  const image = meta?.image ?? defaultImage ?? null;
  const images = image
    ? [{ url: image.src, width: image.width ?? undefined, height: image.height ?? undefined, alt: image.alt }]
    : undefined;

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, siteName, type, images },
    twitter: {
      card: images ? "summary_large_image" : "summary",
      title,
      description,
      images: images?.map((i) => i.url),
    },
    robots: noindex ? { index: false, follow: true } : undefined,
  };
}
