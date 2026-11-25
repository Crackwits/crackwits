import type { Metadata } from "next";
import { ServicesPage } from "@/components/pages/ServicesPage";
import { getServicesPage, getSiteDefaults } from "@/lib/cms";
import { buildMetadata } from "@/utilities/seo";

export async function generateMetadata(): Promise<Metadata> {
  const [data, defaults] = await Promise.all([getServicesPage(), getSiteDefaults()]);
  return buildMetadata({
    meta: data.meta,
    label: "Services",
    siteName: defaults.siteName,
    defaultTitle: defaults.title,
    defaultDescription: defaults.description,
    defaultImage: defaults.image,
    path: "/services",
  });
}

export default async function Page() {
  const data = await getServicesPage();
  return <ServicesPage data={data} />;
}
