import { afterEach, describe, expect, it, vi } from "vitest";

import { sendR2FPrivacyRequestToTakatak } from "./r2f-submit.server";

const CHALLENGE = "3f2504e0-4f89-41d3-9a0c-0305e82c3301";

function upstream(body: unknown, status = 200) {
  process.env["TAKATAK_R2F_API_ORIGIN"] = "https://takatak.example.test";
  process.env["TAKATAK_R2F_INTEGRATION_ID"] = "r2f-test";
  process.env["TAKATAK_R2F_INTAKE_SECRET"] = "r2f-test-secret-32-characters-minimum-value";
  vi.stubGlobal(
    "fetch",
    vi.fn(async () => new Response(JSON.stringify(body), { status })),
  );
}

const send = (operation: string) =>
  sendR2FPrivacyRequestToTakatak({ operation, requestId: "r2f-privacy-0001" });

afterEach(() => {
  delete process.env["TAKATAK_R2F_API_ORIGIN"];
  delete process.env["TAKATAK_R2F_INTEGRATION_ID"];
  delete process.env["TAKATAK_R2F_INTAKE_SECRET"];
  vi.unstubAllGlobals();
});

describe("privacy acknowledgement isolation", () => {
  it("drops unexpected upstream fields from a code request", async () => {
    upstream({
      ok: true,
      challengeId: CHALLENGE,
      expiresInSeconds: 600,
      email: "a@b.test",
      code: "123456",
    });
    expect(await send("request_code")).toEqual({
      ok: true,
      data: { ok: true, challengeId: CHALLENGE, expiresInSeconds: 600, duplicate: false },
    });
  });

  it("drops unexpected upstream fields from a submission", async () => {
    upstream({
      ok: true,
      reference: "R2F-ABC12345",
      status: "received",
      records: [{ phone: "x" }],
    });
    expect(await send("submit_request")).toEqual({
      ok: true,
      data: { ok: true, reference: "R2F-ABC12345", status: "received" },
    });
  });

  it.each([
    ["request_code", { ok: true }],
    ["request_code", { ok: true, challengeId: "not-a-uuid" }],
    ["request_code", { ok: true, challengeId: CHALLENGE, expiresInSeconds: -1 }],
    ["request_code", { ok: true, challengeId: CHALLENGE, duplicate: "yes" }],
    ["submit_request", { ok: true, reference: "short", status: "received" }],
    ["submit_request", { ok: true, reference: "R2F-ABC12345", status: "queued" }],
    ["unknown_operation", { ok: true }],
  ])("rejects a malformed %s acknowledgement %j", async (operation, body) => {
    upstream(body);
    expect(await send(operation)).toMatchObject({ ok: false, code: "invalid_response" });
  });
});
