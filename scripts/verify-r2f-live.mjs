/**
 * LIVE-only read-only R2F audit.
 * No customer records, synthetic leads, payment operations or POST requests.
 * A passing health probe does NOT prove an accepted lead in TAKATAK.
 *
 * Usage: npm run verify:live:readonly -- <40-character expected main SHA>
 * Agent: ChatGPT (GPT-6), 2026-12-06.
 */
import { pathToFileURL } from "node:url";

const LIVE_URL = "https://r2f.ca";
const SHA_RE = /^[a-f0-9]{40}$/;

const MAX_HEALTH_BYTES = 8 * 1024;

async function readHealthJson(response) {
  const reader = response.body?.getReader();
  if (!reader) return null;

  try {
    const contentType = response.headers.get("content-type") ?? "";
    if (!/^application\/json(?:\s*;|$)/i.test(contentType.trim())) return null;

    const decoder = new TextDecoder("utf-8", { fatal: true });
    let size = 0;
    let text = "";
    for (;;) {
      const { done, value } = await reader.read();
      if (done) return JSON.parse(text + decoder.decode());
      size += value.byteLength;
      if (size > MAX_HEALTH_BYTES) return null;
      text += decoder.decode(value, { stream: true });
    }
  } catch (error) {
    if (error?.name === "TimeoutError") throw error;
    return null;
  } finally {
    await reader.cancel().catch(() => {});
    reader.releaseLock();
  }
}

async function readStatus(path, request) {
  const signal = AbortSignal.timeout(8000);
  let status = null;
  try {
    const response = await request(`${LIVE_URL}${path}`, {
      method: "GET",
      redirect: "error",
      cache: "no-store",
      signal,
    });
    status = response.status;
    const body = await readHealthJson(response);
    // Never return upstream bodies: they could contain unanticipated private data.
    const error = status !== 200 ? "http" : body === null ? "invalid_response" : null;
    return { http_status: status, body, error };
  } catch (error) {
    const timedOut = signal.aborted || error?.name === "TimeoutError";
    return { http_status: status, body: null, error: timedOut ? "timeout" : "network" };
  }
}

export async function auditR2FLive(expectedSha, { request = fetch } = {}) {
  if (typeof expectedSha !== "string" || !SHA_RE.test(expectedSha)) {
    throw new TypeError("A full 40-character lowercase Git SHA is required.");
  }

  // Fixed official production hostname and exactly two GET operations.
  const [health, integration] = await Promise.all([
    readStatus("/health", request),
    readStatus("/health/integration", request),
  ]);

  const servedRevision = health.body &&
    typeof health.body.revision === "string" &&
    SHA_RE.test(health.body.revision)
      ? health.body.revision
      : null;

  const appHealthy =
    health.http_status === 200 &&
    health.body?.service === "r2f" &&
    health.body?.status === "ok";

  const configurationPresent =
    integration.http_status === 200 &&
    integration.body?.service === "r2f" &&
    integration.body?.integration === "configured";

  const revisionMatches = servedRevision === expectedSha;

  return {
    target: LIVE_URL,
    expected_revision: expectedSha,
    served_revision: servedRevision,
    health_http_status: health.http_status,
    integration_http_status: integration.http_status,
    health_error: health.error,
    integration_error: integration.error,
    app_healthy: appHealthy,
    configuration_present: configurationPresent,
    revision_matches: revisionMatches,
    read_only_checks_passed: appHealthy && configurationPresent && revisionMatches,
    lead_receipt_proven: false,
    note: "Two GET-only checks. Intake delivery, tenant authorization and rollback remain unverified.",
  };
}

if (process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url) {
  try {
    const result = await auditR2FLive(process.argv[2] ?? "");
    process.stdout.write(`${JSON.stringify(result, null, 2)}\n`);
    if (!result.read_only_checks_passed) process.exitCode = 1;
  } catch {
    process.stderr.write(
      "LIVE read-only audit could not start. Supply the exact 40-character main SHA. No POST was sent.\n",
    );
    process.exitCode = 2;
  }
}
