/**
 * Imports the site's original hardcoded content (and its images from /public)
 * into Payload. Safe to run repeatedly: media and documents are matched by
 * filename / slug and updated in place.
 *
 *   npm run seed
 */
import type { Insight } from "@/payload-types";
import fs from "node:fs/promises";
import path from "node:path";

import config from "@payload-config";
import { getPayload, type Payload, type RequiredDataFromCollectionSlug } from "payload";

import { BRANDS, WORK_FILTERS } from "./legacy/brands";
import { CASE_STUDIES } from "./legacy/caseStudies";
import type { CaseStudy as LegacyCaseStudy, Media as LegacyMedia, Section as LegacySection } from "./legacy/types";
import { COOKIES_POLICY, PRIVACY_POLICY, TERMS_AND_CONDITIONS, type LegalDocument } from "./legacy/legal";

import { buildArticle } from "./articles";
import * as data from "./data";

const PUBLIC_DIR = path.resolve(process.cwd(), "public");
const context = { disableRevalidate: true };

const MIME: Record<string, string> = {
  ".webp": "image/webp",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".gif": "image/gif",
  ".svg": "image/svg+xml",
  ".avif": "image/avif",
  ".mp4": "video/mp4",
};

const lines = (values: readonly string[]) => values.map((text) => ({ text }));

const humanise = (publicPath: string): string =>
  path
    .basename(publicPath, path.extname(publicPath))
    .replace(/[_-]+/g, " ")
    .replace(/\s+[0-9a-f]{10}$/i, "")
    .trim();

