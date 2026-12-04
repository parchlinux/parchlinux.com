"use client";

import { usePathname, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useRef } from "react";

declare global {
  interface Window {
    _mtm?: Array<Record<string, unknown>>;
  }
}

function MatomoRouteTracker() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const isInitialMount = useRef(true);
  const search = searchParams.toString();

  useEffect(() => {
    // Initial pageview is fired by MTM's PageView trigger on container load.
    if (isInitialMount.current) {
      isInitialMount.current = false;
      return;
    }

    // Defer by a frame so Next.js finishes updating document.title for the new route.
    const frameId = window.requestAnimationFrame(() => {
      window._mtm = window._mtm || [];
      window._mtm.push({ event: "spa.pageview" });
    });

    return () => window.cancelAnimationFrame(frameId);
  }, [pathname, search]);

  return null;
}

/** Tracks client-side Next.js App Router navigations in Matomo Tag Manager. */
export function MatomoTagManager() {
  return (
    <Suspense fallback={null}>
      <MatomoRouteTracker />
    </Suspense>
  );
}
