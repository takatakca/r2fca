import { createServerFn } from "@tanstack/react-start";

import { r2fSubmissionSchema } from "./r2f-contract";
import { sendR2FLeadToTakatak } from "./r2f-submit.server";

export const submitR2FLead = createServerFn({ method: "POST" })
  .validator(r2fSubmissionSchema)
  .handler(async ({ data }) => sendR2FLeadToTakatak(data));
