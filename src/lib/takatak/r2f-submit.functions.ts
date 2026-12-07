import { createServerFn } from "@tanstack/react-start";

import { r2fSubmissionSchema } from "./r2f-contract";
import { isR2FIntegrationConfigured, sendR2FLeadToTakatak } from "./r2f-submit.server";

export const getR2FIntakeAvailability = createServerFn({ method: "GET" })
  .handler(async () => isR2FIntegrationConfigured());

export const submitR2FLead = createServerFn({ method: "POST" })
  .validator(r2fSubmissionSchema)
  .handler(async ({ data }) => {
    // The current master contract has no independently verifiable tracking
    // consent receipt. Do not forward optional attribution until it does.
    const attribution = {
      sourcePage: null, referrer: null, channel: null, campaign: null,
      utmSource: null, utmMedium: null, utmCampaign: null, utmTerm: null,
      utmContent: null, gclid: null, fbclid: null, ttclid: null,
    };
    return sendR2FLeadToTakatak({ ...data, attribution });
  });
