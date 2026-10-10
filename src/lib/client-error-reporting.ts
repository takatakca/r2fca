export function reportClientError(
  error: unknown,
  context: Record<string, unknown> = {},
) {
  if (typeof window === "undefined") return;

  const normalized =
    error instanceof Response
      ? {
          type: "Response",
          status: error.status,
          url: error.url || window.location.href,
        }
      : error instanceof Error
        ? {
            type: error.name,
            message: error.message,
            stack: error.stack,
          }
        : {
            type: typeof error,
            message: String(error),
          };

  console.error("[r2f-client-error]", {
    route: window.location.pathname,
    ...context,
    error: normalized,
  });
}
