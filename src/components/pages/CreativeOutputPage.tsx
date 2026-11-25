"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import type { ArticleBlock, Figure, PageData } from "@/lib/cms/types";

type SectionKey = string;

function blockKey(block: ArticleBlock): SectionKey {
  switch (block.type) {
    case "hero":
      return "hero";
    case "intro":
      return "intro";
    case "section":
      return block.variant;
    case "closing":
      return "closing";
    case "moreInsights":
      return "more";
  }
}

function CaptionGrid({ figure, label }: { figure: Figure; label?: string }) {
  return (
    <div
      className={`creative-output-caption-grid${figure.threeColumns ? " creative-output-caption-grid--three" : ""}`}
      aria-label={label}
    >
      {figure.captions.map((caption, i) => (
        <span key={i}>{caption}</span>
      ))}
    </div>
  );
}

function Lines({ lines }: { lines: string[] }) {
  return (
    <>
      {lines.map((line, i) => (
        <span key={i}>{line}</span>
      ))}
    </>
  );
}

export function CreativeOutputPage({ page }: { page: PageData }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [ready, setReady] = useState(false);
  const [visibleSections, setVisibleSections] = useState<Partial<Record<SectionKey, boolean>>>({});
  const [footerVisible, setFooterVisible] = useState(false);
  const sectionRefs = useRef<Partial<Record<SectionKey, HTMLElement | null>>>({});
  const footerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    setReady(true);
  }, []);

  // One-shot reveal for each `[data-creative-section]`.
  useEffect(() => {
    const sections = Object.entries(sectionRefs.current).filter(([, el]) => el) as [SectionKey, HTMLElement][];
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const key = entry.target.getAttribute("data-creative-section");
            if (key) setVisibleSections((current) => ({ ...current, [key]: true }));
            observer.unobserve(entry.target);
          }
        }),
      { threshold: 0.14, rootMargin: "0px 0px -8% 0px" },
    );
    sections.forEach(([, el]) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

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
      { threshold: 0.12 },
    );
    observer.observe(footer);
    return () => observer.disconnect();
  }, []);

  const sectionRef = (key: SectionKey) => (el: HTMLElement | null) => {
    sectionRefs.current[key] = el;
  };
  const visible = (key: SectionKey) => (visibleSections[key] ? " is-visible" : "");

  return (
    <main className={`site is-loaded creative-output-page${ready ? " is-ready" : ""}`}>
      <SiteHeader menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
      {page.blocks.map((block) => {
        const key = blockKey(block);
        switch (block.type) {
          case "hero":
            return (
              <section
                key={key}
                ref={sectionRef(key)}
                data-creative-section={key}
                data-header-theme="light"
                className={`creative-output-hero${visible(key)}`}
              >
                <h1>
                  <Lines lines={block.titleLines} />
                </h1>
                <figure className="creative-output-hero-figure">
                  {block.figure.image ? <img src={block.figure.image.src} alt={block.figure.image.alt} /> : null}
                  <CaptionGrid figure={block.figure} label="Creative Output image descriptions" />
                </figure>
              </section>
            );
          case "intro":
            return (
              <section
                key={key}
                ref={sectionRef(key)}
                data-creative-section={key}
                className={`creative-output-intro${visible(key)}`}
              >
                <p>{block.text}</p>
              </section>
            );
          case "section":
            return (
              <section
                key={key}
                ref={sectionRef(key)}
                data-creative-section={key}
                className={`creative-output-section creative-output-${block.variant}${visible(key)}`}
              >
                <div className="creative-output-copy">
                  <h2>
                    <Lines lines={block.headingLines} />
                  </h2>
                  <div className="creative-output-body">
                    {block.paragraphs.map((paragraph, i) => (
                      <p key={i}>{paragraph}</p>
                    ))}
                  </div>
                </div>
                {block.stories.map((story, i) => {
                  const article = (
                    <article>
                      <h3>{story.heading}</h3>
                      {story.paragraphs.map((paragraph, j) => (
                        <p key={j}>{paragraph}</p>
                      ))}
                    </article>
                  );
                  const figure = (
                    <figure>
                      {story.figure.image ? <img src={story.figure.image.src} alt={story.figure.image.alt} /> : null}
                      <CaptionGrid figure={story.figure} />
                    </figure>
                  );
                  return (
                    <div
                      key={i}
                      className={`creative-output-story-grid${story.reverse ? " creative-output-story-grid--reverse" : ""}`}
                    >
                      {story.reverse ? (
                        <>
                          {figure}
                          {article}
                        </>
                      ) : (
                        <>
                          {article}
                          {figure}
                        </>
                      )}
                    </div>
                  );
                })}
                {block.wideFigure ? (
                  <figure className="creative-output-wide-figure">
                    {block.wideFigure.image ? (
                      <img src={block.wideFigure.image.src} alt={block.wideFigure.image.alt} />
                    ) : null}
                    <CaptionGrid figure={block.wideFigure} />
                  </figure>
                ) : null}
              </section>
            );
          case "closing":
            return (
              <section
                key={key}
                ref={sectionRef(key)}
                data-creative-section={key}
                className={`creative-output-closing${visible(key)}`}
              >
                <h2>
                  <Lines lines={block.headingLines} />
                </h2>
                <p>{block.text}</p>
                {block.caption ? <p className="creative-output-closing-caption">{block.caption}</p> : null}
              </section>
            );
          case "moreInsights":
            return (
              <section
                key={key}
                ref={sectionRef(key)}
                data-creative-section={key}
                className={`creative-output-more${visible(key)}`}
              >
                <div className="creative-output-more-inner">
                  <h2>{block.heading}</h2>
                  <div className="creative-output-more-grid">
                    {block.items.map((item, i) => (
                      <Link key={i} className="creative-output-more-card" href="/insights">
                        <div>{item.image ? <img src={item.image.src} alt={item.image.alt} /> : null}</div>
                        <p>{item.category.toUpperCase()}</p>
                        <h3>{item.title}</h3>
                      </Link>
                    ))}
                  </div>
                </div>
              </section>
            );
        }
      })}
      <SiteFooter footerRef={footerRef} visible={footerVisible} />
    </main>
  );
}
