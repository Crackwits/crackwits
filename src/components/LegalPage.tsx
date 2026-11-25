"use client";

import Link from "next/link";
import { useState } from "react";
import { MenuOverlay } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { useSiteChrome } from "@/components/SiteChrome";
import { useMenuBodyClass } from "@/lib/useInView";
import type { LegalDocument } from "@/lib/cms";

/**
 * Shared layout for the legal pages. The header markup differs slightly from
 * the shared SiteHeader, so it is kept local; the menu overlay is shared.
 */
export function LegalPage({ title, intro, updated, sections }: LegalDocument) {
  const [menuOpen, setMenuOpen] = useState(false);
  const { header } = useSiteChrome();
  useMenuBodyClass(menuOpen);

  return (
    <main className="site is-loaded legal-page">
      <header className={`header work-header header--light${menuOpen ? " header--menu-open" : ""}`}>
        <Link className="brand" href="/" aria-label="Crackwits home">
          {header.logo && <img src={header.logo.src} alt={header.logo.alt} />}
          {header.emblem && <img className="brand-emblem-mobile" src={header.emblem.src} alt={header.emblem.alt} />}
        </Link>
        <div className="header-actions">
          <Link className="header-cta" href={header.ctaHref}>
            {header.ctaLabel}
          </Link>
          <button
            className="menu-toggle"
            type="button"
            aria-expanded={menuOpen}
            aria-controls="site-menu"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span />
            <span />
          </button>
        </div>
      </header>

      <MenuOverlay open={menuOpen} onClose={() => setMenuOpen(false)} />

      <article className="legal-page-content">
        <h1>{title}</h1>
        {updated && <p className="legal-updated">{updated}</p>}
        {intro && <p className="legal-intro">{intro}</p>}
        <div className="legal-sections">
          {sections.map((section) => (
            <section key={section.heading} className="legal-section">
              <h2>{section.heading}</h2>
              {section.paragraphs.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
              {section.bullets.length > 0 && (
                <ul className={section.compactBullets ? "legal-list--compact" : undefined}>
                  {section.bullets.map((bullet, index) => (
                    <li key={index}>{bullet}</li>
                  ))}
                </ul>
              )}
              {section.subheading && <p className="legal-subheading">{section.subheading}</p>}
              {section.subBullets.length > 0 && (
                <ul>
                  {section.subBullets.map((bullet, index) => (
                    <li key={index}>{bullet}</li>
                  ))}
                </ul>
              )}
              {section.table && (
                <div className="legal-table-wrap">
                  <table>
                    <thead>
                      <tr>
                        {section.table.columns.map((column) => (
                          <th key={column}>{column}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {section.table.rows.map((row) => (
                        <tr key={row.join("-")}>
                          {row.map((cell, index) => (
                            <td key={index}>{cell}</td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </section>
          ))}
        </div>
      </article>

      <SiteFooter visible />
    </main>
  );
}
