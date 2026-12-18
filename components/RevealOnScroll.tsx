"use client";

import { useEffect } from "react";

// Gap between siblings inside a `data-reveal-children` group, and the most any one waits.
const STAGGER = 90;
const MAX_DELAY = 450;

/**
 * Fades in content as it scrolls into view:
 * - `data-reveal` fades that element in (its own `--reveal-delay` style is kept);
 * - `data-reveal-children` fades each direct child in turn, one after the other.
 * Does nothing (content stays fully visible) if JavaScript is off or the
 * visitor prefers reduced motion.
 */
export default function RevealOnScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!("IntersectionObserver" in window)) return;

    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    for (const group of document.querySelectorAll<HTMLElement>("[data-reveal-children]")) {
      Array.from(group.children).forEach((child, i) => {
        const el = child as HTMLElement;
        el.style.setProperty("--reveal-delay", `${Math.min(i * STAGGER, MAX_DELAY)}ms`);
        els.push(el);
      });
    }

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
      { rootMargin: "0px 0px -10% 0px" }
    );

    for (const el of below) {
      el.classList.add("reveal-pending");
      observer.observe(el);
    }
    return () => observer.disconnect();
  }, []);

  return null;
}
