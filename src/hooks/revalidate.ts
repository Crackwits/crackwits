import { revalidatePath, revalidateTag } from "next/cache";
import type {
  CollectionAfterChangeHook,
  CollectionAfterDeleteHook,
  GlobalAfterChangeHook,
  PayloadRequest,
} from "payload";

/** Tag every cached CMS query carries. Revalidating it refreshes the whole site. */
export const CMS_TAG = "cms";

const refresh = (req: PayloadRequest, tags: string[], paths: string[] = []): void => {
  // The seed script runs outside Next.js, where cache revalidation is unavailable.
  if (req.context.disableRevalidate) return;
  try {
    for (const tag of tags) revalidateTag(tag);
    for (const path of paths) revalidatePath(path);
    req.payload.logger.info(`Revalidated ${tags.join(", ")}`);
  } catch (error) {
    req.payload.logger.warn(`Revalidation skipped: ${error instanceof Error ? error.message : String(error)}`);
  }
};

type WithSlug = { slug?: string | null; _status?: string | null };

/**
 * Revalidate a collection's cache tag after a publish, an unpublish or an edit.
 * Autosaved drafts are ignored so editors don't thrash the cache while typing.
 */
export const revalidateCollection =
  (tag: string, pathFor?: (slug: string) => string[]): CollectionAfterChangeHook =>
  ({ doc, previousDoc, req }) => {
    const current = doc as WithSlug;
    const previous = previousDoc as WithSlug | undefined;
    const versioned = "_status" in current;
    const wasLive = previous?._status === "published";
    const isLive = current._status === "published";
    if (versioned && !isLive && !wasLive) return doc;

    const paths = new Set<string>();
    for (const entry of [current, wasLive ? previous : undefined]) {
      if (entry?.slug && pathFor) pathFor(entry.slug).forEach((path) => paths.add(path));
    }
    refresh(req, [tag, CMS_TAG], [...paths]);
    return doc;
  };

export const revalidateCollectionDelete =
  (tag: string, pathFor?: (slug: string) => string[]): CollectionAfterDeleteHook =>
  ({ doc, req }) => {
    const slug = (doc as WithSlug).slug;
    refresh(req, [tag, CMS_TAG], slug && pathFor ? pathFor(slug) : []);
    return doc;
  };

export const revalidateGlobal =
  (tag: string): GlobalAfterChangeHook =>
  ({ doc, req }) => {
    refresh(req, [tag, CMS_TAG]);
    return doc;
  };
