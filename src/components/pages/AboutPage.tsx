"use client";

import Link from "next/link";
import { Fragment, useEffect, useRef, useState, type CSSProperties, type PointerEvent } from "react";
import { CmsImage } from "@/components/CmsImage";
import { SiteFooter } from "@/components/SiteFooter";
import { MenuOverlay } from "@/components/SiteHeader";
import { useSiteChrome } from "@/components/SiteChrome";
import { SplitWords, wordCount } from "@/components/SplitWords";
import type { AboutData } from "@/lib/cms/types";
import { onThemeLine } from "@/lib/themeLine";
import { useMenuBodyClass } from "@/lib/useInView";

/** Count-up length for the statistics, and the gap between each stat starting. */
const COUNT_MS = 1200;
const COUNT_STAGGER_MS = 120;

/**
 * Approach circles sit in a 2-column grid ([column, row] cells). Each card's
 * path lists where its outline circle goes, step by step; it swaps with the
 * filled circle already there. Starts from the outline's home cell.
 */
type Cell = [number, number];
const CIRCLE_PATHS: Cell[][] = [
  [[1, 0], [0, 0]],
  [[1, 0], [0, 1], [0, 0]],
  [[1, 1], [0, 0], [0, 1], [1, 0]],
];
const CIRCLE_STEP_MS = 1000;

/** Decorative per-card markup: modifier class and which circles are filled (true) or outline (false). */
const APPROACH_CARD_CLASSES = ["one", "two", "three"];
const APPROACH_CIRCLES: boolean[][] = [
  [true, false],
  [true, false, true],
  [true, true, true, false],
];

/** Word index each line starts at, so a multi-line text staggers as one run. */
const lineOffsets = (lines: string[]) => lines.map((_, i) => lines.slice(0, i).reduce((n, l) => n + wordCount(l), 0));

type Preview = { src: string; name: string; x: number; y: number };

const clamp01 = (value: number) => Math.min(Math.max(value, 0), 1);

function CommitmentLine({ line, offset, variant }: { line: string; offset: number; variant: "desktop" | "mobile" }) {
  return (
    <span className={`about-commitment-line about-commitment-line--${variant}`} aria-hidden="true">
      <SplitWords text={line} mask offset={offset} />
    </span>
  );
}

/** Counts from 0 up to `value` once `start` is true (ease-out, so it lands softly). */
function CountUp({ value, start, delay }: { value: number; start: boolean; delay: number }) {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!start) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setCurrent(value);
      return;
    }
    const begin = performance.now() + delay;
    let frame = 0;
    const tick = (now: number) => {
      const progress = clamp01((now - begin) / COUNT_MS);
      setCurrent(Math.round(value * (1 - Math.pow(1 - progress, 4))));
      if (progress < 1) frame = window.requestAnimationFrame(tick);
    };
    frame = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frame);
  }, [start, value, delay]);

  return <span aria-hidden="true">{current}</span>;
}

