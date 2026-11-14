import { afterEach, describe, expect, it, vi } from "vitest";
import { reportClientError } from "./client-error-reporting";

afterEach(() => {
  vi.restoreAllMocks();
  window.history.replaceState({}, "", "/");
});

describe("R2F privacy-conscious client diagnostics", () => {
  it("does not log exception bodies, personal details or stack traces", () => {
    const spy = vi.spyOn(console, "error").mockImplementation(() => undefined);
    window.history.replaceState({}, "", "/demande?email=marie%40example.ca");
    const error = new Error("contact marie@example.ca; address 123 rue Test");
    reportClientError(error, {
      boundary: "tanstack_root_error_component",
      email: "marie@example.ca",
      description: "Le sous-sol est inondé",
    });
    expect(spy).toHaveBeenCalledTimes(1);
    expect(spy).toHaveBeenCalledWith("[r2f-client-error]", {
      route: "/demande",
      boundary: "tanstack_root_error_component",
      error: { type: "Error" },
    });
    expect(JSON.stringify(spy.mock.calls)).not.toContain("marie@example.ca");
    expect(JSON.stringify(spy.mock.calls)).not.toContain("Le sous-sol");
    expect(JSON.stringify(spy.mock.calls)).not.toContain("123 rue");
  });

  it("reports an error status without leaking the upstream URL", () => {
    const spy = vi.spyOn(console, "error").mockImplementation(() => undefined);
    reportClientError(new Response("customer record", { status: 502 }), {
      boundary: "invalid value containing PII",
    });
    expect(spy).toHaveBeenCalledWith("[r2f-client-error]", {
      route: "/",
      boundary: "unknown",
      error: { type: "Response", status: 502 },
    });
  });
});
