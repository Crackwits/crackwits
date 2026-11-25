import { siteUrl } from "@/utilities/siteUrl";

export default function AfterLogin() {
  return (
    <div className="cw-login-help">
      <p>Locked out or need an account? Ask a Crackwits admin to reset your access.</p>
      <a href={siteUrl()} target="_blank" rel="noopener noreferrer">
        View the live site
      </a>
    </div>
  );
}
