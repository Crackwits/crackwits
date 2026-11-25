"use client";

import Link from "next/link";
import { useSiteChrome } from "@/components/SiteChrome";

/**
 * The logo link at the left of every page header. On mobile the emblem replaces the wordmark;
 * pages with a custom header (Home, About) make the emblem do a full reload to the home page.
 */
export function HeaderBrand({ hardNavEmblem = false }: { hardNavEmblem?: boolean }) {
  const { header } = useSiteChrome();

  return (
    <Link className="brand" href="/" aria-label="Crackwits home">
      {header.logo && (
        <img
          src={header.logo.src}
          alt={header.logo.alt}
          width={header.logo.width ?? undefined}
          height={header.logo.height ?? undefined}
        />
      )}
      {header.emblem && (
        <img
          className="brand-emblem-mobile"
          src={header.emblem.src}
          alt={header.emblem.alt}
          width={header.emblem.width ?? undefined}
          height={header.emblem.height ?? undefined}
          onClick={
            hardNavEmblem
              ? () => {
                  window.location.href = "/";
                }
              : undefined
          }
        />
      )}
    </Link>
  );
}
