import { createHmac } from "node:crypto";

import type { R2FSubmission } from "./r2f-contract";

const PATH = "/api/v1/integrations/r2f/leads";

type Config = {
  origin: string;
  integrationId: string;
  secret: string;
};

function readConfig(): Config | null {
  const rawOrigin = process.env["TAKATAK_R2F_API_ORIGIN"]?.trim() ?? "";
  const integrationId = process.env["TAKATAK_R2F_INTEGRATION_ID"]?.trim() ?? "";
  const secret = process.env["TAKATAK_R2F_INTAKE_SECRET"]?.trim() ?? "";

  // Integration identifiers enter HTTP headers: reject control characters and whitespace.
  if (!rawOrigin || !/^[A-Za-z0-9._:-]{1,160}$/.test(integrationId) || secret.length < 32)
    return null;

  let url: URL;
  try {
    url = new URL(rawOrigin);
  } catch {
    return null;
  }

  const local =
    url.hostname === "localhost" || url.hostname === "127.0.0.1" || url.hostname === "::1";

  if (
    (url.protocol !== "https:" && !(local && url.protocol === "http:")) ||
    url.username ||
    url.password ||
    (url.pathname !== "/" && url.pathname !== "") ||
    url.search ||
    url.hash
  ) {
    return null;
  }

  return {
    origin: url.origin,
    integrationId,
    secret,
  };
}

/**
 * Server-side configuration check only. This does not assert that the upstream
 * TAKATAK service is reachable or that an accepted lead can be persisted.
 */
export function isR2FIntegrationConfigured(): boolean {
  return readConfig() !== null;
}

export type SubmitR2FResult =
  | { ok: true; reference: string; duplicate: boolean }
  | {
      ok: false;
      code:
        | "not_configured"
        | "invalid_response"
        | "rejected"
        | "conflict"
        | "rate_limited"
        | "temporarily_unavailable";
      retryable: boolean;
    };

export async function sendR2FLeadToTakatak(input: R2FSubmission): Promise<SubmitR2FResult> {
  const config = readConfig();
  if (!config) {
    return { ok: false, code: "not_configured", retryable: false };
  }

  const payload = {
    version: 1 as const,
    ...input,
  };
  const rawBody = JSON.stringify(payload);
  const timestamp = String(Math.floor(Date.now() / 1000));
  const signature = createHmac("sha256", config.secret)
    .update(`${timestamp}.${input.requestId}.${rawBody}`, "utf8")
    .digest("hex");

  let response: Response;
  try {
    response = await fetch(new URL(PATH, config.origin), {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "x-integration-id": config.integrationId,
        "x-event-id": input.requestId,
        "x-timestamp": timestamp,
        "x-signature": `sha256=${signature}`,
      },
      body: rawBody,
      signal: AbortSignal.timeout(10_000),
      cache: "no-store",
      // Never forward signed customer PII or authentication headers to redirect targets.
      redirect: "error",
    });
  } catch {
    // Error messages from fetch may include upstream URLs or proxy credentials.
    console.error("[r2f-takatak] transport failed");
    return {
      ok: false,
      code: "temporarily_unavailable",
      retryable: true,
    };
  }

  if (response.ok) {
    const body = (await response.json().catch(() => null)) as {
      accepted?: unknown;
      reference?: unknown;
      duplicate?: unknown;
    } | null;
    if (
      body?.accepted === true &&
      typeof body.reference === "string" &&
      /^[A-Z0-9]{8,50}$/.test(body.reference)
    ) {
      return {
        ok: true,
        reference: body.reference,
        duplicate: body.duplicate === true,
      };
    }
    return { ok: false, code: "invalid_response", retryable: true };
  }

  if (response.status === 409) {
    return { ok: false, code: "conflict", retryable: false };
  }
  if (response.status === 429) {
    return { ok: false, code: "rate_limited", retryable: true };
  }
  if (response.status >= 500) {
    return {
      ok: false,
      code: "temporarily_unavailable",
      retryable: true,
    };
  }
  return { ok: false, code: "rejected", retryable: false };
}

export type R2FPrivacyJsonValue =
  string | number | boolean | null | R2FPrivacyJsonValue[] | { [key: string]: R2FPrivacyJsonValue };
export type R2FPrivacyTransportResult =
  | { ok: true; data: { [key: string]: R2FPrivacyJsonValue } }
  | {
      ok: false;
      code:
        | "not_configured"
        | "invalid_response"
        | "rejected"
        | "rate_limited"
        | "temporarily_unavailable";
      retryable: boolean;
    };

