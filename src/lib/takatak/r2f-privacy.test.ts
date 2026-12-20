import { describe, expect, it } from "vitest";
import { stripUnverifiedAttribution } from "./r2f-privacy";
import type { R2FSubmission } from "./r2f-contract";

describe("server attribution safeguard", () => {
  it.each([true, false])("strips optional attribution regardless of marketing flag %s", (marketing) => {
    const data: R2FSubmission = {
      requestId: "request-123",
      contact: { firstName: "Test", lastName: "Client", email: "test@example.com", phone: null, preferredLanguage: "fr" },
      project: { needType: "problem", serviceCategory: "Plomberie", serviceSubcategory: null, problemType: null, market: "residential", propertyType: "house", urgency: "days", city: "Laval", postalCode: "H8N 1A1", description: "Test request", budgetCents: null },
      attribution: { sourcePage: "/", referrer: "https://example.com", channel: "paid", campaign: "test", utmSource: "test", utmMedium: "test", utmCampaign: "test", utmTerm: "test", utmContent: "test", gclid: "test", fbclid: "test", ttclid: "test" },
      consent: { contact: true, marketing, capturedAt: null },
    };
    const result = stripUnverifiedAttribution(data);
    expect(Object.values(result.attribution)).toEqual(Array(12).fill(null));
    expect(result.requestId).toBe(data.requestId);
    expect(result.contact).toEqual(data.contact);
    expect(result.project).toEqual(data.project);
    expect(result.consent).toEqual(data.consent);
    expect(data.attribution.gclid).toBe("test");
  });
});
