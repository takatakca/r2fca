import { createHmac } from "node:crypto";
import { afterEach, describe, expect, it, vi } from "vitest";

import { r2fSubmissionSchema, type R2FSubmission } from "./r2f-contract";
import { sendR2FLeadToTakatak } from "./r2f-submit.server";

const SECRET = "r2f-test-secret-32-characters-minimum-value";

function submission(): R2FSubmission {
  return {
    requestId: "r2f-request-0001",
    contact: {
      firstName: "Marie",
      lastName: "Tremblay",
      email: "marie@example.test",
      phone: "514 555 0101",
      preferredLanguage: "fr",
    },
    project: {
      needType: "emergency",
      serviceCategory: "Plomberie",
      serviceSubcategory: null,
      problemType: null,
      market: "residential",
      propertyType: "house",
      urgency: "urgent",
      city: "Montréal",
      postalCode: "H1H 1H1",
      description: "Une conduite fuit sous l'évier.",
      budgetCents: null,
    },
    attribution: {
      sourcePage: "/plombier/montreal",
      referrer: null,
      channel: "seo",
      campaign: null,
      utmSource: "google",
      utmMedium: "organic",
      utmCampaign: null,
      utmTerm: null,
      utmContent: null,
      gclid: null,
      fbclid: null,
      ttclid: null,
    },
    consent: {
      contact: true,
      marketing: false,
      capturedAt: "2026-10-10T08:00:00.000Z",
    },
  };
}