const PRIVACY_RECORD_FIELDS = [
  "id",
  "name",
  "email",
  "phone",
  "message",
  "status",
  "priority",
  "valueCents",
  "currency",
  "metadata",
  "createdAt",
  "updatedAt",
];

/** Signed server-to-server privacy API call; the browser never receives the integration secret. */
export async function sendR2FPrivacyRequestToTakatak(
  input: Record<string, unknown>,
): Promise<R2FPrivacyTransportResult> {
  const config = readConfig();
  if (!config) return { ok: false, code: "not_configured", retryable: false };
  const requestId = typeof input["requestId"] === "string" ? input["requestId"] : "";
  if (!/^[A-Za-z0-9._:-]{8,160}$/.test(requestId)) {
    return { ok: false, code: "rejected", retryable: false };
  }
  if (input["operation"] !== "request_code" && input["operation"] !== "submit_request") {
    return { ok: false, code: "invalid_response", retryable: false };
  }
  const rawBody = JSON.stringify(input);
  const timestamp = String(Math.floor(Date.now() / 1000));
  const signature = createHmac("sha256", config.secret)
    .update(`${timestamp}.${requestId}.${rawBody}`, "utf8")
    .digest("hex");
  let response: Response;
  try {
    response = await fetch(new URL("/api/v1/integrations/r2f/privacy", config.origin), {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "x-integration-id": config.integrationId,
        "x-event-id": requestId,
        "x-timestamp": timestamp,
        "x-signature": `sha256=${signature}`,
      },
      body: rawBody,
      signal: AbortSignal.timeout(8_000),
      cache: "no-store",
      redirect: "error",
    });
  } catch {
    console.error("[r2f-privacy] master transport failed");
    return { ok: false, code: "temporarily_unavailable", retryable: true };
  }
  const body = (await response.json().catch(() => null)) as unknown;
  const isJsonObject = (value: unknown): value is { [key: string]: R2FPrivacyJsonValue } =>
    value !== null && typeof value === "object" && !Array.isArray(value);
  if (!response.ok) {
    if (response.status === 429) return { ok: false, code: "rate_limited", retryable: true };
    if (response.status >= 500)
      return { ok: false, code: "temporarily_unavailable", retryable: true };
    return { ok: false, code: "rejected", retryable: false };
  }
  if (!isJsonObject(body) || body["ok"] !== true)
    return { ok: false, code: "invalid_response", retryable: true };
  // Only expose the operation-specific acknowledgement, never arbitrary upstream PII.
  if (input["operation"] === "request_code") {
    const challengeId = body["challengeId"];
    const expires = body["expiresInSeconds"];
    if (
      typeof challengeId !== "string" ||
      !/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(challengeId) ||
      (expires !== undefined &&
        (typeof expires !== "number" || !Number.isSafeInteger(expires) || expires < 0)) ||
      (body["duplicate"] !== undefined && typeof body["duplicate"] !== "boolean")
    ) {
      return { ok: false, code: "invalid_response", retryable: true };
    }
    return {
      ok: true,
      data: {
        ok: true,
        challengeId,
        ...(typeof expires === "number" ? { expiresInSeconds: expires } : {}),
        duplicate: body["duplicate"] === true,
      },
    };
  }
  if (input["operation"] === "submit_request") {
    // Contract: takatak-v1 src/app/api/v1/integrations/r2f/privacy/route.ts.
    const reference = body["reference"];
    const status = body["status"];
    if (
      typeof reference !== "string" ||
      !/^[A-Za-z0-9-]{8,80}$/.test(reference) ||
      (status !== "received" && status !== "fulfilled")
    ) {
      return { ok: false, code: "invalid_response", retryable: true };
    }
    const data: { [key: string]: R2FPrivacyJsonValue } = { ok: true, reference, status };
    if (body["requiresManualCompletion"] === true) data["requiresManualCompletion"] = true;
    // The verified requester's own data, returned for a completed access request only.
    if (input["action"] === "access" && status === "fulfilled") {
      const records = body["records"];
      const count = body["resultCount"];
      if (
        !Array.isArray(records) ||
        records.length > 500 ||
        (count !== undefined && count !== records.length) ||
        !records.every(isJsonObject)
      ) {
        return { ok: false, code: "invalid_response", retryable: true };
      }
      data["records"] = records.map((row) =>
        Object.fromEntries(
          PRIVACY_RECORD_FIELDS.filter((key) => key in row).map((key) => [key, row[key]!]),
        ),
      );
    }
    return { ok: true, data };
  }
  return { ok: false, code: "invalid_response", retryable: false };
}
