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

export const ATTRIBUTION_KEY = "r2f:request-attribution";
const ATTRIBUTION_TTL_MS = 24 * 60 * 60 * 1000;

export type EntryAttribution = {
  search: string;
  sourcePage: string;
  referrer: string;
  capturedAt: number;
};

/** Save marketing attribution only when a visitor actively begins a request. */
export function rememberRequestEntryAttribution(): void {
  if (typeof window === "undefined") return;
  try {
    const value: EntryAttribution = {
      search: window.location.search.slice(0, 2000),
      sourcePage: window.location.pathname.slice(0, 300),
      referrer: document.referrer.slice(0, 500),
      capturedAt: Date.now(),
    };
    window.sessionStorage.setItem(ATTRIBUTION_KEY, JSON.stringify(value));
  } catch {
    // Optional attribution must never block requests (private browsing).
  }
}

export function readRequestEntryAttribution(): EntryAttribution | null {
  if (typeof window === "undefined") return null;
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
      search: candidate.search.slice(0, 2000),
      sourcePage: candidate.sourcePage.slice(0, 300),
      referrer: candidate.referrer.slice(0, 500),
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
