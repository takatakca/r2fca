import { afterEach, describe, expect, it, vi } from "vitest";

afterEach(() => vi.unstubAllEnvs());
import server from "../server";

describe("deployment health endpoint", () => {
  it("returns a liveness response without server secrets", async () => {
    vi.stubEnv("R2F_BUILD_REVISION", "not-a-commit");
    const response = await server.fetch(
      new Request("http://localhost:3000/health"),
      {},
      {},
    );

    expect(response.status).toBe(200);
    expect(response.headers.get("cache-control")).toBe("no-store");
    expect(await response.json()).toEqual({
      status: "ok",
      service: "r2f",
    });
  });
  it("exposes a full build commit for release verification", async () => {
    const revision = "2537dd6a930cd42a0667018ebb467166d9fe5067";
    vi.stubEnv("R2F_BUILD_REVISION", revision);
    const response = await server.fetch(new Request("http://localhost/health"), {}, {});
    expect(await response.json()).toEqual({ status: "ok", service: "r2f", revision });
  });

  it("reports no TAKATAK configuration without exposing secrets", async () => {
    vi.stubEnv("TAKATAK_R2F_API_ORIGIN", "");
    vi.stubEnv("TAKATAK_R2F_INTEGRATION_ID", "");
    vi.stubEnv("TAKATAK_R2F_INTAKE_SECRET", "");

    const response = await server.fetch(
      new Request("http://localhost:3000/health/integration"), {}, {},
    );
    expect(response.status).toBe(503);
    expect(response.headers.get("cache-control")).toBe("no-store");
    expect(await response.json()).toEqual({
      service: "r2f",
      integration: "unconfigured",
    });
  });

  it("distinguishes configured environment from a verified live integration", async () => {
    vi.stubEnv("TAKATAK_R2F_API_ORIGIN", "https://takatak.ca");
    vi.stubEnv("TAKATAK_R2F_INTEGRATION_ID", "r2f-production");
    vi.stubEnv("TAKATAK_R2F_INTAKE_SECRET", "test-secret-very-long-at-least-32-characters");
    const response = await server.fetch(
      new Request("http://localhost:3000/health/integration"), {}, {},
    );
    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({
      service: "r2f",
      integration: "configured",
    });
  });

});
