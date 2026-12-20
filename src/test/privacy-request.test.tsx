import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import type { ReactNode } from "react";
import { afterEach, expect, it, vi } from "vitest";

import { sendR2FPrivacyRequestToTakatak } from "@/lib/takatak/r2f-submit.server";
import { Route } from "@/routes/confidentialite";

vi.mock("@tanstack/react-router", () => ({
  createFileRoute: () => (options: unknown) => ({ options }),
  Link: ({ to, children }: { to: string; children: ReactNode }) => <a href={to}>{children}</a>,
}));
vi.mock("@tanstack/react-start", () => ({
  createServerFn: () => ({
    validator() { return this; },
    handler: (callback: (...args: never[]) => unknown) => callback,
  }),
}));
vi.mock("@/components/Header", () => ({ Header: () => null }));
vi.mock("@/components/Footer", () => ({ Footer: () => null }));
vi.mock("@/lib/takatak/r2f-submit.server", () => ({
  sendR2FPrivacyRequestToTakatak: vi.fn(),
}));

afterEach(() => {
  cleanup();
  vi.clearAllMocks();
  document.documentElement.lang = "fr";
});

it("opens verification using the server function request ID and keeps it on retry", async () => {
  document.documentElement.lang = "fr";
  const challengeId = "53b11eb3-27a5-4bc2-8242-cb6844b3fee6";
  const email = "person@example.invalid";
  const transport = vi.mocked(sendR2FPrivacyRequestToTakatak);
  transport
    .mockResolvedValueOnce({
      ok: true,
      data: { ok: true, challengeId, expiresInSeconds: 300, duplicate: false },
    })
    .mockResolvedValueOnce({ ok: false, code: "temporarily_unavailable", retryable: true })
    .mockResolvedValueOnce({
      ok: true,
      data: { ok: true, reference: "R2F-SYNTHETIC", status: "received" },
    });

  const PrivacyRequestPage = Route.options.component!;
  render(<PrivacyRequestPage />);
  fireEvent.change(screen.getByLabelText("Adresse courriel associée à votre demande"), {
    target: { value: email },
  });
  fireEvent.click(screen.getByRole("button", { name: "Envoyer un code de vérification" }));

  const code = await screen.findByLabelText("Code à six chiffres");
  expect(transport).toHaveBeenNthCalledWith(1, {
    operation: "request_code", requestId: expect.any(String), email, language: "fr",
  });
  const requestId = transport.mock.calls[0]![0]["requestId"];
  fireEvent.change(code, { target: { value: "123456" } });
  fireEvent.click(screen.getByRole("button", { name: "Envoyer ma demande" }));
  await screen.findByRole("alert");
  fireEvent.click(screen.getByRole("button", { name: "Envoyer ma demande" }));

  expect(await screen.findByText("R2F-SYNTHETIC")).toBeTruthy();
  const expected = {
    operation: "submit_request",
    email,
    language: "fr",
    requestId,
    challengeId,
    code: "123456",
    action: "access",
    details: null,
  };
  expect(transport).toHaveBeenNthCalledWith(2, expected);
  expect(transport).toHaveBeenNthCalledWith(3, expected);
});
