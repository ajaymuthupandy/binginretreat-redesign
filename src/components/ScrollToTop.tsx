"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

/*
  Next.js scrolls only to the top of the changed page segment, which sits below the
  header — so a new page opened from further down would start with the header and the
  top of the first section cut off. Always start a newly opened page at the very top,
  but leave browser back/forward alone so the previous scroll position is restored.
*/
export default function ScrollToTop() {
  const pathname = usePathname();
  const fromHistory = useRef(false);

  useEffect(() => {
    const onPop = () => (fromHistory.current = true);
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  useEffect(() => {
    if (fromHistory.current) {
      fromHistory.current = false;
      return;
    }
    if (!window.location.hash) window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname]);

  return null;
}
