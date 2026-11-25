import type { Metadata } from "next";
import { WorkPage } from "@/components/pages/WorkPage";
import { getWorkPage, getSiteDefaults } from "@/lib/cms";
import { buildMetadata } from "@/utilities/seo";

export async function generateMetadata(): Promise<Metadata> {
  const [data, defaults] = await Promise.all([getWorkPage(), getSiteDefaults()]);
  return buildMetadata({
    meta: data.meta,
    label: "Work",
    siteName: defaults.siteName,
    defaultTitle: defaults.title,
    defaultDescription: defaults.description,
    defaultImage: defaults.image,
    path: "/work",
  });
}

export default async function Page() {
  const data = await getWorkPage();
  return <WorkPage data={data} />;
}
