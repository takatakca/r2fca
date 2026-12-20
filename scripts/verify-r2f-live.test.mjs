import { describe, expect, it, vi } from "vitest";
import { auditR2FLive } from "./verify-r2f-live.mjs";

const SHA = "a".repeat(40);
const LIVE = "https://r2f.ca";

function response(status, body) {
  return Response.json(body, { status });
}

describe("R2F LIVE read-only audit", () => {
  it("only performs GET requests to the fixed live health routes", async () => {
    const request = vi.fn(async (url, init) => {
      if (url.endsWith("/health/integration")) {
        return response(200, { service: "r2f", integration: "configured" });
      }
      return response(200, { service: "r2f", status: "ok", revision: SHA });
    });

    const result = await auditR2FLive(SHA, { request });
    expect(result.read_only_checks_passed).toBe(true);
    expect(result.lead_receipt_proven).toBe(false);
    expect(request).toHaveBeenCalledTimes(2);
    const paths = request.mock.calls.map(([url]) => url).sort();
    expect(paths).toEqual([`${LIVE}/health`, `${LIVE}/health/integration`].sort());
    for (const [, init] of request.mock.calls) {
      expect(init.method).toBe("GET");
      expect(init.redirect).toBe("error");
    }
  });

  it("fails closed when the integration is unconfigured", async () => {
    const result = await auditR2FLive(SHA, {
      request: async (url) => url.endsWith("/integration")
        ? response(503, { service: "r2f", integration: "unconfigured" })
        : response(200, { service: "r2f", status: "ok", revision: SHA }),
    });
    expect(result.app_healthy).toBe(true);
    expect(result.configuration_present).toBe(false);
    expect(result.read_only_checks_passed).toBe(false);
  });

  it("never accepts a missing, invalid or old live revision as proof", async () => {
    const request = async (url) => url.endsWith("/integration")
      ? response(200, { service: "r2f", integration: "configured" })
      : response(200, { service: "r2f", status: "ok", revision: "b".repeat(40) });
    const result = await auditR2FLive(SHA, { request });
    expect(result.revision_matches).toBe(false);
    expect(result.read_only_checks_passed).toBe(false);
  });

  it("does not leak unexpected upstream content when a GET fails", async () => {
    const result = await auditR2FLive(SHA, {
      request: async (url) => {
        if (url.endsWith("/integration")) throw new Error("secret=test");
        return response(200, { service: "r2f", status: "ok", revision: SHA, secret: "private" });
      },
    });
    expect(result.read_only_checks_passed).toBe(false);
    expect(result.integration_http_status).toBe(null);
    expect(result.integration_error).toBe("network");
    expect(JSON.stringify(result)).not.toMatch(/secret|private/);
  });

  it("does not certify JSON-shaped text from a non-JSON HTTP 200 response", async () => {
    const result = await auditR2FLive(SHA, {
      request: async (url) => url.endsWith("/integration")
        ? response(200, { service: "r2f", integration: "configured" })
        : new Response(JSON.stringify({ service: "r2f", status: "ok", revision: SHA }), {
          headers: { "content-type": "text/plain; charset=utf-8" },
        }),
    });
    expect(result.health_http_status).toBe(200);
    expect(result.health_error).toBe("invalid_response");
    expect(result.app_healthy).toBe(false);
    expect(result.read_only_checks_passed).toBe(false);
  });

  it("cancels an oversized response without retaining any upstream content", async () => {
    const cancel = vi.fn();
    const stream = new ReadableStream({
      start(controller) {
        controller.enqueue(new TextEncoder().encode(JSON.stringify({
          service: "r2f",
          status: "ok",
          revision: SHA,
          privateDiagnostic: "synthetic".repeat(1024),
        })));
      },
      cancel,
    });
    const result = await auditR2FLive(SHA, {
      request: async (url) => url.endsWith("/integration")
        ? response(200, { service: "r2f", integration: "configured" })
        : new Response(stream, { headers: { "content-type": "application/json" } }),
    });
    expect(cancel).toHaveBeenCalledTimes(1);
    expect(result.health_http_status).toBe(200);
    expect(result.read_only_checks_passed).toBe(false);
    expect(JSON.stringify(result)).not.toContain("privateDiagnostic");
  });

  it("separates gateway HTTP failures from timeouts before headers", async () => {
    const result = await auditR2FLive(SHA, {
      request: async (url) => {
        if (url.endsWith("/integration")) throw new DOMException("private", "TimeoutError");
        return new Response("private", { status: 503 });
      },
    });
    expect(result.health_http_status).toBe(503);
    expect(result.health_error).toBe("http");
    expect(result.integration_http_status).toBeNull();
    expect(result.integration_error).toBe("timeout");
    expect(JSON.stringify(result)).not.toContain("private");
  });

  it("preserves the status when a JSON stream times out after headers", async () => {
    const result = await auditR2FLive(SHA, {
      request: async () => new Response(new ReadableStream({
        start(controller) { controller.error(new DOMException("private", "TimeoutError")); },
      }), { headers: { "content-type": "application/json" } }),
    });
    expect(result.health_http_status).toBe(200);
    expect(result.health_error).toBe("timeout");
    expect(result.read_only_checks_passed).toBe(false);
    expect(JSON.stringify(result)).not.toContain("private");
  });

  it("rejects missing or malformed expected SHA before any HTTP call", async () => {
    const request = vi.fn();
    await expect(auditR2FLive("main", { request })).rejects.toThrow("40-character");
    await expect(auditR2FLive([SHA], { request })).rejects.toThrow("40-character");
    expect(request).not.toHaveBeenCalled();
  });
});
