// Turns the raw extracts in src/seed/articles/raw/*.json (copied from the published Medium
// articles) into clean article data plus local images:
//
//   src/seed/articles/<slug>.json      cleaned blocks, run-level formatting, local image paths
//   public/insights/<slug>/NN.webp     every image of the article, converted to WebP
//
// Medium's own "get stories in your inbox" widget (injected mid-article) is dropped; everything else
// stays in its original order and wording. Run: node scripts/import-medium-articles.mjs
import { mkdir, readdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import sharp from "sharp";

const root = join(import.meta.dirname, "..");
const rawDir = join(root, "src/seed/articles/raw");
const outDir = join(root, "src/seed/articles");

const UA =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36";

const sameMarks = (a, b) => a.bold === b.bold && a.italic === b.italic && a.code === b.code && a.href === b.href;

/** Medium splits runs oddly (bold spaces, one word per run). Normalise and merge. */
function cleanRuns(runs) {
  const out = [];
  for (const r of runs) {
    const run = { text: r.t };
    if (r.b) run.bold = true;
    if (r.i) run.italic = true;
    if (r.c) run.code = true;
    if (r.a) run.href = r.a;
    // Whitespace-only runs carry no visible formatting.
    if (run.text.trim() === "" && run.text !== "\n") {
      delete run.bold;
      delete run.italic;
    }
    const last = out[out.length - 1];
    if (last && last.text !== "\n" && run.text !== "\n" && sameMarks(last, run)) last.text += run.text;
    else out.push(run);
  }
  // Trim the block's outer whitespace.
  if (out.length) {
    out[0].text = out[0].text.replace(/^\s+/, "");
    out[out.length - 1].text = out[out.length - 1].text.replace(/\s+$/, "");
  }
  return out.filter((r) => r.text !== "");
}

const plain = (runs) => runs.map((r) => r.text).join("");

async function download(url) {
  const res = await fetch(url, { headers: { "User-Agent": UA } });
  if (!res.ok) throw new Error(`Image ${url} -> ${res.status}`);
  return Buffer.from(await res.arrayBuffer());
}

async function saveImage(slug, name, url) {
  const dir = join(root, "public/insights", slug);
  await mkdir(dir, { recursive: true });
  const input = await download(url);
  const { data, info } = await sharp(input).rotate().webp({ quality: 82 }).toBuffer({ resolveWithObject: true });
  await writeFile(join(dir, `${name}.webp`), data);
  return { src: `insights/${slug}/${name}.webp`, width: info.width, height: info.height };
}

async function convert(file) {
  const slug = file.replace(/\.json$/, "");
  const raw = JSON.parse(await readFile(join(rawDir, file), "utf8"));
  const heroBase = raw.og.match(/\*([^/]+)\.[a-z]+$/)?.[1];

  const blocks = [];
  let hero = null;
  let imageIndex = 0;
  let sawTitle = false;

  for (const block of raw.blocks) {
    if (block.widget) continue;

    if (block.k === "img") {
      const isHero = !sawTitle && !hero && heroBase && block.src.includes(heroBase);
      const saved = await saveImage(slug, isHero ? "hero" : String(++imageIndex).padStart(2, "0"), block.src);
      const caption = block.cap || "";
      const image = { ...saved, caption, alt: caption };
      if (isHero) hero = image;
      else blocks.push({ type: "image", ...image });
      continue;
    }
    if (block.k === "h1") {
      sawTitle = true;
      continue;
    }
    if (/^h[2-4]$/.test(block.k)) {
      const runs = cleanRuns(block.r).map(({ bold: _bold, ...rest }) => rest); // headings are bold by style already
      blocks.push({ type: "heading", level: Number(block.k[1]), runs });
    } else if (block.k === "p") {
      const runs = cleanRuns(block.r);
      if (runs.length) blocks.push({ type: "paragraph", runs });
    } else if (block.k === "quote") {
      blocks.push({ type: "quote", runs: cleanRuns(block.r) });
    } else if (block.k === "ul" || block.k === "ol") {
      blocks.push({ type: "list", ordered: block.k === "ol", items: block.items.map(cleanRuns) });
    } else if (block.k === "code") {
      blocks.push({ type: "paragraph", runs: [{ text: block.t, code: true }] });
    } else if (block.k === "hr") {
      blocks.push({ type: "divider" });
    }
  }

  // The third article writes its lists as consecutive paragraphs starting with "- ". Same words, as a real list.
  const merged = [];
  for (const block of blocks) {
    const isDash = block.type === "paragraph" && plain(block.runs).startsWith("- ");
    if (isDash) {
      const runs = structuredClone(block.runs);
      runs[0].text = runs[0].text.replace(/^-\s+/, "");
      const prev = merged[merged.length - 1];
      if (prev && prev.type === "list" && prev.fromDashes) prev.items.push(runs);
      else merged.push({ type: "list", ordered: false, fromDashes: true, items: [runs] });
    } else {
      merged.push(block);
    }
  }
  for (const block of merged) delete block.fromDashes;

  const words = merged.reduce((n, b) => {
    if (b.runs) return n + plain(b.runs).split(/\s+/).filter(Boolean).length;
    if (b.items) return n + b.items.flat().reduce((m, r) => m + r.text.split(/\s+/).filter(Boolean).length, 0);
    return n;
  }, 0);

  const article = {
    slug,
    sourceUrl: raw.url,
    title: raw.title,
    published: raw.published,
    description: raw.desc,
    mediumReadingTime: raw.read,
    tags: raw.tags,
    words,
    hero,
    blocks: merged,
  };
  await writeFile(join(outDir, `${slug}.json`), `${JSON.stringify(article, null, 2)}\n`);
  console.log(`${slug}: ${merged.length} blocks, ${imageIndex + (hero ? 1 : 0)} images, ${words} words`);
}

for (const file of (await readdir(rawDir)).filter((f) => f.endsWith(".json"))) await convert(file);
