/**
 * View-models: the plain, serialisable shapes the page components render.
 * Loaders in `./index.ts` map Payload documents onto these, so components never
 * see Payload types, relationship ids or cache details.
 */

export type Img = {
  /** Public URL (bucket URL, or the Payload file route when storage is local). */
  src: string;
  alt: string;
  width: number | null;
  height: number | null;
  /** Tiny base64 preview for the `next/image` blur placeholder. */
  blur: string | null;
  mimeType: string | null;
};

export type Meta = {
  title: string | null;
  description: string | null;
  image: Img | null;
};

export type Category =
  "F&B" | "ENTERTAINMENT" | "FINANCE" | "REAL ESTATE" | "INDUSTRIAL" | "HEALTHCARE" | "RETAIL" | "HOME SERVICES";

export type BoardTypeface =
  | "Montserrat"
  | "Playfair Display"
  | "DM Serif Display"
  | "Cormorant Garamond"
  | "Fraunces"
  | "Space Grotesk"
  | "Syne"
  | "Manrope"
  | "Archivo Black"
  | "Unbounded"
  | "Outfit"
  | "Bricolage Grotesque"
  | "IBM Plex Sans Arabic";

export type Link = { label: string; href: string };

export type SocialLink = { label: string; url: string; icon: Img };

export type SiteChrome = {
  settings: {
    siteName: string;
    email: string;
    locations: string;
    socials: SocialLink[];
    foundedYear: number;
    legalName: string;
    notFound: { headingLines: string[]; links: string[] };
  };
  header: { logo: Img | null; emblem: Img | null; ctaLabel: string; ctaHref: string; nav: Link[] };
  footer: {
    ctaLine1: string;
    ctaLine2: string;
    wordmark: Img | null;
    tagline: string;
    legalLinks: Link[];
    menuLegalLinks: Link[];
  };
};

/** Card used by the Work grid, the home page and "More Work". */
export type WorkCard = {
  slug: string;
  name: string;
  category: Category;
  thumbnail: Img | null;
  hover: Img | null;
};

export type WorkPageData = {
  titleLines: string[];
  filters: string[];
  brands: WorkCard[];
  meta: Meta;
};

export type Stat = { value: number | null; decimals: number; suffix: string; label: string };

export type BrandTokens = {
  wordmark: string;
  typeface: BoardTypeface;
  palette: { name: string; hex: string }[];
  line: string;
  pattern: "stripes" | "dots" | "grid" | "arcs" | "waves" | "diagonal";
  voice: string[];
};

export type CaseMedia =
  | { kind: "image"; image: Img | null; ai: boolean }
  | {
      kind: "browser";
      image: Img | null;
      url: string;
      nav: string[];
      headline: string;
      cta: string;
      ai: boolean;
    }
  | { kind: "phone"; image: Img | null; handle: string; caption: string; ai: boolean }
  | { kind: "poster"; alt: string; line: string };

export type CaseSection = {
  layout: "lead" | "feature" | "duo";
  title: [string, string];
  body: string[];
  media: CaseMedia[];
};

export type CaseStudyData = {
  slug: string;
  name: string;
  category: Category;
  subtitle: string;
  thumbnail: Img | null;
  cover: { image: Img | null; ai: boolean };
  overview: string[];
  services: string[];
  stats: Stat[];
  brandBoard: { kind: "image"; image: Img | null } | { kind: "tokens"; tokens: BrandTokens; images: Img[] };
  sections: CaseSection[];
  outcome: string;
  more: WorkCard[];
  /** True while copy/imagery are temporary: shows the Draft badge and noindex. */
  draft: boolean;
  review: string[];
  meta: Meta;
};

export type ServiceItem = {
  number: string;
  title: string;
  description: string;
  tags: string[];
  video: string;
};

export type PartnerItem = { name: string; logo: string; width: number; height: number };

export type TestimonialItem = { quote: string; name: string; role: string };

export type HomeData = {
  greetings: string[];
  heroDesktop: string[];
  heroMobile: string[];
  showreel: string;
  since: { eyebrow: string; title: string; copy: string };
  selectedWork: {
    eyebrow: string;
    titleLines: string[];
    items: {
      slug: string;
      name: string;
      category: Category;
      image: Img | null;
      hover: Img | null;
      defaultImageClass: boolean;
    }[];
  };
  services: { eyebrow: string; headingLines: string[]; items: ServiceItem[] };
  partners: { eyebrow: string; heading: string; items: PartnerItem[] };
  testimonials: { eyebrow: string; headingLines: string[]; items: TestimonialItem[] };
  meta: Meta;
};

