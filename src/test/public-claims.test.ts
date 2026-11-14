import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

function source(path: string) {
  return readFileSync(resolve(process.cwd(), "src", path), "utf8");
}

describe("R2F truthful customer journeys", () => {
  it("does not claim unverified 24-hour phone availability", () => {
    const paths = [
      "routes/contact.tsx",
      "routes/index.tsx",
      "components/Footer.tsx",
    ];
    for (const path of paths) {
      expect(source(path), path).not.toContain("Ouvert 24 heures");
    }
  });

  it("preserves the selected city and plumbing service instead of redirecting every area to Montréal", () => {
    const plumbing = source("routes/services/plomberie.tsx");
    expect(plumbing).toContain('to="/demande"');
    expect(plumbing).toContain("rememberContextualRequestDraft");
    expect(plumbing).toContain("service: \"Plomberie\", city: c");
    expect(plumbing).not.toContain('to="/plombier-montreal"');
  });

  it("does not claim a local receipt proves professional matching or case status", () => {
    const confirmation = source("routes/confirmation.tsx");
    expect(confirmation).toContain("recorded_locally");
    expect(confirmation).toContain("ne constitue pas un accès au dossier");
    expect(confirmation).not.toContain("Nous analysons votre besoin et nous vous recontactons");
  });

  it("does not present future automated matching as already activated", () => {
    const professional = source("routes/professionnels.tsx");
    expect(professional).toContain("pas encore activées");
    const montreal = source("routes/plombier-montreal.tsx");
    expect(montreal).toContain("mise en relation");
    expect(montreal).toContain("ne sont pas encore activés");
  });
});
