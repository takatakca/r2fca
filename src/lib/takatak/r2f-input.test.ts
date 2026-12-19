import { afterEach, describe, expect, it } from "vitest";
import { r2fSubmissionSchema } from "./r2f-contract";
import {
  isCanadianPostalCode,
  isValidR2FEmail,
  isValidR2FPhone,
  normalizeCanadianPostalCode,
  readRequestEntryAttribution,
  rememberRequestEntryAttribution,
  sanitizeAttributionSearch,
  sanitizeReferrerOrigin,
  ATTRIBUTION_KEY,
  TRACKING_CONSENT_KEY,
  subscribeTrackingChoice,
  CONTEXT_DRAFT_KEY,
  rememberContextualRequestDraft,
  consumeContextualRequestDraft,
} from "./r2f-input";

afterEach(() => {
  window.sessionStorage.clear();
  window.localStorage.clear();
  window.history.replaceState({}, "", "/");
});

describe("R2F lead validation", () => {
  it("normalizes complete Canadian postal codes", () => {
    expect(normalizeCanadianPostalCode(" h8n1a1 ")).toBe("H8N 1A1");
    expect(isCanadianPostalCode("H8N1A1")).toBe(true);
    expect(isCanadianPostalCode("H8N 1A1")).toBe(true);
    expect(isCanadianPostalCode("H8N")).toBe(false);
    expect(isCanadianPostalCode("123 456")).toBe(false);
  });

  it("rejects invalid or partial contact fields", () => {
    expect(isValidR2FPhone("(514) 444-8578")).toBe(true);
    expect(isValidR2FPhone("514")).toBe(false);
    expect(isValidR2FPhone("call-me-5145550101")).toBe(false);
    expect(isValidR2FPhone("514-555-0101\\nX-Customer: test")).toBe(false);
    expect(isValidR2FEmail("client@example.ca")).toBe(true);
    expect(isValidR2FEmail("client@")).toBe(false);
  });

  it("rejects an invalid postal code in the authoritative submission contract", () => {
    const schema = r2fSubmissionSchema.shape.project;
    const postal = schema.shape.postalCode;
    expect(postal.safeParse("H8N1A1")).toMatchObject({
      success: true,
      data: "H8N 1A1",
    });
    expect(postal.safeParse("H8N").success).toBe(false);
  });
});

