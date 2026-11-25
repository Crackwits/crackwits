"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useSiteChrome } from "@/components/SiteChrome";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

/** 404 in the /work page's visual language: big intro headline + footer. */
export function NotFoundPage() {
  const { notFound } = useSiteChrome().settings;
  const [menuOpen, setMenuOpen] = useState(false);
  const [visible, setVisible] = useState(false);
  useEffect(() => setVisible(true), []);

  return (
    <main className="site is-loaded work-page">
      <SiteHeader menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
      <section className={`work-hero${visible ? " is-visible" : ""}`} aria-labelledby="not-found-title">
        <div className="work-container">
          <div className="work-intro">
            <h1 id="not-found-title">
              {notFound.headingLines.map((line) => (
                <span key={line}>{line}</span>
              ))}
            </h1>
          </div>
          <nav className="work-filters" aria-label="Where to next">
            <Link href="/">{notFound.links[0]}</Link>
            <Link href="/work">{notFound.links[1]}</Link>
            <Link href="/briefus">{notFound.links[2]}</Link>
          </nav>
        </div>
      </section>
      <SiteFooter visible />
    </main>
  );
}