export type TeamMemberItem = { name: string; role: string; nickname: string; photo: Img | null };

export type AboutData = {
  titleLines: string[];
  teamImageDesktop: Img | null;
  teamImageMobile: Img | null;
  teamImageAlt: string;
  storyEyebrow: string;
  storyLines: string[];
  storySupportLines: string[];
  carousel: Img[];
  statsHeading: string;
  stats: { value: number; suffix: string; label: string }[];
  approach: { eyebrow: string; headingLines: string[]; cards: { titleLines: string[]; description: string }[] };
  leadTeam: { eyebrow: string; headingLines: string[]; tableColumns: string[]; leads: TeamMemberItem[] };
  team: TeamMemberItem[];
  commitment: {
    eyebrow: string;
    text: string;
    desktopLines: string[];
    mobileLines: string[];
    support: string;
    ctaLabel: string;
    ctaHref: string;
    image: Img | null;
  };
  meta: Meta;
};

export type ServicesPageData = {
  titleLines: string[];
  industriesHeading: string;
  services: ServiceItem[];
  industries: { name: string; image: Img | null }[];
  meta: Meta;
};

export type InsightItem = {
  slug: string;
  title: string;
  category: string;
  image: Img | null;
  /** Internal detail page: always /insights/<slug>. */
  href: string;
  /** ISO date, or null when the article has none. */
  date: string | null;
  excerpt: string;
};

export type InsightsPageData = {
  titleLines: string[];
  filters: string[];
  cursorLabel: string;
  items: InsightItem[];
  meta: Meta;
};

export type BriefFormData = {
  title: string;
  servicesHeading: string;
  serviceOptions: string[];
  contactHeading: string;
  countryCodes: string[];
  defaultCountryCode: string;
  submitLabel: string;
  sentLabel: string;
  successMessage: string;
  sendingMessage: string;
  thankYouTitle: string;
  errorTitle: string;
  sendAnotherLabel: string;
  meta: Meta;
};

export type LegalSection = {
  heading: string;
  paragraphs: string[];
  bullets: string[];
  compactBullets: boolean;
  subheading: string | null;
  subBullets: string[];
  table: { columns: string[]; rows: string[][] } | null;
};

export type LegalDocument = {
  slug: string;
  title: string;
  updated: string | null;
  intro: string | null;
  sections: LegalSection[];
};

export type Figure = { image: Img | null; captions: string[]; threeColumns: boolean };

export type ArticleBlock =
  | { type: "hero"; titleLines: string[]; figure: Figure }
  | { type: "intro"; text: string }
  | {
      type: "section";
      variant: "imagination" | "behind" | "refinement" | "purpose";
      headingLines: string[];
      paragraphs: string[];
      stories: { reverse: boolean; heading: string; paragraphs: string[]; figure: Figure }[];
      wideFigure: Figure | null;
    }
  | { type: "closing"; headingLines: string[]; text: string; caption: string | null }
  | { type: "moreInsights"; heading: string; items: InsightItem[] };

export type PageData = {
  slug: string;
  title: string;
  blocks: ArticleBlock[];
  meta: Meta;
};

export type TextRun = { text: string; bold?: boolean; italic?: boolean; code?: boolean; href?: string };

export type ArticleNode =
  | { type: "heading"; level: 2 | 3 | 4; runs: TextRun[] }
  | { type: "paragraph"; runs: TextRun[] }
  | { type: "quote"; runs: TextRun[] }
  | { type: "list"; ordered: boolean; items: TextRun[][] }
  | { type: "image"; image: Img; caption: string }
  | { type: "divider" };

export type InsightArticle = {
  slug: string;
  title: string;
  category: string;
  date: string | null;
  readingMinutes: number;
  excerpt: string;
  hero: { image: Img; caption: string } | null;
  body: ArticleNode[];
  /** The article's original publication, e.g. on Medium. */
  originalUrl: string | null;
  meta: Meta;
};

/** What /insights/<slug> renders: a written article, or an editorial layout built from Pages blocks. */
export type InsightDetail = { kind: "article"; article: InsightArticle } | { kind: "page"; page: PageData; meta: Meta };
