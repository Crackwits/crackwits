import type { Metadata } from "next";
import { AboutPage } from "@/components/pages/AboutPage";
import { getAbout, getSiteDefaults } from "@/lib/cms";
import { buildMetadata } from "@/utilities/seo";

export async function generateMetadata(): Promise<Metadata> {
  const [data, defaults] = await Promise.all([getAbout(), getSiteDefaults()]);
  return buildMetadata({
    meta: data.meta,
    label: "About",
    siteName: defaults.siteName,
    defaultTitle: defaults.title,
    defaultDescription: defaults.description,
    defaultImage: defaults.image,
    path: "/about",
  });
}

export default async function Page() {
  const data = await getAbout();
  return <AboutPage data={data} />;
}