/** Uploads a file from /public once and returns its media id. */
function createMediaUploader(payload: Payload) {
  const ids = new Map<string, number>();

  return async (publicPath: string, alt?: string): Promise<number> => {
    const normalised = publicPath.replace(/^\/+/, "");
    const known = ids.get(normalised);
    if (known) return known;

    const filename = normalised.replace(/\//g, "-");
    const existing = await payload.find({
      collection: "media",
      where: { filename: { equals: filename } },
      limit: 1,
      depth: 0,
      pagination: false,
    });
    if (existing.docs[0]) {
      ids.set(normalised, existing.docs[0].id);
      return existing.docs[0].id;
    }

    const ext = path.extname(normalised).toLowerCase();
    const buffer = await fs.readFile(path.join(PUBLIC_DIR, normalised));
    const created = await payload.create({
      collection: "media",
      data: { alt: alt ?? humanise(normalised) },
      file: { data: buffer, mimetype: MIME[ext] ?? "application/octet-stream", name: filename, size: buffer.length },
      context,
    });
    payload.logger.info(`media  ${filename}`);
    ids.set(normalised, created.id);
    return created.id;
  };
}

type Upload = ReturnType<typeof createMediaUploader>;

async function upsert<
  C extends
    | "case-studies"
    | "pages"
    | "legal-pages"
    | "insights"
    | "services"
    | "industries"
    | "partners"
    | "testimonials"
    | "team-members",
>(
  payload: Payload,
  collection: C,
  where: Record<string, { equals: string }>,
  create: () => Promise<Record<string, unknown>>,
): Promise<number> {
  const existing = await payload.find({ collection, where, limit: 1, depth: 0, pagination: false, draft: true });
  // Seed bodies are assembled from plain content objects; this is the one place they meet the generated types.
  const body = (await create()) as RequiredDataFromCollectionSlug<C>;
  if (existing.docs[0]) {
    await payload.update({
      collection,
      id: existing.docs[0].id,
      data: body as never /* Payload cannot express DeepPartial for a generic slug */,
      context,
    });
    return existing.docs[0].id;
  }
  const created = await payload.create({ collection, data: body, context });
  return created.id;
}

/* ------------------------------------------------------------- case studies */

async function caseMedia(media: LegacyMedia, upload: Upload) {
  switch (media.kind) {
    case "image":
      return {
        blockType: "image" as const,
        image: await upload(media.src, media.alt),
        alt: media.alt,
        ai: Boolean(media.ai),
      };
    case "browser":
      return {
        blockType: "browser" as const,
        image: await upload(media.src, media.alt),
        alt: media.alt,
        url: media.url,
        nav: lines(media.nav),
        headline: media.headline,
        cta: media.cta,
        ai: Boolean(media.ai),
      };
    case "phone":
      return {
        blockType: "phone" as const,
        image: await upload(media.src, media.alt),
        alt: media.alt,
        handle: media.handle,
        caption: media.caption,
        ai: Boolean(media.ai),
      };
    case "poster":
      return { blockType: "poster" as const, alt: media.alt, line: media.line };
  }
}

async function caseSection(section: LegacySection, upload: Upload) {
  return {
    layout: section.layout,
    titleLine1: section.title[0],
    titleLine2: section.title[1],
    body: lines(section.body),
    media: await Promise.all(section.media.map((media) => caseMedia(media, upload))),
  };
}

async function seedCaseStudies(payload: Payload, upload: Upload) {
  const ids = new Map<string, number>();
  for (const [index, brand] of BRANDS.entries()) {
    const study: LegacyCaseStudy | undefined = CASE_STUDIES.find((s) => s.slug === brand.slug);
    if (!study) continue;

    const id = await upsert(payload, "case-studies", { slug: { equals: study.slug } }, async () => ({
      name: study.name,
      slug: study.slug,
      category: study.category,
      order: index * 10,
      subtitle: study.subtitle,
      thumbnail: await upload(brand.thumbnail, `${study.name} project`),
      hoverImage: await upload(brand.hover, `${study.name} brand experience`),
      cover: { image: await upload(study.cover.src, study.cover.alt), ai: Boolean(study.cover.ai) },
      overview: lines(study.overview),
      services: lines(study.services),
      stats: study.stats.map((stat) => ({
        value: stat.value,
        decimals: stat.decimals ?? 0,
        suffix: stat.suffix ?? "",
        label: stat.label,
      })),
      brandBoard:
        study.brandBoard.kind === "image"
          ? { kind: "image", image: await upload(study.brandBoard.src, study.brandBoard.alt) }
          : {
              kind: "tokens",
              tokens: {
                wordmark: study.brandBoard.tokens.wordmark,
                typeface: study.brandBoard.tokens.typeface,
                palette: study.brandBoard.tokens.palette,
                line: study.brandBoard.tokens.line,
                pattern: study.brandBoard.tokens.pattern,
                voice: lines(study.brandBoard.tokens.voice),
                images: await Promise.all(
                  study.brandBoard.images.map(async (src) => ({
                    image: await upload(src, `${study.name} brand board`),
                  })),
                ),
              },
            },
      sections: await Promise.all(study.sections.map((section) => caseSection(section, upload))),
      outcome: study.outcome,
      needsReview: study.draft,
      reviewNotes: lines(study.review),
      _status: "published",
    }));
    ids.set(study.slug, id);
    payload.logger.info(`case study ${study.slug}`);
  }

  // Second pass: "More Work" relationships need every study to exist.
  for (const study of CASE_STUDIES) {
    const id = ids.get(study.slug);
    if (!id) continue;
    const more = study.more.map((slug) => ids.get(slug)).filter((value): value is number => value !== undefined);
    await payload.update({ collection: "case-studies", id, data: { more, _status: "published" }, context });
  }
  return ids;
}

/* --------------------------------------------------------------- the rest */

async function seedPeople(payload: Payload, upload: Upload) {
  const teamDir = path.join(PUBLIC_DIR, "about", "team");
  const files = await fs.readdir(teamDir);

  for (const [index, lead] of data.LEADS.entries()) {
    await upsert(payload, "team-members", { name: { equals: lead.name } }, async () => ({
      name: lead.name,
      role: lead.role,
      group: "lead",
      photo: await upload(lead.photo, lead.name),
      order: index * 10,
    }));
  }

  for (const [index, [name, role, nickname]] of data.TEAM.entries()) {
    const first = name.split(" ")[0].toLowerCase();
    const file = files.find((f) => f.toLowerCase().startsWith(`${first}_`));
    if (!file) throw new Error(`No portrait found in public/about/team for ${name}`);
    await upsert(payload, "team-members", { name: { equals: name } }, async () => ({
      name,
      role,
      nickname,
      group: "team",
      photo: await upload(`about/team/${file}`, name),
      order: index * 10,
    }));
  }
}

async function seedCollections(payload: Payload, upload: Upload) {
  for (const [index, service] of data.SERVICES.entries()) {
    await upsert(payload, "services", { title: { equals: service.title } }, async () => ({
      title: service.title,
      description: service.description,
      tags: lines(service.tags),
      video: await upload(service.video, `${service.title} preview`),
      order: index * 10,
    }));
  }

  for (const [index, [name, image]] of data.INDUSTRIES.entries()) {
    await upsert(payload, "industries", { name: { equals: name } }, async () => ({
      name,
      image: await upload(image, name),
      order: index * 10,
    }));
  }

  for (const [index, [file, name, width, height]] of data.PARTNERS.entries()) {
    await upsert(payload, "partners", { name: { equals: name } }, async () => ({
      name,
      logo: await upload(`partners/${file}.svg`, `${name} logo`),
      width,
      height,
      order: index * 10,
    }));
  }

  for (const [index, testimonial] of data.TESTIMONIALS.entries()) {
    await upsert(payload, "testimonials", { name: { equals: testimonial.name } }, async () => ({
      ...testimonial,
      order: index * 10,
    }));
  }

  const insightIds = new Map<string, number>();
  for (const [index, insight] of data.INSIGHTS.entries()) {
    const id = await upsert(payload, "insights", { title: { equals: insight.title } }, async () => ({
      title: insight.title,
      slug: insight.slug,
      category: insight.category,
      image: await upload(insight.image, insight.title),
      order: index * 10,
      _status: "published",
      // Written articles bring their own body, hero, date and original link; Creative Output
      // gets its excerpt here and its layout page in seedCreativeOutput.
      ...(insight.article
        ? await buildArticle(insight.article, upload)
        : { excerpt: "excerpt" in insight ? insight.excerpt : "" }),
    }));
    insightIds.set(insight.title, id);
  }

  for (const doc of [
    { slug: "privacy-policy", doc: PRIVACY_POLICY },
    { slug: "terms-and-conditions", doc: TERMS_AND_CONDITIONS },
    { slug: "cookies", doc: COOKIES_POLICY },
  ] satisfies { slug: string; doc: LegalDocument }[]) {
    await upsert(payload, "legal-pages", { slug: { equals: doc.slug } }, async () => ({
      title: doc.doc.title,
      slug: doc.slug,
      updated: doc.doc.updated ?? "",
      intro: doc.doc.intro ?? "",
      sections: doc.doc.sections.map((section) => ({
        heading: section.heading,
        paragraphs: (section.paragraphs ?? []).map((text) => ({ text })),
        bullets: lines(section.bullets ?? []),
        compactBullets: Boolean(section.compactBullets),
        subheading: section.subheading ?? "",
        subBullets: lines(section.subBullets ?? []),
        table: section.table
          ? { columns: lines(section.table.columns), rows: section.table.rows.map((row) => ({ cells: lines(row) })) }
          : { columns: [], rows: [] },
      })),
    }));
  }

  return insightIds;
}

async function seedCreativeOutput(payload: Payload, upload: Upload, insightIds: Map<string, number>) {
  const c = data.CREATIVE_OUTPUT;
  const figure = async (image: string, alt: string, captions: string[], threeColumns: boolean) => ({
    image: await upload(image, alt),
    captions: lines(captions),
    threeColumns,
  });
  const paragraphs = (values: string[]) => values.map((text) => ({ text }));
  const section = async (
    variant: "imagination" | "behind" | "refinement" | "purpose",
    block: { headingLines: string[]; paragraphs: string[] },
    extra: Record<string, unknown>,
  ) => ({
    blockType: "articleSection" as const,
    variant,
    headingLines: lines(block.headingLines),
    paragraphs: paragraphs(block.paragraphs),
    ...extra,
  });

  const layout = [
    {
      blockType: "articleHero" as const,
      titleLines: lines(c.hero.titleLines),
      figure: await figure(c.hero.image, c.hero.alt, c.hero.captions, false),
    },
    { blockType: "articleIntro" as const, text: c.intro },
    await section("imagination", c.imagination, {
      wideFigure: await figure(c.imagination.image, c.imagination.alt, c.imagination.captions, false),
    }),
    await section("behind", c.behind, {
      stories: await Promise.all(
        c.behind.stories.map(async (story) => ({
          reverse: story.reverse,
          heading: story.heading,
          paragraphs: paragraphs(story.paragraphs),
          figure: await figure(story.image, story.alt, story.captions, story.threeColumns),
        })),
      ),
    }),
    await section("refinement", c.refinement, {
      wideFigure: await figure(c.refinement.image, c.refinement.alt, c.refinement.captions, false),
    }),
    await section("purpose", c.purpose, {
      wideFigure: await figure(c.purpose.image, c.purpose.alt, c.purpose.captions, true),
    }),
    {
      blockType: "articleClosing" as const,
      headingLines: lines(c.closing.headingLines),
      text: c.closing.text,
      caption: c.closing.caption,
    },
    {
      blockType: "moreInsights" as const,
      heading: c.moreInsights.heading,
      items: c.moreInsights.titles.map((title) => insightIds.get(title)).filter((id): id is number => id !== undefined),
    },
  ];

  // The article lives on its Insight, not in the Pages collection.
  const creative = data.INSIGHTS.find((insight) => insight.slug === c.slug);
  const insightId = creative ? insightIds.get(creative.title) : undefined;
  if (!insightId) throw new Error("Creative Output insight was not seeded");
  await payload.update({
    collection: "insights",
    id: insightId,
    data: { layout: layout as NonNullable<Insight["layout"]>, _status: "published" },
    context,
  });

  // Earlier versions stored the layout as a page: remove that copy.
  const oldPages = await payload.find({
    collection: "pages",
    where: { slug: { equals: c.slug } },
    limit: 5,
    depth: 0,
    pagination: false,
    draft: true,
  });
  for (const page of oldPages.docs) await payload.delete({ collection: "pages", id: page.id, context });
}

/* ----------------------------------------------------------------- globals */

async function seedGlobals(payload: Payload, upload: Upload, caseStudyIds: Map<string, number>) {
  const social = await Promise.all(
    data.SITE.socials.map(async (item) => ({
      label: item.label,
      url: item.url,
      icon: await upload(item.icon, `${item.label} icon`),
    })),
  );

  await payload.updateGlobal({
    slug: "site-settings",
    context,
    data: {
      siteName: data.SITE.siteName,
      defaultTitle: data.SITE.defaultTitle,
      defaultDescription: data.SITE.defaultDescription,
      contactEmail: data.SITE.contactEmail,
      locations: data.SITE.locations,
      socialLinks: social,
      foundedYear: data.SITE.foundedYear,
      legalName: data.SITE.legalName,
      notFound: { headingLines: lines(data.SITE.notFound.headingLines), links: lines(data.SITE.notFound.links) },
    },
  });

  await payload.updateGlobal({
    slug: "header",
    context,
    data: {
      logo: await upload("crackwits-logo.png", "Crackwits — Works. Words. Wonders."),
      emblem: await upload("crackwits-emblem-supplied.gif", "Crackwits"),
      ctaLabel: data.HEADER.ctaLabel,
      ctaHref: data.HEADER.ctaHref,
      navItems: data.HEADER.nav,
    },
  });

  await payload.updateGlobal({
    slug: "footer",
    context,
    data: {
      ...data.FOOTER,
      wordmark: await upload("footer-attached-logo.png", "Crackwits"),
    },
  });

  const sw = data.HOME.selectedWork;
  await payload.updateGlobal({
    slug: "home",
    context,
    data: {
      loaderGreetings: lines(data.HOME.loaderGreetings),
      heroLinesDesktop: lines(data.HOME.heroLinesDesktop),
      heroLinesMobile: lines(data.HOME.heroLinesMobile),
      showreel: await upload("crackwits-showreel.mp4", "Crackwits showreel"),
      since: data.HOME.since,
      selectedWork: {
        eyebrow: sw.eyebrow,
        titleLines: lines(sw.titleLines),
        items: await Promise.all(
          sw.items.map(async (item) => {
            const caseStudy = caseStudyIds.get(item.slug);
            if (!caseStudy) throw new Error(`Selected work: unknown case study ${item.slug}`);
            return {
              caseStudy,
              label: item.label,
              image: await upload(item.image, `${item.slug} project`),
              hoverImage: await upload(item.hover, `${item.slug} project hover`),
              defaultImageClass: item.defaultImageClass,
            };
          }),
        ),
      },
      services: { eyebrow: data.HOME.services.eyebrow, headingLines: lines(data.HOME.services.headingLines) },
      partners: data.HOME.partners,
      testimonials: {
        eyebrow: data.HOME.testimonials.eyebrow,
        headingLines: lines(data.HOME.testimonials.headingLines),
      },
    },
  });

  const about = data.ABOUT;
  await payload.updateGlobal({
    slug: "about",
    context,
    data: {
      titleLines: lines(about.titleLines),
      teamImageDesktop: await upload(about.teamImageDesktop, about.teamImageAlt),
      teamImageMobile: await upload(about.teamImageMobile, about.teamImageAlt),
      teamImageAlt: about.teamImageAlt,
      storyEyebrow: about.storyEyebrow,
      storyLines: lines(about.storyLines),
      storySupportLines: lines(about.storySupportLines),
      carousel: await Promise.all(
        about.carousel.map(async (file) => ({
          image: await upload(`about/carousel/${file}`, "Crackwits team moment"),
        })),
      ),
      statsHeading: about.statsHeading,
      stats: about.stats,
      approach: {
        eyebrow: about.approach.eyebrow,
        headingLines: lines(about.approach.headingLines),
        cards: about.approach.cards.map((card) => ({
          titleLines: lines(card.titleLines),
          description: card.description,
        })),
      },
      leadTeam: {
        eyebrow: about.leadTeam.eyebrow,
        headingLines: lines(about.leadTeam.headingLines),
        tableColumns: lines(about.leadTeam.tableColumns),
      },
      commitment: {
        eyebrow: about.commitment.eyebrow,
        text: about.commitment.text,
        desktopLines: lines(about.commitment.desktopLines),
        mobileLines: lines(about.commitment.mobileLines),
        support: about.commitment.support,
        ctaLabel: about.commitment.ctaLabel,
        ctaHref: about.commitment.ctaHref,
        image: await upload(about.commitment.image, about.commitment.imageAlt),
      },
    },
  });

  await payload.updateGlobal({
    slug: "work-page",
    context,
    data: { titleLines: lines(data.WORK_PAGE.titleLines), filters: lines(WORK_FILTERS) },
  });
  await payload.updateGlobal({
    slug: "services-page",
    context,
    data: { titleLines: lines(data.SERVICES_PAGE.titleLines), industriesHeading: data.SERVICES_PAGE.industriesHeading },
  });
  await payload.updateGlobal({
    slug: "insights-page",
    context,
    data: {
      titleLines: lines(data.INSIGHTS_PAGE.titleLines),
      filters: lines(data.INSIGHTS_PAGE.filters),
      cursorLabel: data.INSIGHTS_PAGE.cursorLabel,
    },
  });
  await payload.updateGlobal({
    slug: "brief-form",
    context,
    data: {
      ...data.BRIEF_FORM,
      serviceOptions: lines(data.BRIEF_FORM.serviceOptions),
      countryCodes: lines(data.BRIEF_FORM.countryCodes),
    },
  });
}

/* -------------------------------------------------------------------- main */

async function seedAdmin(payload: Payload) {
  const email = process.env.SEED_ADMIN_EMAIL;
  const password = process.env.SEED_ADMIN_PASSWORD;
  if (!email || !password) return;
  const existing = await payload.find({ collection: "users", where: { email: { equals: email } }, limit: 1, depth: 0 });
  if (existing.docs[0]) return;
  await payload.create({ collection: "users", data: { email, password, name: "Admin", roles: ["admin"] }, context });
  payload.logger.info(`admin user ${email}`);
}

async function main() {
  const payload = await getPayload({ config });
  const upload = createMediaUploader(payload);

  await seedAdmin(payload);
  await seedPeople(payload, upload);
  const caseStudyIds = await seedCaseStudies(payload, upload);
  const insightIds = await seedCollections(payload, upload);
  await seedCreativeOutput(payload, upload, insightIds);
  await seedGlobals(payload, upload, caseStudyIds);

  payload.logger.info("Seed complete.");
  process.exit(0);
}

// Top-level await: `payload run` exits as soon as the module finishes evaluating.
try {
  await main();
} catch (error) {
  console.error(error);
  process.exit(1);
}
