/** Neutral placeholder while a page's data loads; the page-transition curtain already covers navigation. */
export default function Loading() {
  return <main className="site is-loaded" aria-busy="true" aria-live="polite" />;
}
