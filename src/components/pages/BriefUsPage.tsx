"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import type { BriefFormData } from "@/lib/cms/types";

/** Static export: the brief is handed to the visitor's mail client instead of a backend. */
function buildMailto(form: HTMLFormElement, services: string[], recipient: string) {
  const data = new FormData(form);
  const value = (key: string) => String(data.get(key) ?? "").trim();
  const fullName = value("fullName");
  const body = [
    `Full Name: ${fullName}`,
    `Email: ${value("email")}`,
    `Phone: ${value("countryCode")} ${value("phone")}`,
    `Services: ${services.length ? services.join(", ") : "—"}`,
  ].join("\n");
  const subject = `New brief${fullName ? ` from ${fullName}` : ""}`;
  return `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function BriefUsPage({ data }: { data: BriefFormData }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [heroVisible, setHeroVisible] = useState(false);
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [submitted, setSubmitted] = useState(false);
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

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    window.location.href = buildMailto(event.currentTarget, selectedServices, data.recipientEmail);
    setSubmitted(true);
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
            <button className="briefus-submit" type="submit">
              {submitted ? data.sentLabel : data.submitLabel}
            </button>
            {submitted && (
              <p className="briefus-success" role="status">
                {data.successMessage}
              </p>
            )}
          </form>
        </div>
      </section>

      <SiteFooter footerRef={footerRef} visible={footerVisible} />
    </main>
  );
}
