import type { Field, GlobalConfig } from "payload";

import { isStaff } from "@/access";
import { mediaField, textList } from "@/fields";
import { revalidateGlobal } from "@/hooks/revalidate";

const make = (config: Omit<GlobalConfig, "access" | "hooks">): GlobalConfig => ({
  ...config,
  access: { read: () => true, update: isStaff },
  hooks: { afterChange: [revalidateGlobal(`global-${config.slug}`)] },
});

const linkFields = (labelName = "label"): Field[] => [
  { name: labelName, type: "text", required: true },
  { name: "href", type: "text", required: true, admin: { description: "Path like /work, or a full URL." } },
];

const SiteSettings = make({
  slug: "site-settings",
  label: "Site settings",
  admin: { group: "Settings", description: "Company details and defaults used across the whole site." },
  fields: [
    { name: "siteName", type: "text", required: true, defaultValue: "Crackwits" },
    { name: "defaultTitle", type: "text", required: true, label: "Default page title" },
    { name: "defaultDescription", type: "textarea", required: true, label: "Default meta description" },
    mediaField("defaultOgImage", "Default social share image", { description: "1200×630 recommended." }),
    {
      name: "contactEmail",
      type: "email",
      required: true,
      admin: { description: "Shown in the menu and footer; receives brief form submissions." },
    },
    { name: "locations", type: "text", required: true, admin: { description: 'e.g. "Kuwait City - Dubai - Beirut".' } },
    {
      name: "socialLinks",
      type: "array",
      labels: { singular: "Social link", plural: "Social links" },
      admin: { description: 'Shown in the menu and footer. Placeholder "#" links render but go nowhere.' },
      fields: [
        { name: "label", type: "text", required: true, admin: { description: "e.g. Instagram" } },
        { name: "url", type: "text", required: true },
        mediaField("icon", "Icon", { required: true }),
      ],
    },
    {
      type: "row",
      fields: [
        {
          name: "foundedYear",
          type: "number",
          required: true,
          defaultValue: 2020,
          admin: { description: "Start of the copyright range." },
        },
        { name: "legalName", type: "text", required: true, defaultValue: "CRACKWITS™" },
      ],
    },
    {
      name: "notFound",
      type: "group",
      label: "404 page",
      fields: [
        textList("headingLines", "Heading lines", { minRows: 1 }),
        textList("links", "Link labels (Home / Work / Contact)", { itemLabel: "Label" }),
      ],
    },
  ],
});

const Header = make({
  slug: "header",
  label: "Header & menu",
  admin: { group: "Settings", description: "Logo, call-to-action button and the main navigation." },
  fields: [
    mediaField("logo", "Logo", { required: true }),
    mediaField("emblem", "Emblem (mobile / menu)", { required: true }),
    { name: "ctaLabel", type: "text", required: true, defaultValue: "Work with us" },
    { name: "ctaHref", type: "text", required: true, defaultValue: "/briefus" },
    {
      name: "navItems",
      type: "array",
      labels: { singular: "Link", plural: "Navigation links" },
      minRows: 1,
      fields: linkFields(),
    },
  ],
});

const Footer = make({
  slug: "footer",
  label: "Footer",
  admin: { group: "Settings", description: "Footer call-to-action, wordmark and legal links." },
  fields: [
    { name: "ctaLine1", type: "text", required: true },
    { name: "ctaLine2", type: "text", required: true, admin: { description: "Linked to the contact email." } },
    mediaField("wordmark", "Large footer wordmark", { required: true }),
    { name: "tagline", type: "text", required: true },
    { name: "legalLinks", type: "array", labels: { singular: "Link", plural: "Legal links" }, fields: linkFields() },
    {
      name: "menuLegalLinks",
      type: "array",
      labels: { singular: "Link", plural: "Menu legal links" },
      admin: { description: "Short links at the bottom of the full-screen menu." },
      fields: linkFields(),
    },
  ],
});

const Home = make({
  slug: "home",
  label: "Home page",
  admin: { group: "Content", description: "Copy and featured items on the home page." },
  fields: [
    textList("loaderGreetings", "Loader greetings", {
      itemLabel: "Greeting",
      description: 'Cycled by the "hello" loader. The 2nd greeting is set right-to-left (Arabic).',
    }),
    textList("heroLinesDesktop", "Hero headline (desktop lines)", { itemLabel: "Line" }),
    textList("heroLinesMobile", "Hero headline (mobile lines)", { itemLabel: "Line" }),
    mediaField("showreel", "Showreel video", { required: true }),
    {
      name: "since",
      type: "group",
      label: '"Since" intro',
      fields: [
        { name: "eyebrow", type: "text", required: true },
        { name: "title", type: "textarea", required: true },
        { name: "copy", type: "textarea", required: true },
      ],
    },
    {
      name: "selectedWork",
      type: "group",
      label: "Selected work",
      fields: [
        { name: "eyebrow", type: "text", required: true },
        textList("titleLines", "Heading lines"),
        {
          name: "items",
          type: "array",
          labels: { singular: "Card", plural: "Cards" },
          maxRows: 4,
          fields: [
            { name: "caseStudy", type: "relationship", relationTo: "case-studies", required: true },
            {
              name: "label",
              type: "text",
              admin: { description: "Overrides the case study name on the card (optional)." },
            },
            mediaField("image", "Card image", { required: true }),
            mediaField("hoverImage", "Hover image"),
            { name: "defaultImageClass", type: "checkbox", label: 'Use "default image" styling', defaultValue: false },
          ],
        },
      ],
    },
    {
      name: "services",
      type: "group",
      label: "Services section",
      fields: [{ name: "eyebrow", type: "text", required: true }, textList("headingLines", "Heading lines")],
    },
    {
      name: "partners",
      type: "group",
      label: "Partners section",
      fields: [
        { name: "eyebrow", type: "text", required: true },
        { name: "heading", type: "text", required: true },
      ],
    },
    {
      name: "testimonials",
      type: "group",
      label: "Testimonials section",
      fields: [{ name: "eyebrow", type: "text", required: true }, textList("headingLines", "Heading lines")],
    },
  ],
});

