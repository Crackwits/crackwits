import { siteUrl } from "@/utilities/siteUrl";

/** Header action: opens the public site in a new tab. */
export default function ViewSite() {
  return (
    <a className="cw-view-site" href={siteUrl()} target="_blank" rel="noopener noreferrer">
      View site
      <span aria-hidden="true"> ↗</span>
    </a>
  );
}
