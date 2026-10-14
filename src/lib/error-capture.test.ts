import { describe, expect, it } from "vitest";
import { describeError } from "./error-capture";

describe("R2F safe server error reporting", () => {
  it("omits personal information, exception messages and stack traces", () => {
    const error = new Error("name Marie Tremblay, phone 514-555-0101");
    error.stack = "Error: name Marie Tremblay at /demande?email=private@example.ca";
    Object.assign(error, { status: 502, cause: new Error("secret API token") });

    expect(describeError(error)).toBe("Error (status 502)");
    expect(describeError(error)).not.toContain("Marie");
    expect(describeError(error)).not.toContain("example.ca");
    expect(describeError(error)).not.toContain("secret API token");
  });

  it("does not serialize arbitrary objects or strings into request logs", () => {
    expect(describeError({ email: "sensitive@example.ca" })).toBe("object");
    expect(describeError("Private customer description")).toBe("string");
  });

  it("rejects unsafe error class names and invalid status values", () => {
    const error = new Error("anything");
    error.name = "secret#token:abc";
    Object.assign(error, { statusCode: 900 });
    expect(describeError(error)).toBe("Error");
  });
});