export function AboutPage({ data }: { data: AboutData }) {
  const { header } = useSiteChrome();
  const { team, commitment } = data;
  const leads = data.leadTeam.leads;
  const [menuOpen, setMenuOpen] = useState(false);
  const [storyVisible, setStoryVisible] = useState(false);
  const [lightTransitioned, setLightTransitioned] = useState(false);
  const [approachVisible, setApproachVisible] = useState(false);
  const [leadTeamVisible, setLeadTeamVisible] = useState(false);
  const [statisticsVisible, setStatisticsVisible] = useState(false);
  const [commitmentVisible, setCommitmentVisible] = useState(false);
  const [footerVisible, setFooterVisible] = useState(false);
  const [preview, setPreview] = useState<Preview | null>(null);
  const storyRef = useRef<HTMLElement | null>(null);
  const carouselRef = useRef<HTMLElement | null>(null);
  const approachRef = useRef<HTMLElement | null>(null);
  const leadTeamRef = useRef<HTMLElement | null>(null);
  const commitmentRef = useRef<HTMLElement | null>(null);
  const footerRef = useRef<HTMLElement | null>(null);
  const statisticsRef = useRef<HTMLElement | null>(null);
  const statisticsHeadingRef = useRef<HTMLHeadingElement | null>(null);
  const isTransitionedRef = useRef(false);

  useMenuBodyClass(menuOpen);

  // Preload portraits so hover previews appear instantly.
  useEffect(() => {
    [...leads, ...team].forEach((person) => {
      if (!person.photo) return;
      const image = new Image();
      image.src = person.photo.src;
    });
  }, [leads, team]);

  useEffect(() => {
    const section = storyRef.current;
    if (!section) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStoryVisible(true);
          observer.unobserve(section);
        }
      },
      { threshold: 0.24 },
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  // Dark -> light hand-off as the carousel's top passes 60% of the viewport,
  // the same line both ways, matching the homepage (colours cross-fade only).
  useEffect(
    () =>
      onThemeLine(
        () => carouselRef.current,
        (light) => {
          if (light === isTransitionedRef.current) return;
          isTransitionedRef.current = light;
          setLightTransitioned(light);
        },
      ),
    [],
  );

  // Commitment: the heading rises in word by word, then the copy and CTA follow.
  useEffect(() => {
    const section = commitmentRef.current;
    if (!section) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setCommitmentVisible(true);
          observer.unobserve(section);
        }
      },
      { threshold: 0.25 },
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  // Approach cards appear one by one as each reaches the viewport; cards that
  // arrive together (side by side on desktop) are staggered.
  useEffect(() => {
    const cards = Array.from(approachRef.current?.querySelectorAll<HTMLElement>(".about-approach-card") ?? []);
    if (!cards.length) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries
          .filter((entry) => entry.isIntersecting || entry.boundingClientRect.bottom < 0)
          .forEach((entry, i) => {
            const card = entry.target as HTMLElement;
            card.style.setProperty("--card-delay", `${i * 0.2}s`);
            card.classList.add("is-card-visible");
            observer.unobserve(card);
          });
      },
      { threshold: 0.2, rootMargin: "0px 0px -8% 0px" },
    );
    cards.forEach((card) => observer.observe(card));
    return () => observer.disconnect();
  }, []);

  // Approach circles: the outline circle swaps places with a filled one, one
  // step per second, along a fixed path round the card's 2-column grid. Plays
  // while hovered (mouse) or while on screen (touch); a swap in progress
  // always finishes, so the circles never stop half-way.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const cards = Array.from(approachRef.current?.querySelectorAll<HTMLElement>(".about-approach-card") ?? []);
    const players = cards.flatMap((card, cardIndex) => {
      const circles = Array.from(card.querySelectorAll<HTMLElement>(".about-approach-circles span"));
      const path = CIRCLE_PATHS[cardIndex];
      if (!path || !circles.length) return [];
      const home = circles.map((_, i) => [i % 2, Math.floor(i / 2)] as Cell);
      const cells = home.map((cell) => [...cell] as Cell);
      const outline = circles.findIndex((circle) => !circle.classList.contains("is-solid"));
      let step = 0;
      let timer = 0;
      const advance = () => {
        step = (step + 1) % path.length;
        const target = path[step];
        const other = cells.findIndex((cell) => cell[0] === target[0] && cell[1] === target[1]);
        if (other >= 0) cells[other] = cells[outline];
        cells[outline] = target;
        circles.forEach((circle, i) => {
          circle.style.translate = `calc(${cells[i][0] - home[i][0]} * var(--circle-step)) calc(${cells[i][1] - home[i][1]} * var(--circle-step))`;
        });
      };
      return [
        {
          card,
          start() {
            if (timer) return;
            advance();
            timer = window.setInterval(advance, CIRCLE_STEP_MS);
          },
          stop() {
            window.clearInterval(timer);
            timer = 0;
          },
        },
      ];
    });

    const touch = !window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const cleanups = players.map((player) => {
      if (touch) {
        const observer = new IntersectionObserver(([entry]) => (entry.isIntersecting ? player.start() : player.stop()), {
          threshold: 0.4,
        });
        observer.observe(player.card);
        return () => observer.disconnect();
      }
      const enter = () => player.start();
      const leave = () => player.stop();
      player.card.addEventListener("pointerenter", enter);
      player.card.addEventListener("pointerleave", leave);
      return () => {
        player.card.removeEventListener("pointerenter", enter);
        player.card.removeEventListener("pointerleave", leave);
      };
    });
    return () => {
      cleanups.forEach((cleanup) => cleanup());
      players.forEach((player) => player.stop());
    };
  }, []);

  useEffect(() => {
    const section = approachRef.current;
    if (!section) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setApproachVisible(true);
          observer.unobserve(section);
        }
      },
      { threshold: 0.2 },
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const section = statisticsRef.current;
    if (!section) return;
    const grid = section.querySelector(".about-statistics-grid");
    if (!grid) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStatisticsVisible(true);
          observer.unobserve(grid);
        }
      },
      { threshold: 0.1 },
    );
    observer.observe(grid);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const section = leadTeamRef.current;
    if (!section) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setLeadTeamVisible(true);
          observer.unobserve(section);
        }
      },
      { threshold: 0.16 },
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  // On mobile, show the portrait of the team row nearest the upper-middle of the viewport.
  useEffect(() => {
    const section = leadTeamRef.current;
    if (!section || !window.matchMedia("(max-width: 767px)").matches) return;
    const rows = Array.from(section.querySelectorAll(".about-lead-team-mobile-row"));
    if (!rows.length) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const best = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (!best) return;
        const index = rows.indexOf(best.target);
        if (index < 0) return;
        setPreview({ src: team[index]?.photo?.src ?? "", name: team[index]?.name ?? "", x: 0, y: 0 });
      },
      { rootMargin: "-34% 0px -50% 0px", threshold: [0, 0.2, 0.5, 0.8, 1] },
    );
    rows.forEach((row) => observer.observe(row));
    return () => observer.disconnect();
  }, [team]);

  useEffect(() => {
    const footer = footerRef.current;
    if (!footer) return;
    const observer = new IntersectionObserver(([entry]) => setFooterVisible(entry.isIntersecting), {
      threshold: 0.16,
    });
    observer.observe(footer);
    return () => observer.disconnect();
  }, []);

  const handleLeadEnter = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "touch") event.currentTarget.style.setProperty("--lead-scale", "1.05");
  };
  const handleLeadLeave = (event: PointerEvent<HTMLDivElement>) => {
    event.currentTarget.style.setProperty("--lead-scale", "1");
  };
  const showRowPreview = (event: PointerEvent<HTMLDivElement>, index: number) => {
    if (event.pointerType === "touch") return;
    const size = Math.min(240, window.innerWidth * 0.28);
    const x = Math.min(Math.max(event.clientX + 24, 12), window.innerWidth - size - 12);
    const y = Math.min(Math.max(event.clientY + 22, 12), window.innerHeight - size - 12);
    setPreview({ src: team[index]?.photo?.src ?? "", name: team[index]?.name ?? "", x, y });
  };
  const hideRowPreview = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "touch") setPreview(null);
  };

  return (
    <main className="site is-loaded about-site">
      <header
        className={`header about-header${lightTransitioned ? " header--light" : ""}${menuOpen ? " header--menu-open" : ""}`}
      >
        <Link className="brand" href="/" aria-label="Crackwits home">
          <img src={header.logo?.src} alt={header.logo?.alt} />
          <img
            className="brand-emblem-mobile"
            src={header.emblem?.src}
            alt={header.emblem?.alt}
            onClick={() => {
              window.location.href = "/";
            }}
          />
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

      <section className="about-hero" aria-labelledby="about-title" data-header-theme="dark">
        <h1 id="about-title" className="about-title" aria-label={data.titleLines.join(" ")}>
          {data.titleLines.map((line) => (
            <span key={line} className="about-title-mask">
              <span>{line}</span>
            </span>
          ))}
        </h1>
        <div className="about-image-reveal">
          <img
            className="about-team-image about-team-image--desktop"
            src={data.teamImageDesktop?.src}
            alt={data.teamImageAlt}
          />
          <img
            className="about-team-image about-team-image--mobile"
            src={data.teamImageMobile?.src}
            alt={data.teamImageAlt}
          />
        </div>
      </section>

      <section
        ref={storyRef}
        className={`about-story${storyVisible ? " is-visible" : ""}${lightTransitioned ? " is-transitioned" : ""}`}
        aria-labelledby="about-story-title"
        data-header-theme="dark"
      >
        <p className="about-story-eyebrow">{data.storyEyebrow}</p>
        <div id="about-story-title" className="about-story-main">
          <div className="about-story-line">
            <span className="split-rise">
              {data.storyLines.map((line, index) => (
                <Fragment key={index}>
                  {index > 0 && (
                    <>
                      <br className="about-story-desktop-break" />{" "}
                    </>
                  )}
                  <SplitWords text={line} mask offset={lineOffsets(data.storyLines)[index]} />
                </Fragment>
              ))}
            </span>
          </div>
        </div>
        <div className="about-story-support">
          {/* Wrapper span: the original `.about-story-line > span` rules (one
              block per line) must not reach the individual word spans. */}
          <p className="about-story-line">
            <span className="split-fade">
              {data.storySupportLines.map((line, index) => (
                <Fragment key={index}>
                  {index > 0 && (
                    <>
                      <br className="about-story-support-break" />{" "}
                    </>
                  )}
                  <SplitWords text={line} offset={lineOffsets(data.storySupportLines)[index]} />
                </Fragment>
              ))}
            </span>
          </p>
        </div>
      </section>

      <div className={`about-light-sections${lightTransitioned ? " is-transitioned" : ""}`} data-header-theme="light">
        <section ref={carouselRef} className="about-carousel" aria-label="Crackwits moments">
          <div className="about-carousel-track">
            {[0, 1].map((setIndex) => (
              <div key={setIndex} className="about-carousel-set" aria-hidden={setIndex === 1}>
                {data.carousel.map((image, imageIndex) => (
                  <div key={`${setIndex}-${imageIndex}`} className="about-carousel-card">
                    <CmsImage
                      image={image}
                      alt={setIndex === 0 ? image.alt : ""}
                      sizes="(max-width: 767px) 204px, 360px"
                      draggable={false}
                    />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </section>

        <section
          ref={statisticsRef}
          className={`about-statistics${statisticsVisible ? " is-visible" : ""}`}
          aria-labelledby="about-statistics-title"
        >
          <div className="about-statistics-inner">
            <div className="about-statistics-heading-mask is-visible">
              <h2 ref={statisticsHeadingRef} id="about-statistics-title">
                {data.statsHeading}
              </h2>
            </div>
            <div className="about-statistics-grid">
              {data.stats.map((stat, index) => (
                <div key={stat.label} className="about-statistic" style={{ "--stat-i": index } as CSSProperties}>
                  <div className="about-statistic-value" role="img" aria-label={`${stat.value}${stat.suffix}`}>
                    <CountUp value={stat.value} start={statisticsVisible} delay={index * COUNT_STAGGER_MS} />
                    <span className="about-statistic-suffix" aria-hidden="true">
                      {stat.suffix}
                    </span>
                  </div>
                  <p>{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section
          ref={approachRef}
          className={`about-approach${approachVisible ? " is-visible" : ""}`}
          aria-labelledby="about-approach-title"
        >
          <div className="about-approach-header">
            <div className="about-approach-eyebrow-mask">
              <p className="about-approach-eyebrow">{data.approach.eyebrow}</p>
            </div>
            <div className="about-approach-heading-mask">
              <h2 id="about-approach-title">
                {data.approach.headingLines.map((line) => (
                  <span key={line}>{line}</span>
                ))}
              </h2>
            </div>
          </div>
          <div className="about-approach-grid">
            {data.approach.cards.map((card, cardIndex) => (
              <article
                key={cardIndex}
                className={`about-approach-card about-approach-card--${APPROACH_CARD_CLASSES[cardIndex] ?? cardIndex}`}
              >
                <div className="about-approach-card-top">
                  <div className="about-approach-circles" aria-hidden="true">
                    {APPROACH_CIRCLES[cardIndex]?.map((solid, circleIndex) => (
                      <span key={circleIndex} className={solid ? "is-solid" : undefined} />
                    ))}
                  </div>
                  <p className="about-approach-number">{String(cardIndex + 1).padStart(2, "0")}</p>
                </div>
                <div className="about-approach-copy">
                  <h3>
                    {card.titleLines.map((line, lineIndex) => (
                      <Fragment key={lineIndex}>
                        {lineIndex > 0 && <br />}
                        {line}
                      </Fragment>
                    ))}
                  </h3>
                  <div className="about-approach-divider" />
                  <p className="about-approach-description">{card.description}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section
          ref={leadTeamRef}
          className={`about-lead-team${leadTeamVisible ? " is-visible" : ""}`}
          aria-labelledby="about-lead-team-title"
        >
          <div className="about-lead-team-top">
            <div className="about-lead-team-heading">
              <div className="about-lead-team-eyebrow-mask">
                <p className="about-lead-team-eyebrow">{data.leadTeam.eyebrow}</p>
              </div>
              <div className="about-lead-team-title-mask">
                <h2 id="about-lead-team-title">
                  {data.leadTeam.headingLines.map((line) => (
                    <span key={line}>{line}</span>
                  ))}
                </h2>
              </div>
            </div>
            <div className="about-lead-team-portraits">
              {leads.map((lead, leadIndex) => (
                <article key={lead.name} className="about-lead-person">
                  <div
                    className={`about-lead-portrait${leadIndex === 1 ? " about-lead-portrait--carla" : ""}`}
                    onPointerEnter={handleLeadEnter}
                    onPointerLeave={handleLeadLeave}
                  >
                    <CmsImage image={lead.photo} alt={lead.name} sizes="(max-width: 767px) 100vw, 419px" />
                  </div>
                  <h3>{lead.name.toUpperCase()}</h3>
                  <p>{lead.role}</p>
                </article>
              ))}
            </div>
          </div>

          <div className="about-lead-team-table" role="table" aria-label="Crackwits team">
            <div className="about-lead-team-row about-lead-team-row--header" role="row">
              {data.leadTeam.tableColumns.map((column) => (
                <span key={column} role="columnheader">
                  {column}
                </span>
              ))}
            </div>
            {team.map(({ name, role, nickname: notable }, index) => (
              <div
                key={name}
                className="about-lead-team-row"
                role="row"
                onPointerEnter={(event) => showRowPreview(event, index)}
                onPointerMove={(event) => showRowPreview(event, index)}
                onPointerLeave={hideRowPreview}
              >
                <span role="cell">{name}</span>
                <span role="cell">{role}</span>
                <span role="cell">{notable}</span>
              </div>
            ))}
          </div>

          <div className="about-lead-team-mobile-list" aria-label="Crackwits team members">
            {team.map(({ name, role, nickname: notable, photo }) => (
              <div
                key={name}
                className="about-lead-team-mobile-row"
                onClick={() => setPreview({ src: photo?.src ?? "", name, x: 0, y: 0 })}
              >
                <h3>{name}</h3>
                <p>{role}</p>
                <p>{notable}</p>
                {preview?.name === name && <img className="about-lead-mobile-preview" src={preview.src} alt="" />}
              </div>
            ))}
          </div>

          {preview && (
            <div className="about-lead-preview" style={{ left: preview.x, top: preview.y }} aria-hidden="true">
              <img key={preview.src} src={preview.src} alt="" />
            </div>
          )}
        </section>

        <section
          ref={commitmentRef}
          className={`about-commitment${commitmentVisible ? " is-visible" : ""}`}
          aria-labelledby="about-commitment-title"
        >
          <div className="about-commitment-copy">
            <div className="about-commitment-eyebrow-mask">
              <p className="about-commitment-eyebrow">{commitment.eyebrow}</p>
            </div>
            <h2 id="about-commitment-title" className="commitment-heading split-rise" aria-label={commitment.text}>
              {commitment.desktopLines.map((line, index) => (
                <CommitmentLine
                  key={line}
                  line={line}
                  offset={lineOffsets(commitment.desktopLines)[index]}
                  variant="desktop"
                />
              ))}
              {commitment.mobileLines.map((line, index) => (
                <CommitmentLine
                  key={line}
                  line={line}
                  offset={lineOffsets(commitment.mobileLines)[index]}
                  variant="mobile"
                />
              ))}
            </h2>
            <p className="about-commitment-support">
              {commitment.support}
            </p>
            <Link className="about-commitment-cta" href={commitment.ctaHref}>
              {commitment.ctaLabel}
            </Link>
          </div>
          <figure className="about-commitment-visual">
            <img
              className="commitment-image"
              src={commitment.image?.src}
              alt={commitment.image?.alt}
            />
          </figure>
        </section>

        <SiteFooter footerRef={footerRef} visible={footerVisible} />
      </div>
    </main>
  );
}
