import { createServerFn } from "@tanstack/react-start";

import { r2fSubmissionSchema } from "./r2f-contract";
import { isR2FIntegrationConfigured, sendR2FLeadToTakatak } from "./r2f-submit.server";

export const getR2FIntakeAvailability = createServerFn({ method: "GET" })
  .handler(async () => isR2FIntegrationConfigured());

export const submitR2FLead = createServerFn({ method: "POST" })
  .validator(r2fSubmissionSchema)
  .handler(async ({ data }) => sendR2FLeadToTakatak(data));
