"use client";

import { useEffect } from "react";

/**
 * Fades in every element marked `data-reveal` as it scrolls into view.
 * Does nothing (content stays fully visible) if JavaScript is off or the
 * visitor prefers reduced motion.
 */
export default function RevealOnScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!("IntersectionObserver" in window)) return;

    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    // Anything already on screen stays visible: no flash on first paint.
    const vh = window.innerHeight;
    const below = els.filter((el) => el.getBoundingClientRect().top > vh * 0.92);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px" }
    );

    for (const el of below) {
      el.classList.add("reveal-pending");
      observer.observe(el);
    }
    return () => observer.disconnect();
  }, []);

  return null;
}
