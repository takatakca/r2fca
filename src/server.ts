import "./lib/error-capture";

import { consumeLastCapturedError, describeError } from "./lib/error-capture";
import { renderErrorPage } from "./lib/error-page";
import { isR2FIntegrationConfigured } from "./lib/takatak/r2f-submit.server";

type ServerEntry = {
  fetch: (request: Request, env: unknown, ctx: unknown) => Promise<Response> | Response;
};

let serverEntryPromise: Promise<ServerEntry> | undefined;

async function getServerEntry(): Promise<ServerEntry> {
  if (!serverEntryPromise) {
    serverEntryPromise = import("@tanstack/react-start/server-entry").then(
      (m) => (m.default ?? m) as ServerEntry,
    );
  }
  return serverEntryPromise;
}

// h3 swallows in-handler throws into a normal 500 Response with body
// {"unhandled":true,"message":"HTTPError"} — try/catch alone never fires for those.
async function normalizeCatastrophicSsrResponse(response: Response): Promise<Response> {
  if (response.status < 500) return response;
  const contentType = response.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) return response;

  const body = await response.clone().text();
  if (!isH3SwallowedErrorBody(body)) return response;

  const captured = consumeLastCapturedError();
  console.error("[r2f-server] SSR handler error", captured == null ? "HTTPError" : describeError(captured));
  return new Response(renderErrorPage(), {
    status: 500,
    headers: { "content-type": "text/html; charset=utf-8" },
  });
}

function isH3SwallowedErrorBody(body: string): boolean {
  try {
    const payload = JSON.parse(body) as { unhandled?: unknown; message?: unknown };
    return payload.unhandled === true && payload.message === "HTTPError";
  } catch {
    return false;
  }
}

export default {
  async fetch(request: Request, env: unknown, ctx: unknown) {
    try {
      // Liveness check for deployment; never expose configuration.
      if (request.method === "GET" && new URL(request.url).pathname === "/health") {
        const revision = process.env["R2F_BUILD_REVISION"] ?? "";
        return Response.json(
          {
            status: "ok",
            service: "r2f",
            ...(/^[a-f0-9]{40}$/.test(revision) ? { revision } : {}),
          },
          { headers: { "cache-control": "no-store" } },
        );
      }
      // Configuration-only readiness: do not leak endpoint identity or secrets.
      // A synthetic master lead is still mandatory to prove end-to-end readiness.
      if (request.method === "GET" && new URL(request.url).pathname === "/health/integration") {
        const configured = isR2FIntegrationConfigured();
        return Response.json(
          { service: "r2f", integration: configured ? "configured" : "unconfigured" },
          { status: configured ? 200 : 503, headers: { "cache-control": "no-store" } },
        );
      }
      const handler = await getServerEntry();
      const response = await handler.fetch(request, env, ctx);
      return await normalizeCatastrophicSsrResponse(response);
    } catch (error) {
      console.error("[r2f-server] request handler error", describeError(error));
      return new Response(renderErrorPage(), {
        status: 500,
        headers: { "content-type": "text/html; charset=utf-8" },
      });
    }
  },
};
