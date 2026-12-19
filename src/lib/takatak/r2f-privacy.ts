import type { R2FSubmission } from "./r2f-contract";

export function stripUnverifiedAttribution(data: R2FSubmission): R2FSubmission {
  return { ...data, attribution: {
    sourcePage: null, referrer: null, channel: null, campaign: null,
    utmSource: null, utmMedium: null, utmCampaign: null, utmTerm: null,
    utmContent: null, gclid: null, fbclid: null, ttclid: null,
  } };
}