describe("R2F intent-scoped attribution", () => {
  it("does not capture campaigns before consent", () => {
    window.history.replaceState({}, "", "/?gclid=private");
    rememberRequestEntryAttribution();
    expect(window.sessionStorage.getItem(ATTRIBUTION_KEY)).toBeNull();
    expect(readRequestEntryAttribution()).toBeNull();
  });
  it("purges captured campaigns after withdrawal", () => {
    window.localStorage.setItem(TRACKING_CONSENT_KEY, "granted");
    rememberRequestEntryAttribution();
    expect(window.sessionStorage.getItem(ATTRIBUTION_KEY)).not.toBeNull();
    window.localStorage.setItem(TRACKING_CONSENT_KEY, "denied");
    expect(readRequestEntryAttribution()).toBeNull();
    expect(window.sessionStorage.getItem(ATTRIBUTION_KEY)).toBeNull();
    rememberRequestEntryAttribution();
    expect(window.sessionStorage.getItem(ATTRIBUTION_KEY)).toBeNull();
  });
  it("keeps campaign information after navigation to request form", () => {
    window.localStorage.setItem(TRACKING_CONSENT_KEY, "granted");
    window.history.replaceState({}, "", "/?utm_source=google&utm_campaign=autumn&gclid=123");
    rememberRequestEntryAttribution();
    window.history.replaceState({}, "", "/demande");

    expect(readRequestEntryAttribution()).toMatchObject({
      sourcePage: "/",
      search: "?utm_source=google&utm_campaign=autumn&gclid=123",
    });
  });

  it("drops private query values and preserves only allowlisted campaign fields", () => {
    window.localStorage.setItem(TRACKING_CONSENT_KEY, "granted");
    window.history.replaceState(
      {},
      "",
      "/?utm_source=google&email=private%40example.ca&code=secret-value&gclid=G123&utm_campaign=autumn",
    );
    rememberRequestEntryAttribution();

    const stored = window.sessionStorage.getItem(ATTRIBUTION_KEY) ?? "";
    expect(stored).not.toContain("private");
    expect(stored).not.toContain("secret-value");
    expect(readRequestEntryAttribution()?.search).toBe(
      "?utm_source=google&utm_campaign=autumn&gclid=G123",
    );
  });

  it("redacts referrer paths, passwords, fragments and query parameters", () => {
    expect(sanitizeReferrerOrigin("https://other.example/private?email=m%40example.ca#token"))
      .toBe("https://other.example");
    expect(sanitizeReferrerOrigin("data:text/plain,secret")).toBe("");
    expect(sanitizeReferrerOrigin("not a url")).toBe("");
  });

  it("cleans attribution stored by older versions without silently dropping campaigns", () => {
    window.localStorage.setItem(TRACKING_CONSENT_KEY, "granted");
    window.sessionStorage.setItem(
      ATTRIBUTION_KEY,
      JSON.stringify({
        search: "?utm_medium=cpc&access_token=very-secret&email=private%40example.ca",
        sourcePage: "/",
        referrer: "https://partner.example/private?code=very-secret",
        capturedAt: Date.now() - 1_000,
      }),
    );
    const entry = readRequestEntryAttribution();
    expect(entry?.search).toBe("?utm_medium=cpc");
    expect(entry?.referrer).toBe("https://partner.example");
    expect(JSON.stringify(entry)).not.toContain("very-secret");
  });

  it("limits marketing fields and accepts only known parameter names", () => {
    const clean = sanitizeAttributionSearch(
      "?custom=sensitive&utm_source=" + "x".repeat(190) + "&utm_content=launch",
    );
    const parsed = new URLSearchParams(clean);
    expect(parsed.get("utm_source")).toHaveLength(160);
    expect(parsed.get("utm_content")).toBe("launch");
    expect(parsed.has("custom")).toBe(false);
  });

  it("discards stale campaign data", () => {
    window.localStorage.setItem(TRACKING_CONSENT_KEY, "granted");
    window.sessionStorage.setItem(
      ATTRIBUTION_KEY,
      JSON.stringify({
        search: "?utm_source=stale",
        sourcePage: "/",
        referrer: "",
        capturedAt: Date.now() - 2 * 24 * 60 * 60 * 1000,
      }),
    );
    expect(readRequestEntryAttribution()).toBeNull();
    expect(window.sessionStorage.getItem(ATTRIBUTION_KEY)).toBeNull();
  });
});

describe("contextual navigation", () => {
  it("consumes a selected city, service and problem exactly once", () => {
    rememberContextualRequestDraft({
      need: "J'ai un problème",
      service: "Plomberie",
      description: "Ma toilette déborde",
      city: "Laval",
    });
    expect(consumeContextualRequestDraft()).toEqual({
      need: "J'ai un problème",
      service: "Plomberie",
      description: "Ma toilette déborde",
      city: "Laval",
    });
    expect(consumeContextualRequestDraft()).toBeNull();
    expect(window.sessionStorage.getItem(CONTEXT_DRAFT_KEY)).toBeNull();
  });

  it("caps selected text to the submission contract limits", () => {
    rememberContextualRequestDraft({ description: "x".repeat(8000), city: "M".repeat(300) });
    const draft = consumeContextualRequestDraft();
    expect(draft?.description).toHaveLength(4000);
    expect(draft?.city).toHaveLength(120);
  });
});

describe("cross-tab consent", () => {
  it("purges attribution and updates choice on remote withdrawal", () => {
    window.localStorage.setItem(TRACKING_CONSENT_KEY, "granted");
    rememberRequestEntryAttribution();
    const choices: unknown[] = [];
    const stop = subscribeTrackingChoice(value => choices.push(value));
    try {
      window.localStorage.setItem(TRACKING_CONSENT_KEY, "denied");
      window.dispatchEvent(new StorageEvent("storage", { key: TRACKING_CONSENT_KEY, newValue: "denied" }));
      expect(choices).toEqual(["granted", "denied"]);
      expect(window.sessionStorage.getItem(ATTRIBUTION_KEY)).toBeNull();
      window.localStorage.clear();
      window.dispatchEvent(new StorageEvent("storage", { key: null }));
      expect(choices).toEqual(["granted", "denied", null]);
    } finally { stop(); }
    window.dispatchEvent(new StorageEvent("storage", { key: TRACKING_CONSENT_KEY }));
    expect(choices).toHaveLength(3);
  });
});
