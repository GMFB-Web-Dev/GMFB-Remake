"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export function PageTracking({ enabled }: { enabled: boolean }) {
  const pathname = usePathname();
  useEffect(() => {
    if (!enabled) return;
    window.dataLayer ??= [];
    window.dataLayer.push({ event: "gmfb_page_view", page_path: pathname, page_location: new URL(pathname, window.location.origin).href, page_title: document.title });
  }, [enabled, pathname]);
  return null;
}
