import type { CollectionBeforeChangeHook } from "payload";
import sharp from "sharp";

const SKIP = new Set(["image/svg+xml"]);

/** Builds a tiny base64 preview used as the `next/image` blur placeholder. */
export const generateBlurDataURL: CollectionBeforeChangeHook = async ({ data, req }) => {
  const file = req.file;
  if (!file?.data || !file.mimetype?.startsWith("image/") || SKIP.has(file.mimetype)) return data;
  try {
    const preview = await sharp(file.data).rotate().resize(24, 24, { fit: "inside" }).webp({ quality: 40 }).toBuffer();
    return { ...data, blurDataURL: `data:image/webp;base64,${preview.toString("base64")}` };
  } catch (error) {
    req.payload.logger.warn(
      `Could not build blur placeholder: ${error instanceof Error ? error.message : String(error)}`,
    );
    return data;
  }
};