const About = make({
  slug: "about",
  label: "About page",
  admin: {
    group: "Content",
    description: "Copy, statistics and images on the About page. Team members are managed separately.",
  },
  fields: [
    textList("titleLines", "Hero headline lines"),
    mediaField("teamImageDesktop", "Team photo (desktop)", { required: true }),
    mediaField("teamImageMobile", "Team photo (mobile)", { required: true }),
    { name: "teamImageAlt", type: "text", required: true },
    { name: "storyEyebrow", type: "text", required: true },
    textList("storyLines", "Story statement lines", { description: "Desktop line breaks follow these lines." }),
    textList("storySupportLines", "Supporting copy lines"),
    {
      name: "carousel",
      type: "array",
      labels: { singular: "Photo", plural: "Carousel photos" },
      fields: [mediaField("image", "Photo", { required: true })],
    },
    { name: "statsHeading", type: "text", required: true },
    {
      name: "stats",
      type: "array",
      labels: { singular: "Statistic", plural: "Statistics" },
      fields: [
        { name: "value", type: "number", required: true },
        { name: "suffix", type: "text" },
        { name: "label", type: "text", required: true },
      ],
    },
    {
      name: "approach",
      type: "group",
      label: "Approach",
      fields: [
        { name: "eyebrow", type: "text", required: true },
        textList("headingLines", "Heading lines"),
        {
          name: "cards",
          type: "array",
          labels: { singular: "Card", plural: "Cards" },
          maxRows: 3,
          fields: [textList("titleLines", "Title lines"), { name: "description", type: "textarea", required: true }],
        },
      ],
    },
    {
      name: "leadTeam",
      type: "group",
      label: "Lead team",
      fields: [
        { name: "eyebrow", type: "text", required: true },
        textList("headingLines", "Heading lines"),
        textList("tableColumns", "Table column headings", { itemLabel: "Column" }),
      ],
    },
    {
      name: "commitment",
      type: "group",
      label: "Commitment",
      fields: [
        { name: "eyebrow", type: "text", required: true },
        { name: "text", type: "textarea", required: true, label: "Statement (screen-reader text)" },
        textList("desktopLines", "Desktop line breaks"),
        textList("mobileLines", "Mobile line breaks"),
        { name: "support", type: "textarea", required: true },
        { name: "ctaLabel", type: "text", required: true },
        { name: "ctaHref", type: "text", required: true },
        mediaField("image", "Image", { required: true }),
      ],
    },
  ],
});

const WorkPageSettings = make({
  slug: "work-page",
  label: "Work page",
  admin: { group: "Content", description: "Heading and filter buttons on /work. Cards come from Case studies." },
  fields: [
    textList("titleLines", "Heading lines"),
    textList("filters", "Filter buttons", {
      itemLabel: "Filter",
      description: 'First one should be "All". Others must match a case study category.',
    }),
  ],
});

const ServicesPageSettings = make({
  slug: "services-page",
  label: "Services page",
  admin: {
    group: "Content",
    description: "Headings on /services. Services and industries are managed as collections.",
  },
  fields: [textList("titleLines", "Hero lines"), { name: "industriesHeading", type: "text", required: true }],
});

const InsightsPageSettings = make({
  slug: "insights-page",
  label: "Insights page",
  admin: { group: "Content", description: "Heading and filter buttons on /insights." },
  fields: [
    textList("titleLines", "Heading lines"),
    textList("filters", "Filter buttons", { itemLabel: "Filter" }),
    { name: "cursorLabel", type: "text", required: true, defaultValue: "View" },
  ],
});

const BriefForm = make({
  slug: "brief-form",
  label: "Contact (brief) form",
  admin: { group: "Content", description: "Copy and options on /briefus." },
  fields: [
    { name: "title", type: "text", required: true },
    { name: "servicesHeading", type: "text", required: true },
    textList("serviceOptions", "Service options", { itemLabel: "Service" }),
    { name: "contactHeading", type: "text", required: true },
    textList("countryCodes", "Country codes", { itemLabel: "Code" }),
    { name: "defaultCountryCode", type: "text", required: true, defaultValue: "+961" },
    {
      type: "row",
      fields: [
        { name: "submitLabel", type: "text", required: true, defaultValue: "Submit" },
        { name: "sentLabel", type: "text", required: true, defaultValue: "Sent" },
      ],
    },
    { name: "successMessage", type: "text", required: true },
    // Form states. Optional in the database so existing content keeps working; the site falls back to the defaults.
    {
      type: "row",
      fields: [
        { name: "sendingMessage", type: "text", label: "While sending", defaultValue: "Sending your brief…" },
        { name: "thankYouTitle", type: "text", label: "Thank-you headline", defaultValue: "Thank you." },
      ],
    },
    {
      type: "row",
      fields: [
        { name: "errorTitle", type: "text", label: "Error headline", defaultValue: "Something went wrong." },
        { name: "sendAnotherLabel", type: "text", label: '"Send another" button', defaultValue: "Send another brief" },
      ],
    },
  ],
});

export const allGlobals: GlobalConfig[] = [
  SiteSettings,
  Header,
  Footer,
  Home,
  About,
  WorkPageSettings,
  ServicesPageSettings,
  InsightsPageSettings,
  BriefForm,
];
