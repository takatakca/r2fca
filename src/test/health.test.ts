import { describe, expect, it } from "vitest";
import server from "../server";

describe("deployment health endpoint", () => {
  it("returns a liveness response without server secrets", async () => {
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
});
