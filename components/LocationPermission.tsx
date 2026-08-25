"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

// This project's own "/" is the Mumbai city landing page (it's proxied in
// under sunkool.in/mumbai) — /journal and /window-film/mumbai are unrelated
// content pages and must not trigger the native browser location prompt.
const CITY_PAGE_PATHNAME = "/";

export default function LocationPermission() {
  const pathname = usePathname();
  const requested = useRef(false);

  useEffect(() => {
    if (pathname !== CITY_PAGE_PATHNAME) return;
    if (requested.current) return;
    if (typeof window === "undefined" || !("geolocation" in navigator)) return;

    requested.current = true;
    navigator.geolocation.getCurrentPosition(
      () => {},
      () => {}
    );
  }, [pathname]);

  return null;
}
