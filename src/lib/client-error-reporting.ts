/**
 * Browser-side operational signals must not capture project descriptions,
 * email addresses, external URLs, stack traces or third-party response bodies.
 * This intentionally reports diagnostics without visitor-provided content.
 */
export function reportClientError(
  error: unknown,
  context: Record<string, unknown> = {},
) {
  if (typeof window === "undefined") return;

  const normalized =
    error instanceof Response
      ? { type: "Response", status: error.status }
      : error instanceof Error
        ? { type: error.name || "Error" }
        : { type: typeof error };

  const boundary =
    typeof context["boundary"] === "string" &&
    /^[a-z0-9_:-]{1,64}$/i.test(context["boundary"])
      ? context["boundary"]
      : "unknown";

  console.error("[r2f-client-error]", {
    route: window.location.pathname,
    boundary,
    error: normalized,
  });
}
