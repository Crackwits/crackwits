"use client";

import { RefreshRouteOnSave as PayloadRefreshRouteOnSave } from "@payloadcms/live-preview-react";
import { useRouter } from "next/navigation";

/** In Draft Mode, re-renders the server components whenever the editor saves or autosaves. */
export function RefreshRouteOnSave() {
  const router = useRouter();
  return (
    <PayloadRefreshRouteOnSave refresh={() => router.refresh()} serverURL={process.env.NEXT_PUBLIC_SITE_URL ?? ""} />
  );
}
