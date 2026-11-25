"use client";

import Link from "next/link";
import { useEffect } from "react";

/** Shown when a page fails to render. Never exposes the error message or stack to visitors. */
export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    // The digest lets the team match this report to the server log entry.
    console.error("Page error", error.digest);
  }, [error]);

  return (
    <main className="site is-loaded work-page">
      <section className="work-hero is-visible" aria-labelledby="error-title">
        <div className="work-container">
          <div className="work-intro">
            <h1 id="error-title">
              <span>Something went</span>
              <span>wrong on our side.</span>
            </h1>
          </div>
          <nav className="work-filters" aria-label="What to do next">
            <button type="button" onClick={reset}>
              Try again
            </button>
            <Link href="/">Home</Link>
            <Link href="/briefus">Contact</Link>
          </nav>
        </div>
      </section>
    </main>
  );
}
