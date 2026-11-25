import type { Metadata } from "next";
import { CaseStudyPage } from "@/components/case-study/CaseStudyPage";
import { getCaseStudy, getCaseStudySlugs, getSiteDefaults, requireCaseStudy } from "@/lib/cms";
import { buildMetadata } from "@/utilities/seo";

type Params = { slug: string };

/** Pre-render every published case study; new ones are rendered on first request. */
export async function generateStaticParams(): Promise<Params[]> {
  return (await getCaseStudySlugs()).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const study = await getCaseStudy((await params).slug);
  if (!study) return {};
  const defaults = await getSiteDefaults();
  return buildMetadata({
    meta: { ...study.meta, title: study.meta.title ?? `${study.name} — Case Study | ${defaults.siteName}` },
    siteName: defaults.siteName,
    defaultTitle: defaults.title,
    defaultDescription: study.subtitle,
    defaultImage: study.cover.image,
    path: `/work/${study.slug}`,
    noindex: study.draft,
    type: "article",
  });
}

export default async function CaseStudyRoute({ params }: { params: Promise<Params> }) {
  const study = await requireCaseStudy((await params).slug);

  // Keyed by slug so moving between case studies remounts the page (the
  // heading word reveal rewrites heading text nodes React would otherwise reuse).
  return <CaseStudyPage key={study.slug} study={study} />;
}
