"use client";

import type { Ref } from "react";
import { useSiteChrome } from "@/components/SiteChrome";

export function SiteFooter({ footerRef, visible = false }: { footerRef?: Ref<HTMLElement>; visible?: boolean }) {
  const { settings, footer } = useSiteChrome();

  return (
    <footer ref={footerRef} className={`custom-footer${visible ? " is-visible" : ""}`} data-header-theme="dark">
      <div className="custom-footer-cta">
        <p className="custom-footer-cta-line">
          <span>{footer.ctaLine1}</span>
        </p>
        <a className="custom-footer-cta-line custom-footer-cta-link" href={`mailto:${settings.email}`}>
          <span>{footer.ctaLine2}</span>
        </a>
      </div>
      <div className="custom-footer-contact">
        <div className="custom-footer-contact-group">
          <a className="custom-footer-email" href={`mailto:${settings.email}`}>
            {settings.email}
          </a>
          <p className="custom-footer-location">{settings.locations}</p>
        </div>
        <div className="custom-footer-contact-group custom-footer-social">
          <div className="custom-footer-social-links">
            {settings.socials.map(({ label, url, icon }) => (
              <a key={label} href={url} aria-label={label}>
                <img src={icon.src} alt="" />
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="custom-footer-wordmark" aria-hidden="true">
        {footer.wordmark && (
          <img
            className="custom-footer-logo-base"
            src={footer.wordmark.src}
            alt=""
            width={footer.wordmark.width ?? undefined}
            height={footer.wordmark.height ?? undefined}
          />
        )}
      </div>
      <div className="custom-footer-legal">
        <div className="custom-footer-legal-left">
          {footer.legalLinks.map(({ href, label }) => (
            <a key={href} href={href}>
              {label}
            </a>
          ))}
        </div>
        <span className="custom-footer-copyright">
          {settings.legalName} {settings.foundedYear}–{new Date().getFullYear()}. All Rights Reserved.
        </span>
        <span className="custom-footer-tagline">{footer.tagline}</span>
      </div>
    </footer>
  );
}
