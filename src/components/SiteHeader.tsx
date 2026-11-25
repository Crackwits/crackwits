"use client";

import { HeaderBrand } from "@/components/HeaderBrand";
import Link from "next/link";
import { useSiteChrome } from "@/components/SiteChrome";
import { useMenuBodyClass } from "@/lib/useInView";

type Props = {
  /** Extra header classes, e.g. "header--light" or "cs-header". */
  variant?: string;
  /** Overrides the CTA link from the CMS header settings. */
  ctaHref?: string;
  menuOpen: boolean;
  setMenuOpen: (open: boolean | ((open: boolean) => boolean)) => void;
};

export function SiteHeader({ variant = "header--light", ctaHref, menuOpen, setMenuOpen }: Props) {
  const { header } = useSiteChrome();
  useMenuBodyClass(menuOpen);

  return (
    <>
      <header className={`header work-header ${variant}${menuOpen ? " header--menu-open" : ""}`}>
        <HeaderBrand />
        <div className="header-actions">
          <Link className="header-cta" href={ctaHref ?? header.ctaHref}>
            {header.ctaLabel}
          </Link>
          <button
            className="menu-toggle"
            type="button"
            aria-expanded={menuOpen}
            aria-controls="site-menu"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span />
            <span />
          </button>
        </div>
      </header>
      <MenuOverlay open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}

export function MenuOverlay({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { header, settings, footer } = useSiteChrome();

  return (
    <div id="site-menu" className={`menu-overlay${open ? " is-open" : ""}`} aria-hidden={!open}>
      <div className="menu-overlay-inner">
        <button className="menu-overlay-close" type="button" aria-label="Close menu" onClick={onClose}>
          <span />
          <span />
        </button>
        <div className="menu-left">
          <div className="menu-emblem" aria-hidden="true">
            {header.emblem && (
              <img
                src={header.emblem.src}
                alt=""
                width={header.emblem.width ?? undefined}
                height={header.emblem.height ?? undefined}
              />
            )}
          </div>
          <div className="menu-socials" role="group" aria-label="Social links">
            {settings.socials.map(({ label, url, icon }) => (
              <a key={label} className="menu-social-link" href={url} aria-label={label}>
                <img src={icon.src} alt="" />
              </a>
            ))}
          </div>
        </div>
        <nav className="menu-nav" aria-label="Menu navigation">
          {header.nav.map(({ href, label }) => (
            <Link key={href} href={href} onClick={onClose}>
              <span>{label}</span>
            </Link>
          ))}
        </nav>
        <div className="menu-bottom">
          <a className="menu-bottom-left" href={`mailto:${settings.email}`}>
            {settings.email}
          </a>
          <div className="menu-bottom-right">
            {footer.menuLegalLinks.map(({ href, label }, index) => (
              <Link key={href} href={href} className={index === 1 ? "menu-bottom-cookies" : undefined}>
                {label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
