import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { ReactNode } from "react";
import { Header } from "./Header";

vi.mock("@tanstack/react-router", async () => {
  const { createElement } = await import("react");
  return {
    Link: ({
      to,
      children,
      ...props
    }: {
      to: string;
      children?: ReactNode;
      onClick?: () => void;
      className?: string;
      "aria-label"?: string;
    }) => createElement("a", { href: to, ...props }, children),
  };
});

beforeEach(() => {
  localStorage.clear();
  vi.spyOn(navigator, "language", "get").mockReturnValue("fr-CA");
});
afterEach(() => {
  cleanup();
  localStorage.clear();
  vi.restoreAllMocks();
});

describe("R2F mobile navigation accessibility", () => {
  it("uses browser language and persists explicit selection", () => {
    vi.spyOn(navigator, "language", "get").mockReturnValue("en-CA");
    const first = render(<Header />);
    expect(screen.getByRole("button", { name: "Open menu" })).toBeInTheDocument();
    fireEvent.change(screen.getByRole("combobox"), { target: { value: "es" } });
    expect(screen.getByRole("button", { name: "Abrir menú" })).toBeInTheDocument();
    expect(localStorage.getItem("r2f-language")).toBe("es");
    first.unmount();
    render(<Header />);
    expect(screen.getByRole("button", { name: "Abrir menú" })).toBeInTheDocument();
  });
  it("exposes expanded state and returns focus to the trigger after Escape", () => {
    render(<Header />);
    const open = screen.getByRole("button", { name: "Ouvrir le menu" });
    expect(open).toHaveAttribute("aria-expanded", "false");
    expect(open).toHaveAttribute("aria-controls", "r2f-mobile-menu");
    expect(screen.queryByRole("navigation", { name: "Menu mobile" })).not.toBeInTheDocument();

    fireEvent.click(open);
    const close = screen.getByRole("button", { name: "Fermer le menu" });
    const menu = screen.getByRole("navigation", { name: "Menu mobile" });
    expect(menu).toHaveAttribute("id", open.getAttribute("aria-controls"));
    expect(close).toHaveAttribute("aria-expanded", "true");
    expect(menu).not.toHaveAttribute("hidden");
    expect(menu).toBeVisible();

    const firstLink = within(menu).getByRole("link", { name: "Services" });
    firstLink.focus();
    expect(firstLink).toHaveFocus();
    fireEvent.keyDown(firstLink, { key: "Escape" });
    expect(screen.getByRole("button", { name: "Ouvrir le menu" })).toHaveFocus();
    expect(open).toHaveAttribute("aria-expanded", "false");
    expect(menu).toHaveAttribute("hidden");
    expect(menu).not.toBeVisible();
    expect(screen.queryByRole("navigation", { name: "Menu mobile" })).not.toBeInTheDocument();
  });

  it("closes the menu when a mobile navigation link is selected", () => {
    render(<Header />);
    fireEvent.click(screen.getByRole("button", { name: "Ouvrir le menu" }));
    const menu = screen.getByRole("navigation", { name: "Menu mobile" });
    fireEvent.click(within(menu).getByRole("link", { name: "Conseils" }));
    expect(menu).toHaveAttribute("hidden");
    expect(screen.getByRole("button", { name: "Ouvrir le menu" })).toHaveAttribute("aria-expanded", "false");
  });
});
