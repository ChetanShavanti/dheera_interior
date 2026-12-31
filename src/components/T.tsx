"use client";

import type { ReactNode } from "react";
import { useLanguage } from "@/components/LanguageProvider";
import type { Dictionary } from "@/lib/i18n";

type PathValue = string;

function lookup(dict: Dictionary, path: string): PathValue {
  const parts = path.split(".");
  let current: unknown = dict;
  for (const part of parts) {
    if (current && typeof current === "object" && part in current) {
      current = (current as Record<string, unknown>)[part];
    } else {
      return path;
    }
  }
  return typeof current === "string" ? current : path;
}

/**
 * Lightweight inline translator for Server Components so initial HTML stays
 * 100% SSR English (SEO/AEO safe) and flips instantaneously when Marathi is selected.
 */
export function T({
  k,
  fallback,
}: {
  k: string;
  fallback?: ReactNode;
}) {
  const { t, lang } = useLanguage();
  if (lang === "en" && fallback !== undefined) {
    return <>{fallback}</>;
  }
  return <>{lookup(t, k)}</>;
}
