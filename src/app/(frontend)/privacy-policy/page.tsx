import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LegalPage } from "@/components/LegalPage";
import { getLegalPage, getSiteDefaults } from "@/lib/cms";
import { buildMetadata } from "@/utilities/seo";

export async function generateMetadata(): Promise<Metadata> {
  const defaults = await getSiteDefaults();
  return buildMetadata({
    label: "Privacy Policy",
    siteName: defaults.siteName,
    defaultTitle: defaults.title,
    defaultDescription: defaults.description,
    defaultImage: defaults.image,
    path: "/privacy-policy",
  });
}

export default async function Page() {
  const doc = await getLegalPage("privacy-policy");
  if (!doc) notFound();
  return <LegalPage {...doc} />;
}
