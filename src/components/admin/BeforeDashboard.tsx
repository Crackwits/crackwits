import { siteUrl } from "@/utilities/siteUrl";

/** Short orientation panel above the dashboard cards. */
export default function BeforeDashboard() {
  return (
    <section className="cw-dashboard-intro">
      <h2>Welcome to the Crackwits CMS</h2>
      <ul>
        <li>
          <strong>Content</strong> holds the pages, case studies, team and everything shown on the site.
        </li>
        <li>
          <strong>Save as draft</strong> keeps changes private; <strong>Publish</strong> puts them live within moments.
        </li>
        <li>
          Use <strong>Preview</strong> on a case study or page to see it exactly as visitors will.
        </li>
        <li>
          <strong>Settings</strong> controls the menu, footer, contact email and social links.
        </li>
      </ul>
      <a href={siteUrl()} target="_blank" rel="noopener noreferrer">
        Open the live site ↗
      </a>
    </section>
  );
}
