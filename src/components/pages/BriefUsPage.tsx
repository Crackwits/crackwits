"use client";

import Script from "next/script";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import type { BriefFormData } from "@/lib/cms/types";

/** Public by design (Cloudflare Turnstile site key). Empty means the widget is not rendered. */
const TURNSTILE_SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

type Status = "idle" | "sending" | "sent" | "error";

/** Visually hidden but still part of the form: real visitors never fill it, bots usually do. */
const HONEYPOT_STYLE = { position: "absolute", left: "-9999px", width: 1, height: 1, opacity: 0 } as const;

export function BriefUsPage({ data }: { data: BriefFormData }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [heroVisible, setHeroVisible] = useState(false);
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const footerRef = useRef<HTMLElement | null>(null);
  const [footerVisible, setFooterVisible] = useState(false);

  useEffect(() => {
    setHeroVisible(true);
  }, []);

  useEffect(() => {
    const footer = footerRef.current;
    if (!footer) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setFooterVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.16 },
    );
    observer.observe(footer);
    return () => observer.disconnect();
  }, []);

  const toggleService = (service: string) =>
    setSelectedServices((current) =>
      current.includes(service) ? current.filter((item) => item !== service) : [...current, service],
    );

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === "sending") return;
    const form = event.currentTarget;
    const values = new FormData(form);
    const text = (key: string) => String(values.get(key) ?? "");

    setStatus("sending");
    setErrorMessage("");
    try {
      const response = await fetch("/api/brief", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: text("fullName"),
          email: text("email"),
          countryCode: text("countryCode"),
          phone: text("phone"),
          services: selectedServices,
          website: text("website"),
          turnstileToken: text("cf-turnstile-response"),
        }),
      });
      if (!response.ok) {
        const body = (await response.json().catch(() => null)) as { error?: string } | null;
        throw new Error(body?.error ?? "Something went wrong. Please try again.");
      }
      form.reset();
      setSelectedServices([]);
      setStatus("sent");
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : "Something went wrong. Please try again.");
      setStatus("error");
      (window as Window & { turnstile?: { reset: () => void } }).turnstile?.reset();
    }
  };

  return (
    <main className="site is-loaded briefus-page">
      <SiteHeader variant="header--light" ctaHref="/briefus" menuOpen={menuOpen} setMenuOpen={setMenuOpen} />

      <section className={`briefus-hero${heroVisible ? " is-visible" : ""}`} aria-labelledby="briefus-title">
        <div className="briefus-inner">
          <h1 id="briefus-title">
            <span>{data.title}</span>
          </h1>
          <div className="briefus-services">
            <h2>{data.servicesHeading}</h2>
            <div className="briefus-service-options">
              {data.serviceOptions.map((service) => (
                <button
                  key={service}
                  type="button"
                  className={selectedServices.includes(service) ? "is-selected" : ""}
                  onClick={() => toggleService(service)}
                >
                  {service}
                </button>
              ))}
            </div>
          </div>
          <form className="briefus-form" onSubmit={handleSubmit}>
            <h2>{data.contactHeading}</h2>
            <div className="briefus-fields">
              <input required name="fullName" placeholder="Full Name" aria-label="Full Name" />
              <input required type="email" name="email" placeholder="Email" aria-label="Email" />
              <div className="briefus-phone">
                <select name="countryCode" defaultValue={data.defaultCountryCode} aria-label="Country code">
                  {data.countryCodes.map((code) => (
                    <option key={code}>{code}</option>
                  ))}
                </select>
                <input required name="phone" type="tel" placeholder="Phone" aria-label="Phone" />
              </div>
            </div>
            <input
              name="website"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              style={HONEYPOT_STYLE}
              defaultValue=""
            />
            {TURNSTILE_SITE_KEY && (
              <>
                <Script src="https://challenges.cloudflare.com/turnstile/v0/api.js" strategy="lazyOnload" />
                <div className="cf-turnstile" data-sitekey={TURNSTILE_SITE_KEY} data-theme="light" />
              </>
            )}
            <button className="briefus-submit" type="submit" disabled={status === "sending"}>
              {status === "sent" ? data.sentLabel : data.submitLabel}
            </button>
            {status === "sent" && (
              <p className="briefus-success" role="status">
                {data.successMessage}
              </p>
            )}
            {status === "error" && (
              <p className="briefus-success" role="alert">
                {errorMessage}
              </p>
            )}
          </form>
        </div>
      </section>

      <SiteFooter footerRef={footerRef} visible={footerVisible} />
    </main>
  );
}
