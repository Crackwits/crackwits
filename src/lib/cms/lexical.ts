import type { Media } from "@/payload-types";

import { toImg } from "./media";
import type { ArticleNode, TextRun } from "./types";

/**
 * Lexical (the admin's rich-text editor) stores content as a JSON tree. Pages never see that tree:
 * this flattens it into the small `ArticleNode` list the article template renders. Anything the
 * template has no markup for (e.g. embedded blocks) is skipped rather than rendered half-way.
 */

type LexicalNode = {
  type: string;
  children?: LexicalNode[];
  text?: string;
  format?: number | string;
  tag?: string;
  listType?: string;
  value?: unknown;
  fields?: Record<string, unknown> | null;
};

const BOLD = 1;
const ITALIC = 2;
const CODE = 16;

function inlineRuns(nodes: LexicalNode[] = [], href?: string): TextRun[] {
  const runs: TextRun[] = [];
  for (const node of nodes) {
    if (node.type === "text" && node.text) {
      const format = typeof node.format === "number" ? node.format : 0;
      const run: TextRun = { text: node.text };
      if (format & BOLD) run.bold = true;
      if (format & ITALIC) run.italic = true;
      if (format & CODE) run.code = true;
      if (href) run.href = href;
      runs.push(run);
    } else if (node.type === "linebreak") {
      runs.push({ text: "\n" });
    } else if (node.type === "link" || node.type === "autolink") {
      const url = typeof node.fields?.url === "string" ? node.fields.url : undefined;
      runs.push(...inlineRuns(node.children, url ?? href));
    } else if (node.children) {
      runs.push(...inlineRuns(node.children, href));
    }
  }
  return runs;
}

const hasText = (runs: TextRun[]) => runs.some((run) => run.text.trim() !== "");

/** Converts a Lexical editor state (as saved by Payload, uploads populated) into article nodes. */
export function lexicalToNodes(state: unknown): ArticleNode[] {
  const root = (state as { root?: LexicalNode } | null | undefined)?.root;
  if (!root?.children) return [];

  const nodes: ArticleNode[] = [];
  for (const node of root.children) {
    switch (node.type) {
      case "paragraph": {
        const runs = inlineRuns(node.children);
        if (hasText(runs)) nodes.push({ type: "paragraph", runs });
        break;
      }
      case "heading": {
        const level = Number(node.tag?.replace("h", "")) || 3;
        nodes.push({
          type: "heading",
          level: Math.min(Math.max(level, 2), 4) as 2 | 3 | 4,
          runs: inlineRuns(node.children),
        });
        break;
      }
      case "quote":
        nodes.push({ type: "quote", runs: inlineRuns(node.children) });
        break;
      case "list":
        nodes.push({
          type: "list",
          ordered: node.listType === "number",
          items: (node.children ?? []).map((item) => inlineRuns(item.children)).filter(hasText),
        });
        break;
      case "upload": {
        const image = typeof node.value === "object" && node.value ? toImg(node.value as Media) : null;
        if (image) {
          const caption = typeof node.fields?.caption === "string" ? node.fields.caption : "";
          nodes.push({ type: "image", image, caption });
        }
        break;
      }
      case "horizontalrule":
        nodes.push({ type: "divider" });
        break;
      default:
        break;
    }
  }
  return nodes;
}

const wordsIn = (text: string) => text.split(/\s+/).filter(Boolean).length;

export function countWords(nodes: ArticleNode[]): number {
  return nodes.reduce((total, node) => {
    if ("runs" in node) return total + wordsIn(node.runs.map((run) => run.text).join(""));
    if (node.type === "list")
      return total + node.items.reduce((sum, item) => sum + wordsIn(item.map((run) => run.text).join("")), 0);
    return total;
  }, 0);
}

/** Roughly 200 words a minute, never less than a minute. */
export const readingMinutes = (words: number): number => Math.max(1, Math.ceil(words / 200));
