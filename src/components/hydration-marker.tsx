"use client";

import { useEffect } from "react";

/**
 * Marks the document as hydrated once React has taken over the page.
 * Playwright uses this flag to avoid interacting with server-rendered
 * markup before the client components are ready.
 */
export function HydrationMarker() {
  useEffect(() => {
    document.documentElement.dataset.hydrated = "true";
  }, []);

  return null;
}
