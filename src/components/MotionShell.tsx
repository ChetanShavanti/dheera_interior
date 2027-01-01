"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

/**
 * Provides a premium, GPU-accelerated 120fps feel across every page:
 * 1. Top hairline scroll progress indicator driven purely via scaleX (no layout thrash).
 * 2. Smooth IntersectionObserver reveal on below-the-fold sections (opacity + translate3d).
 * Above-the-fold content always renders immediately for crisp LCP.
 */
export function MotionShell() {
  const progressRef = useRef<HTMLDivElement | null>(null);
  const pathname = usePathname();

  // Hardware-accelerated scroll progress bar
  useEffect(() => {
    const bar = progressRef.current;
    if (!bar) return;

    let rafId = 0;
    const update = () => {
      const scrollTop = window.scrollY;
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      const ratio = Math.min(1, Math.max(0, scrollTop / maxScroll));
      bar.style.transform = `scale3d(${ratio}, 1, 1)`;
      rafId = 0;
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [pathname]);

  // Smooth calm reveal on below-the-fold sections on route change
  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const sections = Array.from(
      document.querySelectorAll<HTMLElement>("main section")
    );

    if (reducedMotion || sections.length <= 1) return;

    // Never hide the first (above-the-fold hero) section!
    const targets = sections.slice(1).filter((sec) => {
      const rect = sec.getBoundingClientRect();
      return rect.top > window.innerHeight * 0.92;
    });

    targets.forEach((sec) => sec.classList.add("dheera-reveal-init"));

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("dheera-reveal-in");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        rootMargin: "0px 0px -60px 0px",
        threshold: 0.06,
      }
    );

    targets.forEach((sec) => observer.observe(sec));

    return () => {
      observer.disconnect();
      targets.forEach((sec) => {
        sec.classList.remove("dheera-reveal-init");
        sec.classList.remove("dheera-reveal-in");
      });
    };
  }, [pathname]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[2px] bg-transparent"
    >
      <div
        ref={progressRef}
        className="h-full w-full origin-left will-change-transform"
        style={{
          transform: "scale3d(0, 1, 1)",
          background:
            "linear-gradient(90deg, var(--color-accent) 0%, var(--color-sage) 100%)",
        }}
      />
    </div>
  );
}