afterEach(() => {
  delete process.env["TAKATAK_R2F_API_ORIGIN"];
  delete process.env["TAKATAK_R2F_INTEGRATION_ID"];
  delete process.env["TAKATAK_R2F_INTAKE_SECRET"];
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe("R2F TAKATAK contract", () => {
  it("validates a complete property-service request", () => {
    expect(r2fSubmissionSchema.safeParse(submission()).success).toBe(true);
  });

  it("requires contact consent", () => {
    const data = submission();
    const invalid = {
      ...data,
      consent: { ...data.consent, contact: false },
    };
    expect(r2fSubmissionSchema.safeParse(invalid).success).toBe(false);
  });

  it("fails closed when the server integration is not configured", async () => {
    await expect(sendR2FLeadToTakatak(submission())).resolves.toEqual({
      ok: false,
      code: "not_configured",
      retryable: false,
    });
  });

  it("signs the exact body and never needs a browser secret", async () => {
    process.env["TAKATAK_R2F_API_ORIGIN"] = "https://takatak.ca";
    process.env["TAKATAK_R2F_INTEGRATION_ID"] = "r2f-production";
    process.env["TAKATAK_R2F_INTAKE_SECRET"] = SECRET;

    let seenRequest: { url: string; init: RequestInit } | null = null;
    vi.stubGlobal(
      "fetch",
      vi.fn(async (url: URL | RequestInfo, init?: RequestInit) => {
        seenRequest = {
          url: String(url),
          init: init ?? {},
        };
        return new Response(
          JSON.stringify({
            accepted: true,
            reference: "ABC12345",
            duplicate: false,
          }),
          {
            status: 200,
            headers: { "content-type": "application/json" },
          },
        );
      }),
    );

    await expect(sendR2FLeadToTakatak(submission())).resolves.toEqual({
      ok: true,
      reference: "ABC12345",
      duplicate: false,
    });

    expect(seenRequest).not.toBeNull();
    const request = seenRequest!;
    expect(request.url).toBe(
      "https://takatak.ca/api/v1/integrations/r2f/leads",
    );

    const headers = new Headers(request.init.headers);
    const timestamp = headers.get("x-timestamp");
    const eventId = headers.get("x-event-id");
    const rawBody = String(request.init.body);
    expect(eventId).toBe("r2f-request-0001");
    expect(timestamp).toMatch(/^\d+$/);

    const expected = createHmac("sha256", SECRET)
      .update(`${timestamp}.${eventId}.${rawBody}`, "utf8")
      .digest("hex");
    expect(headers.get("x-signature")).toBe(`sha256=${expected}`);
    expect(request.init.redirect).toBe("error");
    expect(request.init.cache).toBe("no-store");

    const decoded = JSON.parse(rawBody);
    expect(decoded.version).toBe(1);
    expect(decoded.contact.email).toBe("marie@example.test");
  });

  it("marks upstream 5xx as retryable without exposing details", async () => {
    process.env["TAKATAK_R2F_API_ORIGIN"] = "https://takatak.ca";
    process.env["TAKATAK_R2F_INTEGRATION_ID"] = "r2f-production";
    process.env["TAKATAK_R2F_INTAKE_SECRET"] = SECRET;

    vi.stubGlobal(
      "fetch",
      vi.fn(async () =>
        new Response(JSON.stringify({ error: "private upstream detail" }), {
          status: 503,
          headers: { "content-type": "application/json" },
        }),
      ),
    );

    await expect(sendR2FLeadToTakatak(submission())).resolves.toEqual({
      ok: false,
      code: "temporarily_unavailable",
      retryable: true,
    });
  });
  it.each([
    "https://example.test/base-path",
    "https://example.test/?token=query",
    "https://user:password@example.test",
    "http://example.test",
  ])("rejects malformed or unsafe upstream origins (%s)", async (origin) => {
    process.env["TAKATAK_R2F_API_ORIGIN"] = origin;
    process.env["TAKATAK_R2F_INTEGRATION_ID"] = "r2f-production";
    process.env["TAKATAK_R2F_INTAKE_SECRET"] = SECRET;
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);

    await expect(sendR2FLeadToTakatak(submission())).resolves.toEqual({
      ok: false,
      code: "not_configured",
      retryable: false,
    });
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("rejects integration header injection before sending PII", async () => {
    process.env["TAKATAK_R2F_API_ORIGIN"] = "https://takatak.ca";
    process.env["TAKATAK_R2F_INTEGRATION_ID"] = "r2f-production\r\nx-attack: yes";
    process.env["TAKATAK_R2F_INTAKE_SECRET"] = SECRET;
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);

    await expect(sendR2FLeadToTakatak(submission())).resolves.toMatchObject({
      ok: false,
      code: "not_configured",
    });
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("fails closed on redirect instead of forwarding HMAC and customer data", async () => {
    process.env["TAKATAK_R2F_API_ORIGIN"] = "https://takatak.ca";
    process.env["TAKATAK_R2F_INTEGRATION_ID"] = "r2f-production";
    process.env["TAKATAK_R2F_INTAKE_SECRET"] = SECRET;

    const errorSpy = vi.spyOn(console, "error").mockImplementation(() => undefined);
    const fetchMock = vi.fn(async (_url: URL, init: RequestInit) => {
      expect(init.redirect).toBe("error");
      throw new Error("Redirect rejected: contains sensitive upstream URL");
    });
    vi.stubGlobal("fetch", fetchMock);
    await expect(sendR2FLeadToTakatak(submission())).resolves.toEqual({
      ok: false,
      code: "temporarily_unavailable",
      retryable: true,
    });
    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(errorSpy).toHaveBeenCalledWith("[r2f-takatak] transport failed");
  });

  it("does not attempt to parse or expose upstream 4xx response details", async () => {
    process.env["TAKATAK_R2F_API_ORIGIN"] = "https://takatak.ca";
    process.env["TAKATAK_R2F_INTEGRATION_ID"] = "r2f-production";
    process.env["TAKATAK_R2F_INTAKE_SECRET"] = SECRET;
    let parsed = false;
    const response = new Response("private invalid customer data", { status: 422 });
    Object.defineProperty(response, "json", { value: async () => {
      parsed = true;
      throw new Error("should never parse");
    } });
    vi.stubGlobal("fetch", vi.fn(async () => response));
    await expect(sendR2FLeadToTakatak(submission())).resolves.toEqual({
      ok: false,
      code: "rejected",
      retryable: false,
    });
    expect(parsed).toBe(false);
  });

});
