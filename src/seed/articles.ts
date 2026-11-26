/**
 * Builds the CMS content for the Medium-sourced insight articles from the cleaned imports in
 * src/seed/articles/<slug>.json (see scripts/import-medium-articles.mjs): a Lexical rich-text body
 * with every heading, paragraph, list and image in its original order.
 */
import { randomUUID } from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";

type Run = { text: string; bold?: boolean; italic?: boolean; code?: boolean; href?: string };
type SavedImage = { src: string; width: number; height: number; caption: string; alt: string };
type Block =
  | { type: "heading"; level: number; runs: Run[] }
  | { type: "paragraph"; runs: Run[] }
  | { type: "quote"; runs: Run[] }
  | { type: "list"; ordered: boolean; items: Run[][] }
  | ({ type: "image" } & SavedImage)
  | { type: "divider" };

type ArticleFile = {
  slug: string;
  sourceUrl: string;
  title: string;
  published: string;
  hero: SavedImage | null;
  blocks: Block[];
};

type Upload = (publicPath: string, alt?: string) => Promise<number>;

const BOLD = 1;
const ITALIC = 2;
const CODE = 16;

const textNode = (run: Run) => ({
  type: "text",
  version: 1,
  text: run.text,
  format: (run.bold ? BOLD : 0) | (run.italic ? ITALIC : 0) | (run.code ? CODE : 0),
  mode: "normal",
  style: "",
  detail: 0,
});

const container = { direction: "ltr", format: "", indent: 0 } as const;

/** Inline nodes: text, line breaks, and links (adjacent runs with the same URL share one link node). */
function inlineNodes(runs: Run[]) {
  const nodes: Record<string, unknown>[] = [];
  let i = 0;
  while (i < runs.length) {
    const run = runs[i];
    if (run.text === "\n") {
      nodes.push({ type: "linebreak", version: 1 });
      i += 1;
    } else if (run.href) {
      const group: Run[] = [];
      while (i < runs.length && runs[i].href === run.href && runs[i].text !== "\n") group.push(runs[i++]);
      nodes.push({
        type: "link",
        version: 3,
        id: randomUUID().replace(/-/g, "").slice(0, 24),
        fields: { linkType: "custom", url: run.href, newTab: true },
        children: group.map((r) => textNode({ ...r, href: undefined })),
        ...container,
      });
    } else {
      nodes.push(textNode(run));
      i += 1;
    }
  }
  return nodes;
}

const plain = (runs: Run[]) => runs.map((run) => run.text).join("");

async function toLexical(article: ArticleFile, upload: Upload) {
  const children: Record<string, unknown>[] = [];
  let imageNumber = 0;
  for (const block of article.blocks) {
    switch (block.type) {
      case "paragraph":
        children.push({
          type: "paragraph",
          version: 1,
          textFormat: 0,
          textStyle: "",
          children: inlineNodes(block.runs),
          ...container,
        });
        break;
      case "heading":
        children.push({
          type: "heading",
          tag: `h${block.level}`,
          version: 1,
          children: inlineNodes(block.runs),
          ...container,
        });
        break;
      case "quote":
        children.push({ type: "quote", version: 1, children: inlineNodes(block.runs), ...container });
        break;
      case "list":
        children.push({
          type: "list",
          listType: block.ordered ? "number" : "bullet",
          start: 1,
          tag: block.ordered ? "ol" : "ul",
          version: 1,
          children: block.items.map((runs, index) => ({
            type: "listitem",
            value: index + 1,
            version: 1,
            children: inlineNodes(runs),
            ...container,
          })),
          ...container,
        });
        break;
      case "image": {
        imageNumber += 1;
        const alt = block.alt || `${article.title}: image ${imageNumber}`;
        children.push({
          type: "upload",
          version: 3,
          format: "",
          id: randomUUID().replace(/-/g, "").slice(0, 24),
          relationTo: "media",
          value: await upload(block.src, alt),
          fields: { caption: block.caption },
        });
        break;
      }
      case "divider":
        children.push({ type: "horizontalrule", version: 1 });
        break;
    }
  }
  return { root: { type: "root", version: 1, children, ...container } };
}

/** The article's own opening lines (verbatim), long enough to read as a teaser. */
function excerptOf(article: ArticleFile): string {
  let text = "";
  for (const block of article.blocks) {
    if (block.type !== "paragraph") continue;
    text = text ? `${text} ${plain(block.runs)}` : plain(block.runs);
    if (text.length >= 90) break;
  }
  return text.replace(/\s+/g, " ").trim().slice(0, 320);
}

export async function buildArticle(slug: string, upload: Upload) {
  const file = await fs.readFile(path.resolve(process.cwd(), "src/seed/articles", `${slug}.json`), "utf8");
  const article = JSON.parse(file) as ArticleFile;
  return {
    heroImage: article.hero ? await upload(article.hero.src, article.hero.alt || article.title) : undefined,
    heroCaption: article.hero?.caption ?? "",
    body: await toLexical(article, upload),
    excerpt: excerptOf(article),
    publishedDate: article.published,
    href: article.sourceUrl,
  };
}
