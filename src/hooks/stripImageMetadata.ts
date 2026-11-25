import type { CollectionBeforeOperationHook } from "payload";
import sharp from "sharp";

const STRIPPABLE = new Set(["image/jpeg", "image/png", "image/webp", "image/avif"]);

/**
 * Removes EXIF/GPS/camera metadata from uploaded images before they are stored
 * (the ICC colour profile is kept so colours don't shift). Orientation is applied
 * to the pixels first so photos don't end up rotated. GIF/SVG/video are left as-is.
 */
export const stripImageMetadata: CollectionBeforeOperationHook = async ({ args, operation, req }) => {
  const file = req.file;
  if ((operation !== "create" && operation !== "update") || !file?.data || !STRIPPABLE.has(file.mimetype)) return args;
  try {
    const cleaned = await sharp(file.data).rotate().keepIccProfile().toBuffer();
    file.data = cleaned;
    file.size = cleaned.length;
  } catch (error) {
    // A file sharp cannot decode is not a valid image: refuse it rather than store it unchecked.
    req.payload.logger.warn(
      `Rejected unreadable image upload: ${error instanceof Error ? error.message : String(error)}`,
    );
    throw new Error("That file could not be read as an image.");
  }
  return args;
};
