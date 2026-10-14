import { afterEach, describe, expect, it } from "vitest";
import { r2fSubmissionSchema } from "./r2f-contract";
import {
  isCanadianPostalCode,
  isValidR2FEmail,
  isValidR2FPhone,
  normalizeCanadianPostalCode,
  readRequestEntryAttribution,
  rememberRequestEntryAttribution,
  ATTRIBUTION_KEY,
} from "./r2f-input";

afterEach(() => {
  window.sessionStorage.clear();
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
  it("keeps campaign information after navigation to request form", () => {
    window.history.replaceState({}, "", "/?utm_source=google&utm_campaign=autumn&gclid=123");
    rememberRequestEntryAttribution();
    window.history.replaceState({}, "", "/demande");

    expect(readRequestEntryAttribution()).toMatchObject({
      sourcePage: "/",
      search: "?utm_source=google&utm_campaign=autumn&gclid=123",
    });
  });

  it("discards stale campaign data", () => {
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
