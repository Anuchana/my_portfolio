"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Reveals every `[data-reveal]` section with a subtle fade-up the first time
 * it scrolls into view. Used once per page so sections stay server components.
 */
export default function SectionReveal() {
  const pathname = usePathname();

  useEffect(() => {
    const sections = Array.from(
      document.querySelectorAll<HTMLElement>("[data-reveal]"),
    );
    if (sections.length === 0) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (reduceMotion || typeof IntersectionObserver === "undefined") {
      for (const section of sections) {
        section.dataset.revealed = "true";
      }
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const section = entry.target as HTMLElement;
          section.dataset.revealed = "true";
          observer.unobserve(section);
        }
      },
      { threshold: 0.05, rootMargin: "0px 0px -8% 0px" },
    );

    for (const section of sections) {
      if (section.dataset.revealed === "true") continue;
      observer.observe(section);
    }

    return () => observer.disconnect();
  }, [pathname]);

  return null;
}
