/**
 * First-party only consent & preference persistence helpers (DPDP Act 2023 compliant).
 * Never reads or writes third-party cookies.
 */

export interface ConsentState {
  essential: true;
  analytics: boolean;
  personalization: boolean;
  updatedAt: string;
  version: number;
}

export interface EstimatorPreferences {
  propertyType: "1bhk_2bhk" | "2bhk" | "3bhk" | "4bhk_villa" | "commercial";
  carpetArea: number;
  scope: "full_home" | "kitchen_wardrobes" | "living_dining" | "custom";
  finishTier: "essential" | "premium" | "luxury";
  customAreas?: Record<string, number>;
  savedAt: string;
}

const CONSENT_KEY = "dheera_consent";
const CONSENT_VERSION = 1;
const PREFS_KEY = "dheera_preferences";
const ONE_YEAR_SECONDS = 60 * 60 * 24 * 365;

export const CONSENT_CHANGED_EVENT = "dheera:consent-changed";
export const OPEN_COOKIE_SETTINGS_EVENT = "dheera:open-cookie-settings";

function readCookie(name: string): string | null {
  if (typeof document === "undefined") return null;
  const escaped = name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const match = document.cookie.match(new RegExp(`(?:^|; )${escaped}=([^;]*)`));
  return match ? decodeURIComponent(match[1]) : null;
}

function writeFirstPartyCookie(name: string, value: string, maxAgeSeconds: number) {
  if (typeof document === "undefined") return;
  const secureFlag =
    typeof window !== "undefined" && window.location.protocol === "https:"
      ? "; Secure"
      : "";
  document.cookie = `${name}=${encodeURIComponent(
    value
  )}; path=/; max-age=${maxAgeSeconds}; SameSite=Lax${secureFlag}`;
}

export function getStoredConsent(): ConsentState | null {
  if (typeof window === "undefined") return null;

  try {
    const rawCookie = readCookie(CONSENT_KEY);
    const rawStorage = window.localStorage.getItem(CONSENT_KEY);
    const raw = rawCookie || rawStorage;
    if (!raw) return null;

    const parsed = JSON.parse(raw) as Partial<ConsentState>;
    if (
      parsed.version !== CONSENT_VERSION ||
      typeof parsed.analytics !== "boolean" ||
      typeof parsed.personalization !== "boolean"
    ) {
      return null;
    }

    return {
      essential: true,
      analytics: parsed.analytics,
      personalization: parsed.personalization,
      updatedAt: parsed.updatedAt || new Date().toISOString(),
      version: CONSENT_VERSION,
    };
  } catch {
    return null;
  }
}

export function saveConsent(consent: {
  analytics: boolean;
  personalization: boolean;
}): ConsentState {
  const payload: ConsentState = {
    essential: true,
    analytics: consent.analytics,
    personalization: consent.personalization,
    updatedAt: new Date().toISOString(),
    version: CONSENT_VERSION,
  };

  if (typeof window !== "undefined") {
    const serialized = JSON.stringify(payload);
    writeFirstPartyCookie(CONSENT_KEY, serialized, ONE_YEAR_SECONDS);
    try {
      window.localStorage.setItem(CONSENT_KEY, serialized);
      if (!payload.personalization) {
        window.localStorage.removeItem(PREFS_KEY);
      }
    } catch {
      // Ignore storage quota errors in private browsing modes.
    }
    window.dispatchEvent(new CustomEvent(CONSENT_CHANGED_EVENT, { detail: payload }));
  }

  return payload;
}

export function openCookieSettings(): void {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new Event(OPEN_COOKIE_SETTINGS_EVENT));
}

export function getSavedPreferences(): EstimatorPreferences | null {
  if (typeof window === "undefined") return null;
  try {
    const consent = getStoredConsent();
    if (consent && !consent.personalization) return null;

    const raw = window.localStorage.getItem(PREFS_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<EstimatorPreferences>;
    if (!parsed.propertyType || !parsed.finishTier || !parsed.scope) return null;
    return {
      propertyType: parsed.propertyType,
      carpetArea: typeof parsed.carpetArea === "number" ? parsed.carpetArea : 950,
      scope: parsed.scope,
      finishTier: parsed.finishTier,
      savedAt: parsed.savedAt || new Date().toISOString(),
    };
  } catch {
    return null;
  }
}

export function savePreferences(
  prefs: Omit<EstimatorPreferences, "savedAt">
): void {
  if (typeof window === "undefined") return;
  try {
    const consent = getStoredConsent();
    // Respect explicit withdrawal of personalization consent.
    if (consent && !consent.personalization) return;
    const payload: EstimatorPreferences = {
      ...prefs,
      savedAt: new Date().toISOString(),
    };
    window.localStorage.setItem(PREFS_KEY, JSON.stringify(payload));
  } catch {
    // Ignore storage errors.
  }
}
