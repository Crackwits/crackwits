import Image, { type ImageProps } from "next/image";

import type { Img } from "@/lib/cms/types";

type Props = Omit<ImageProps, "src" | "alt" | "width" | "height" | "placeholder" | "blurDataURL"> & {
  image: Img | null | undefined;
  /** Overrides the alt text stored on the media file (pass "" for decorative images). */
  alt?: string;
  /** Required: tells the browser how wide the image renders so it can pick the right file size. */
  sizes: string;
};

/**
 * `next/image` for CMS media: intrinsic size and blur placeholder come from the
 * media document. Renders nothing when the image is missing. Pass the same
 * `className` the plain `<img>` used so the existing CSS keeps applying.
 */
export function CmsImage({ image, alt, ...rest }: Props) {
  if (!image?.src) return null;
  // SVG and GIF are served as-is; the optimiser would only rasterise or flatten them.
  const passthrough = image.mimeType === "image/svg+xml" || image.mimeType === "image/gif";
  return (
    <Image
      src={image.src}
      alt={alt ?? image.alt}
      width={image.width ?? 1600}
      height={image.height ?? 1000}
      placeholder={image.blur ? "blur" : "empty"}
      blurDataURL={image.blur ?? undefined}
      unoptimized={passthrough}
      {...rest}
    />
  );
}
