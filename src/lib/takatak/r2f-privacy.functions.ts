import { randomUUID } from "node:crypto";
import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

import { sendR2FPrivacyRequestToTakatak } from "./r2f-submit.server";

const language = z.enum(["fr", "en", "es"]);
const email = z.string().trim().email().max(254).transform((value) => value.toLowerCase());

export const requestR2FPrivacyCode = createServerFn({ method: "POST" })
  .validator(z.object({ email, language }))
  .handler(async ({ data }) => sendR2FPrivacyRequestToTakatak({
    operation: "request_code",
    requestId: randomUUID(),
    email: data.email,
    language: data.language,
  }));

export const submitR2FPrivacyRequest = createServerFn({ method: "POST" })
  .validator(z.object({
    email,
    language,
    challengeId: z.string().uuid(),
    code: z.string().regex(/^\\d{6}$/),
    action: z.enum(["access", "rectification", "deletion", "consent_withdrawal"]),
    details: z.string().trim().max(4000).optional(),
  }).superRefine((value, context) => {
    if (value.action === "rectification" && !value.details) {
      context.addIssue({ code: "custom", path: ["details"], message: "required" });
    }
  }))
  .handler(async ({ data }) => sendR2FPrivacyRequestToTakatak({
    operation: "submit_request",
    requestId: randomUUID(),
    email: data.email,
    language: data.language,
    challengeId: data.challengeId,
    code: data.code,
    action: data.action,
    details: data.details ?? null,
  }));
