import type { Metadata } from "next";
import { InsightsPage } from "@/components/pages/InsightsPage";
import { getInsightsPage, getSiteDefaults } from "@/lib/cms";
import { buildMetadata } from "@/utilities/seo";

export async function generateMetadata(): Promise<Metadata> {
  const [data, defaults] = await Promise.all([getInsightsPage(), getSiteDefaults()]);
  return buildMetadata({
    meta: data.meta,
    label: "Insights",
    siteName: defaults.siteName,
    defaultTitle: defaults.title,
    defaultDescription: defaults.description,
    defaultImage: defaults.image,
    path: "/insights",
  });
}

export default async function Page() {
  const data = await getInsightsPage();
  return <InsightsPage data={data} />;
}
