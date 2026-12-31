"use client";

import { useEffect, useState } from "react";

/**
 * Lightweight, brand-forward splash loader shown once per browser session.
 * Server HTML renders immediately underneath for zero SEO/AEO penalty.
 */
export function PageLoader() {
  const [stage, setStage] = useState<"visible" | "exiting" | "hidden">("hidden");

  useEffect(() => {
    try {
      if (window.sessionStorage.getItem("dheera_intro_seen") === "1") {
        return;
      }
      window.sessionStorage.setItem("dheera_intro_seen", "1");
    } catch {
      return;
    }

    setStage("visible");
    const exitTimer = window.setTimeout(() => setStage("exiting"), 650);
    const hideTimer = window.setTimeout(() => setStage("hidden"), 1020);

    return () => {
      window.clearTimeout(exitTimer);
      window.clearTimeout(hideTimer);
    };
  }, []);

  if (stage === "hidden") return null;

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[var(--color-bg)] transition-opacity duration-350 ${
        stage === "exiting" ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      <div className="flex flex-col items-center gap-4">
        <div className="flex h-12 w-12 items-center justify-center rounded-sm border border-[var(--color-text)]/25 bg-[var(--color-surface)] font-heading text-2xl font-semibold text-[var(--color-text)]">
          D
        </div>
        <div className="text-center">
          <p className="font-heading text-4xl font-semibold tracking-tight text-[var(--color-text)]">
            Dheera
          </p>
          <p className="mt-1 text-[10px] font-medium uppercase tracking-[0.28em] text-[var(--color-accent-text)]">
            Dream Homes From ₹4 Lakhs
          </p>
        </div>
        <div className="mt-2 h-0.5 w-40 overflow-hidden rounded-full bg-[var(--color-border)]">
          <div className="dheera-loader-bar h-full w-full bg-[var(--color-sage)]" />
        </div>
      </div>
    </div>
  );
}
