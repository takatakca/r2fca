/**
 * Helpers shared by the R2F client form and its pure validation tests.
 * Server-side Zod remains authoritative for the actual submitted payload.
 */
export function normalizeCanadianPostalCode(value: string): string {
  const compact = value.trim().toUpperCase().replace(/\s+/g, "");
  return compact.length === 6
    ? `${compact.slice(0, 3)} ${compact.slice(3)}`
    : compact;
}

export function isCanadianPostalCode(value: string): boolean {
  return /^[ABCEGHJ-NPRSTVXY]\d[ABCEGHJ-NPRSTV-Z] \d[ABCEGHJ-NPRSTV-Z]\d$/.test(
    normalizeCanadianPostalCode(value),
  );
}

export function isValidR2FEmail(value: string): boolean {
  const text = value.trim();
  return text.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(text);
}

export function isValidR2FPhone(value: string): boolean {
  // Align the client and R2F server rules with TAKATAK master intake:
  // do not accept letters or control characters just because 10 digits exist.
  if (!/^[+()0-9 .-]{7,40}$/.test(value.trim())) return false;
  const digits = value.replace(/\D/g, "");
  return digits.length >= 10 && digits.length <= 15;
}

const MARKETING_PARAM_LIMITS = {
  utm_source: 160,
  utm_medium: 160,
  utm_campaign: 200,
  utm_term: 200,
  utm_content: 200,
  gclid: 300,
  fbclid: 300,
  ttclid: 300,
} as const;

/**
 * Allowlist campaign parameters rather than persisting the entire incoming URL.
 * URLs may contain login codes, email addresses or other private query values.
 */
export function sanitizeAttributionSearch(search: string): string {
  const input = new URLSearchParams(search.slice(0, 8192));
  const result = new URLSearchParams();
  for (const [name, limit] of Object.entries(MARKETING_PARAM_LIMITS)) {
    const value = input.get(name)?.trim();
    if (value) result.set(name, value.slice(0, limit));
  }
  const serialized = result.toString();
  return serialized ? `?${serialized}` : "";
}

/** Never retain a referring URL's path, query string or fragment. */
export function sanitizeReferrerOrigin(referrer: string): string {
  try {
    const url = new URL(referrer);
    return url.protocol === "https:" || url.protocol === "http:" ? url.origin : "";
  } catch {
    return "";
  }
}

export const ATTRIBUTION_KEY = "r2f:request-attribution";
export const TRACKING_CONSENT_KEY = "r2f-tracking-consent-v1";
export function hasTrackingConsent(): boolean {
  if (typeof window === "undefined") return false;
  try { return window.localStorage.getItem(TRACKING_CONSENT_KEY) === "granted"; }
  catch { return false; }
}
export function clearRequestEntryAttribution(): void {
  if (typeof window === "undefined") return;
  try { window.sessionStorage.removeItem(ATTRIBUTION_KEY); } catch { /* unavailable */ }
}
const ATTRIBUTION_TTL_MS = 24 * 60 * 60 * 1000;

export type EntryAttribution = {
  search: string;
  sourcePage: string;
  referrer: string;
  capturedAt: number;
};

/** Save marketing attribution only when a visitor actively begins a request. */
export function rememberRequestEntryAttribution(): void {
  if (!hasTrackingConsent()) { clearRequestEntryAttribution(); return; }
  try {
    const value: EntryAttribution = {
      search: sanitizeAttributionSearch(window.location.search),
      sourcePage: window.location.pathname.slice(0, 300),
      referrer: sanitizeReferrerOrigin(document.referrer),
      capturedAt: Date.now(),
    };
    window.sessionStorage.setItem(ATTRIBUTION_KEY, JSON.stringify(value));
  } catch {
    // Optional attribution must never block requests (private browsing).
  }
}

export function readRequestEntryAttribution(): EntryAttribution | null {
  if (!hasTrackingConsent()) { clearRequestEntryAttribution(); return null; }
  try {
    const raw = window.sessionStorage.getItem(ATTRIBUTION_KEY);
    if (!raw) return null;
    const value: unknown = JSON.parse(raw);
    if (!value || typeof value !== "object") return null;
    const candidate = value as Partial<EntryAttribution>;
    if (
      typeof candidate.search !== "string" ||
      typeof candidate.sourcePage !== "string" ||
      typeof candidate.referrer !== "string" ||
      typeof candidate.capturedAt !== "number" ||
      !Number.isFinite(candidate.capturedAt) ||
      candidate.capturedAt > Date.now() ||
      Date.now() - candidate.capturedAt > ATTRIBUTION_TTL_MS
    ) {
      window.sessionStorage.removeItem(ATTRIBUTION_KEY);
      return null;
    }
    return {
      search: sanitizeAttributionSearch(candidate.search),
      sourcePage: candidate.sourcePage.slice(0, 300),
      referrer: sanitizeReferrerOrigin(candidate.referrer),
      capturedAt: candidate.capturedAt,
    };
  } catch {
    return null;
  }
}

export const CONTEXT_DRAFT_KEY = "r2f:contextual-request-draft";

export type ContextualRequestDraft = {
  need?: string;
  service?: string;
  description?: string;
  city?: string;
};

/** Keeps public browsing context only until the next request page mounts. */
export function rememberContextualRequestDraft(draft: ContextualRequestDraft): void {
  if (typeof window === "undefined") return;
  try {
    window.sessionStorage.setItem(
      CONTEXT_DRAFT_KEY,
      JSON.stringify({
        need: draft.need?.slice(0, 80),
        service: draft.service?.slice(0, 120),
        description: draft.description?.slice(0, 4000),
        city: draft.city?.slice(0, 120),
      }),
    );
  } catch {
    // Navigation still works without session storage.
  }
}

export function consumeContextualRequestDraft(): ContextualRequestDraft | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.sessionStorage.getItem(CONTEXT_DRAFT_KEY);
    if (!raw) return null;
    window.sessionStorage.removeItem(CONTEXT_DRAFT_KEY);
    const value: unknown = JSON.parse(raw);
    if (!value || typeof value !== "object") return null;
    const parsed = value as Record<string, unknown>;
    const result: ContextualRequestDraft = {};
    for (const key of ["need", "service", "description", "city"] as const) {
      if (typeof parsed[key] === "string") result[key] = parsed[key].slice(0, key === "description" ? 4000 : 120);
    }
    return result;
  } catch {
    return null;
  }
}

export type TrackingChoice = "granted" | "denied" | null;
export function subscribeTrackingChoice(onChoice: (choice: TrackingChoice) => void): () => void {
  if (typeof window === "undefined") return () => {};
  function sync() {
    let value: string | null = null;
    try { value = window.localStorage.getItem(TRACKING_CONSENT_KEY); } catch { /* fail closed */ }
    if (value !== "granted") clearRequestEntryAttribution();
    onChoice(value === "granted" || value === "denied" ? value : null);
  }
  function onStorage(event: StorageEvent) {
    if (event.key === TRACKING_CONSENT_KEY || event.key === null) sync();
  }
  sync();
  window.addEventListener("storage", onStorage);
  return () => window.removeEventListener("storage", onStorage);
}
