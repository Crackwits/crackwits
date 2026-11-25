import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LegalPage } from "@/components/LegalPage";
import { getLegalPage, getSiteDefaults } from "@/lib/cms";
import { buildMetadata } from "@/utilities/seo";

export async function generateMetadata(): Promise<Metadata> {
  const defaults = await getSiteDefaults();
  return buildMetadata({
    label: "Cookies",
    siteName: defaults.siteName,
    defaultTitle: defaults.title,
    defaultDescription: defaults.description,
    defaultImage: defaults.image,
    path: "/cookies",
  });
}

export default async function Page() {
  const doc = await getLegalPage("cookies");
  if (!doc) notFound();
  return <LegalPage {...doc} />;
}
