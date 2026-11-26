"use client";

import Link from "next/link";
import { Fragment, useEffect, useState, type ReactNode } from "react";
import { CmsImage } from "@/components/CmsImage";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import type { ArticleNode, InsightArticle, TextRun } from "@/lib/cms/types";
import { useInView } from "@/lib/useInView";
import { formatDate } from "@/utilities/formatDate";

/** Renders one run of text with its bold / italic / code / link formatting; "\n" becomes a line break. */
function Run({ run }: { run: TextRun }) {
  if (run.text === "\n") return <br />;
  let content: ReactNode = run.text;
  if (run.code) content = <code>{content}</code>;
  if (run.bold) content = <strong>{content}</strong>;
  if (run.italic) content = <em>{content}</em>;
  if (run.href) {
    const external = /^https?:\/\//.test(run.href);
    content = (
      <a href={run.href} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
        {content}
      </a>
    );
  }
  return <>{content}</>;
}

function Runs({ runs }: { runs: TextRun[] }) {
  return (
    <>
      {runs.map((run, index) => (
        <Run key={index} run={run} />
      ))}
    </>
  );
}

function Node({ node }: { node: ArticleNode }) {
  switch (node.type) {
    case "heading": {
      const Tag = `h${node.level}` as "h2" | "h3" | "h4";
      return (
        <Tag>
          <Runs runs={node.runs} />
        </Tag>
      );
    }
    case "paragraph":
      return (
        <p>
          <Runs runs={node.runs} />
        </p>
      );
    case "quote":
      return (
        <blockquote>
          <Runs runs={node.runs} />
        </blockquote>
      );
    case "list": {
      const Tag = node.ordered ? "ol" : "ul";
      return (
        <Tag>
          {node.items.map((runs, index) => (
            <li key={index}>
              <Runs runs={runs} />
            </li>
          ))}
        </Tag>
      );
    }
    case "image":
      return (
        <figure className="insight-article-figure">
          <CmsImage image={node.image} sizes="(max-width: 1023px) 100vw, 980px" />
          {node.caption ? <figcaption>{node.caption}</figcaption> : null}
        </figure>
      );
    case "divider":
      return <hr />;
  }
}

export function InsightArticlePage({ article }: { article: InsightArticle }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [ready, setReady] = useState(false);
  const [heroRef, heroVisible] = useInView<HTMLElement>(0.14);
  const [bodyRef, bodyVisible] = useInView<HTMLElement>(0.01);
  const [footerRef, footerVisible] = useInView<HTMLElement>(0.12);

  useEffect(() => {
    setReady(true);
  }, []);

  const original = article.originalUrl;
  const originalLabel =
    original && /(^|\.)medium\.com$/.test(new URL(original).hostname) ? "Read original on Medium" : "Read original";

  return (
    <main className={`site is-loaded creative-output-page insight-article-page${ready ? " is-ready" : ""}`}>
      <SiteHeader menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
      <section
        ref={heroRef}
        data-header-theme="light"
        className={`creative-output-hero insight-article-hero${heroVisible ? " is-visible" : ""}`}
      >
        <p className="insight-article-meta">
          <span className="insight-article-category">{article.category}</span>
          {article.date ? <time dateTime={article.date}>{formatDate(article.date)}</time> : null}
          <span>{article.readingMinutes} min read</span>
        </p>
        <h1>
          <span>{article.title}</span>
        </h1>
        {article.hero ? (
          <figure className="creative-output-hero-figure">
            <CmsImage image={article.hero.image} sizes="100vw" priority />
            {article.hero.caption ? <figcaption>{article.hero.caption}</figcaption> : null}
          </figure>
        ) : null}
      </section>
      <section
        ref={bodyRef}
        className={`creative-output-section insight-article-body${bodyVisible ? " is-visible" : ""}`}
        data-header-theme="light"
      >
        <div className="insight-article-prose">
          {article.body.map((node, index) => (
            <Fragment key={index}>
              <Node node={node} />
            </Fragment>
          ))}
        </div>
        <nav className="insight-article-links" aria-label="Article links">
          <Link href="/insights">Back to Insights</Link>
          {original ? (
            <a href={original} target="_blank" rel="noopener noreferrer">
              {originalLabel}
            </a>
          ) : null}
        </nav>
      </section>
      <SiteFooter footerRef={footerRef} visible={footerVisible} />
    </main>
  );
}
