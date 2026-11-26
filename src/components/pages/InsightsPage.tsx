"use client";

import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type PointerEvent as ReactPointerEvent,
} from "react";
import { CmsImage } from "@/components/CmsImage";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import type { InsightsPageData } from "@/lib/cms/types";
import { formatDate } from "@/utilities/formatDate";

export function InsightsPage({ data }: { data: InsightsPageData }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState("All");
  const [heroVisible, setHeroVisible] = useState(false);
  const [cursorVisible, setCursorVisible] = useState(false);
  const [cursorPosition, setCursorPosition] = useState({ x: 0, y: 0 });
  const [footerVisible, setFooterVisible] = useState(false);
  const gridRef = useRef<HTMLElement | null>(null);
  const footerRef = useRef<HTMLElement | null>(null);

  const visibleInsights = useMemo(
    () =>
      activeFilter === "All"
        ? data.items
        : data.items.filter((insight) => insight.category.toLowerCase() === activeFilter.toLowerCase()),
    [activeFilter, data.items],
  );

  useEffect(() => {
    setHeroVisible(true);
  }, []);

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;
    const cards = Array.from(grid.querySelectorAll(".work-card"));
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      cards.forEach((card) => card.classList.add("is-scroll-visible"));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-scroll-visible");
            observer.unobserve(entry.target);
          }
        }),
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" },
    );
    cards.forEach((card) => observer.observe(card));
    return () => observer.disconnect();
  }, [activeFilter]);

  useEffect(() => {
    const footer = footerRef.current;
    if (!footer) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setFooterVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.16 },
    );
    observer.observe(footer);
    return () => observer.disconnect();
  }, []);

  const trackCursor = (event: ReactPointerEvent) => {
    if (event.pointerType !== "touch") {
      setCursorPosition({ x: event.clientX, y: event.clientY });
      setCursorVisible(true);
    }
  };

  return (
    <main className="site is-loaded work-page insights-page">
      <div
        className={`play-control play-control--case${cursorVisible ? " is-visible" : ""}`}
        style={{ left: cursorPosition.x, top: cursorPosition.y }}
      >
        <span>{data.cursorLabel}</span>
      </div>
      <SiteHeader menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
      <section className={`work-hero${heroVisible ? " is-visible" : ""}`} aria-labelledby="insights-title">
        <div className="work-container">
          <div className="work-intro">
            <h1 id="insights-title">
              {data.titleLines.map((line) => (
                <span key={line}>{line}</span>
              ))}
            </h1>
          </div>
          <div className="work-filters" role="group" aria-label="Insight filters">
            {data.filters.map((filter) => (
              <button
                key={filter}
                type="button"
                className={activeFilter === filter ? "is-active" : ""}
                onClick={() => setActiveFilter(filter)}
              >
                {filter}
              </button>
            ))}
          </div>
          <section ref={gridRef} className="work-grid" aria-label="Insights">
            {visibleInsights.map((insight, index) => {
              return (
                <a
                  key={insight.slug}
                  className="work-card"
                  href={insight.href}
                  onPointerEnter={trackCursor}
                  onPointerMove={trackCursor}
                  onPointerLeave={() => setCursorVisible(false)}
                  style={{ "--work-card-delay": `${Math.min(index * 0.1, 0.8)}s` } as CSSProperties}
                >
                  <div className="work-card-image">
                    <CmsImage
                      image={insight.image}
                      alt=""
                      sizes="(max-width: 767px) 100vw, 50vw"
                      priority={index < 2}
                    />
                  </div>
                  <div className="work-card-meta">
                    <span className="work-card-category">{insight.category}</span>
                    {insight.date ? (
                      <time className="work-card-date" dateTime={insight.date}>
                        {formatDate(insight.date)}
                      </time>
                    ) : null}
                  </div>
                  <h2>{insight.title}</h2>
                  {insight.excerpt ? <p className="work-card-excerpt">{insight.excerpt}</p> : null}
                </a>
              );
            })}
          </section>
        </div>
      </section>
      <SiteFooter footerRef={footerRef} visible={footerVisible} />
    </main>
  );
}
