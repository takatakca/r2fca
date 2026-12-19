import { QueryClient } from "@tanstack/react-query";
import { createMemoryHistory, createRouter, RouterProvider } from "@tanstack/react-router";
import { cleanup, render, screen } from "@testing-library/react";
import { beforeEach, afterEach, describe, expect, it, vi } from "vitest";

import { routeTree } from "@/routeTree.gen";

import { getR2FIntakeAvailability } from "@/lib/takatak/r2f-submit.functions";
import { PHONE_HREF } from "@/lib/data";

vi.mock("@/lib/takatak/r2f-submit.functions", () => ({
  getR2FIntakeAvailability: vi.fn(),
  submitR2FLead: vi.fn(),
}));

async function renderAt(path: string) {
  const queryClient = new QueryClient();
  const router = createRouter({
    routeTree,
    context: { queryClient },
    history: createMemoryHistory({ initialEntries: [path] }),
  });

  await router.load();
  return render(<RouterProvider router={router} />);
}

beforeEach(() => {
  localStorage.clear();
  document.documentElement.lang = "fr";
  vi.spyOn(navigator, "language", "get").mockReturnValue("fr-CA");
});

afterEach(() => {
  cleanup();
  localStorage.clear();
  document.documentElement.lang = "fr";
  vi.restoreAllMocks();
});

describe("App routing", () => {
  it("renders the index route", async () => {
    const { container } = await renderAt("/");
    expect(container.firstChild).not.toBeNull();
  });

  it("renders the not-found route", async () => {
    vi.spyOn(console, "warn").mockImplementation(() => undefined);
    const { container } = await renderAt("/this-route-does-not-exist");
    expect(container.firstChild).not.toBeNull();
  });
});

describe("Request intake availability", () => {
  it("offers the R2F phone before collecting data when intake is unavailable", async () => {
    vi.mocked(getR2FIntakeAvailability).mockResolvedValue(false);
    await renderAt("/demande");
    expect(screen.getByRole("link", { name: /Appeler au/ })).toHaveAttribute("href", PHONE_HREF);
    expect(screen.queryByRole("button", { name: "Continuer" })).toBeNull();
  });

  it("opens the first form step when intake is configured", async () => {
    vi.mocked(getR2FIntakeAvailability).mockResolvedValue(true);
    await renderAt("/demande");
    expect(screen.getByRole("button", { name: "J'ai un problème" })).toBeInTheDocument();
  });
});
