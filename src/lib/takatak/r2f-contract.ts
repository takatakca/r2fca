import { z } from "zod";
import { isCanadianPostalCode, isValidR2FPhone, normalizeCanadianPostalCode } from "./r2f-input";

export const r2fSubmissionSchema = z.object({
  requestId: z.string().min(8).max(160).regex(/^[A-Za-z0-9._:-]+$/),
  contact: z.object({
    firstName: z.string().trim().min(1).max(80),
    lastName: z.string().trim().min(1).max(80),
    email: z.string().trim().email().max(254).nullable(),
    phone: z.string().trim().min(7).max(40).nullable().refine(
      (value) => value === null || isValidR2FPhone(value),
      { message: "Enter a valid phone number." },
    ),
    preferredLanguage: z.enum(["fr", "en", "es"]),
  }).refine((value) => Boolean(value.email || value.phone), {
    message: "Email or phone is required.",
  }),
  project: z.object({
    needType: z.enum(["problem", "emergency", "project", "maintenance", "service"]),
    serviceCategory: z.string().trim().min(1).max(120),
    serviceSubcategory: z.string().trim().min(1).max(120).nullable(),
    problemType: z.string().trim().min(1).max(160).nullable(),
    market: z.enum(["residential", "commercial"]),
    propertyType: z.enum([
      "house",
      "condo",
      "duplex_triplex",
      "rental_building",
      "commercial",
      "other",
    ]),
    urgency: z.enum(["urgent", "days", "weeks", "planning"]),
    city: z.string().trim().min(2).max(120),
    postalCode: z.string().trim().max(12).transform(normalizeCanadianPostalCode).refine(
      isCanadianPostalCode,
      { message: "Enter a complete Canadian postal code." },
    ),
    description: z.string().trim().min(4).max(4000),
    budgetCents: z.number().int().min(0).max(1_000_000_000).nullable(),
  }),
  attribution: z.object({
    sourcePage: z.string().max(300).nullable(),
    referrer: z.string().max(500).nullable(),
    channel: z.string().max(100).nullable(),
    campaign: z.string().max(160).nullable(),
    utmSource: z.string().max(160).nullable(),
    utmMedium: z.string().max(160).nullable(),
    utmCampaign: z.string().max(200).nullable(),
    utmTerm: z.string().max(200).nullable(),
    utmContent: z.string().max(200).nullable(),
    gclid: z.string().max(300).nullable(),
    fbclid: z.string().max(300).nullable(),
    ttclid: z.string().max(300).nullable(),
  }),
  consent: z.object({
    contact: z.literal(true),
    marketing: z.boolean(),
    capturedAt: z.string().datetime().nullable(),
  }),
});

export type R2FSubmission = z.infer<typeof r2fSubmissionSchema>;
