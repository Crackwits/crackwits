import type { Metadata } from "next";
import { NotFoundPage } from "@/components/pages/NotFoundPage";
import { getSiteDefaults } from "@/lib/cms";

export async function generateMetadata(): Promise<Metadata> {
  const { siteName } = await getSiteDefaults();
  return { title: `${siteName} — Page Not Found` };
}

export default function NotFound() {
  return <NotFoundPage />;
}
