/**
 * Loading mark: the brand's "Mosaic" triangle (the exact scalene shape from the emblem, points
 * 0,0 · 75.6,37.2 · 46.3,101) turning around its centre inside a faint outline of itself.
 * Decorative: always pair it with visible text. Animation lives in brief-status.css and stops
 * for visitors who prefer reduced motion.
 */
export function BrandLoader() {
  return (
    <svg className="brand-loader" viewBox="-4 -4 84 109" aria-hidden="true" focusable="false">
      <polygon className="brand-loader__outline" points="0,0 75.6,37.2 46.3,101" />
      <polygon className="brand-loader__shape" points="0,0 75.6,37.2 46.3,101" />
    </svg>
  );
}
