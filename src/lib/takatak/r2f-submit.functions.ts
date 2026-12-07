import { createServerFn } from "@tanstack/react-start";

import { stripUnverifiedAttribution } from "./r2f-privacy";
import { r2fSubmissionSchema } from "./r2f-contract";
import { isR2FIntegrationConfigured, sendR2FLeadToTakatak } from "./r2f-submit.server";

export const getR2FIntakeAvailability = createServerFn({ method: "GET" })
  .handler(async () => isR2FIntegrationConfigured());

export const submitR2FLead = createServerFn({ method: "POST" })
  .validator(r2fSubmissionSchema)
  .handler(async ({ data }) => {
    // The current master contract has no independently verifiable tracking
    // consent receipt. Do not forward optional attribution until it does.
    return sendR2FLeadToTakatak(stripUnverifiedAttribution(data));
  });
