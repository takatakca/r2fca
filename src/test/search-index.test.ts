import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

const root = process.cwd();
const sitemap = readFileSync(resolve(root, "public/sitemap.xml"), "utf8");
const robots = readFileSync(resolve(root, "public/robots.txt"), "utf8");

describe("R2F public search index", () => {
  it("publishes only implemented public page locations", () => {
    expect(sitemap).toMatch(/<urlset xmlns="http:\/\/www\.sitemaps\.org\/schemas\/sitemap\/0\.9">/);
    const locations = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((value) => value[1]);
    expect(locations).toEqual([
      "https://r2f.ca/",
      "https://r2f.ca/services",
      "https://r2f.ca/services/plomberie",
      "https://r2f.ca/demande",
      "https://r2f.ca/a-propos",
      "https://r2f.ca/conseils",
      "https://r2f.ca/contact",
      "https://r2f.ca/professionnels",
      "https://r2f.ca/plombier-montreal",
      "https://r2f.ca/problemes/fuite-eau",
    ]);
    expect(locations).not.toContain("https://r2f.ca/confirmation");
    expect(locations).not.toContain("https://r2f.ca/connexion");
  });

  it("advertises the sitemap in robots.txt", () => {
    expect(robots).toContain("Sitemap: https://r2f.ca/sitemap.xml");
  });
});
