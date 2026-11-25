"use client";

import { createContext, useContext, type ReactNode } from "react";

import type { SiteChrome } from "@/lib/cms/types";

const SiteChromeContext = createContext<SiteChrome | null>(null);

/** Makes the CMS-managed header, menu and footer data available to every client component. */
export function SiteChromeProvider({ value, children }: { value: SiteChrome; children: ReactNode }) {
  return <SiteChromeContext.Provider value={value}>{children}</SiteChromeContext.Provider>;
}

export function useSiteChrome(): SiteChrome {
  const value = useContext(SiteChromeContext);
  if (!value) throw new Error("useSiteChrome must be used inside <SiteChromeProvider>");
  return value;
}
