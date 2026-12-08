import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import type { ReactNode } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { HelpBubble } from "./HelpBubble";

vi.mock("@tanstack/react-router", () => ({
  Link: ({ to, children, ...props }: { to: string; children: ReactNode; [key: string]: unknown }) =>
    <a href={to} {...props}>{children}</a>,
}));

afterEach(() => {
  cleanup();
  document.documentElement.lang = "fr";
});

describe("R2F floating help bubble", () => {
  it.each([
    ["fr", "Besoin d'aide?"],
    ["en", "Need help?"],
    ["es", "¿Necesita ayuda?"],
  ] as const)("uses the visitor language %s", (language, label) => {
    document.documentElement.lang = language;
    render(<HelpBubble />);
    expect(screen.getByRole("button", { name: label })).toBeTruthy();
  });

  it("opens contact actions above the bottom safe area", () => {
    render(<HelpBubble />);
    const button = screen.getByRole("button", { name: "Besoin d'aide?" });
    expect(button.closest("div.fixed")?.className).toContain("bottom-20");
    fireEvent.click(button);
    expect(screen.getByRole("heading", { name: "Comment pouvons-nous vous aider?" })).toBeTruthy();
    expect(screen.getByRole("link", { name: "Nous contacter" }).getAttribute("href")).toBe("/contact");
    fireEvent.click(screen.getAllByRole("button", { name: "Fermer l'aide" })[0]!);
    expect(screen.queryByRole("heading", { name: "Comment pouvons-nous vous aider?" })).toBeNull();
  });
});
