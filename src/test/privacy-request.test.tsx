import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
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

it("blocks restart while a privacy decision is pending and unlocks it after failure", async () => {
  document.documentElement.lang = "fr";
  const transport = vi.mocked(sendR2FPrivacyRequestToTakatak);
  type Reply = Awaited<ReturnType<typeof sendR2FPrivacyRequestToTakatak>>;
  let completeRequest!: (reply: Reply) => void;
  const pending = new Promise<Reply>(resolve => { completeRequest = resolve; });
  transport
    .mockResolvedValueOnce({
      ok: true,
      data: { ok: true, challengeId: "53b11eb3-27a5-4bc2-8242-cb6844b3fee6" },
    })
    .mockReturnValueOnce(pending);

  const PrivacyRequestPage = Route.options.component!;
  render(<PrivacyRequestPage />);
  fireEvent.change(screen.getByLabelText("Adresse courriel associée à votre demande"), {
    target: { value: "person@example.invalid" },
  });
  fireEvent.click(screen.getByRole("button", { name: "Envoyer un code de vérification" }));

  const code = await screen.findByLabelText<HTMLInputElement>("Code à six chiffres");
  fireEvent.change(code, { target: { value: "123456" } });
  fireEvent.click(screen.getByRole("button", { name: "Envoyer ma demande" }));

  const restart = screen.getByRole<HTMLButtonElement>("button", {
    name: "Changer d'adresse ou demander un nouveau code",
  });
  expect(restart.disabled).toBe(true);
  expect(code.disabled).toBe(true);
  expect(screen.getByLabelText<HTMLSelectElement>("Votre demande").disabled).toBe(true);
  await act(async () => { restart.click(); });
  expect(screen.queryByLabelText("Code à six chiffres")).toBe(code);

  await act(async () => {
    completeRequest({ ok: false, code: "temporarily_unavailable", retryable: true });
  });
  expect(screen.getByRole("alert")).toBeTruthy();
  expect(restart.disabled).toBe(false);
  await act(async () => { restart.click(); });
  expect(screen.queryByLabelText("Code à six chiffres")).toBeNull();
});

it.each(["access", "deletion", "consent_withdrawal", "rectification"] as const)(
  "submits only visible details for %s",
  async (action) => {
    const transport = vi.mocked(sendR2FPrivacyRequestToTakatak);
    transport
      .mockResolvedValueOnce({
        ok: true,
        data: { ok: true, challengeId: "53b11eb3-27a5-4bc2-8242-cb6844b3fee6" },
      })
      .mockResolvedValueOnce({
        ok: true,
        data: { ok: true, reference: "R2F-SYNTHETIC", status: "received" },
      });

    const PrivacyRequestPage = Route.options.component!;
    render(<PrivacyRequestPage />);
    fireEvent.change(screen.getByLabelText("Adresse courriel associée à votre demande"), {
      target: { value: "person@example.invalid" },
    });
    fireEvent.click(screen.getByRole("button", { name: "Envoyer un code de vérification" }));
    fireEvent.change(await screen.findByLabelText("Code à six chiffres"), {
      target: { value: "123456" },
    });

    const choice = screen.getByLabelText("Votre demande");
    const detailsLabel = "Précisions (obligatoires pour une rectification)";
    const draft = "Précision fictive pour la rectification";
    fireEvent.change(choice, { target: { value: "rectification" } });
    fireEvent.change(screen.getByLabelText(detailsLabel), { target: { value: draft } });
    fireEvent.change(choice, {
      target: { value: action === "rectification" ? "access" : action },
    });
    expect(screen.queryByLabelText(detailsLabel)).toBeNull();

    if (action === "rectification") {
      fireEvent.change(choice, { target: { value: "rectification" } });
      expect(screen.getByLabelText<HTMLTextAreaElement>(detailsLabel).value).toBe(draft);
    }
    fireEvent.click(screen.getByRole("button", { name: "Envoyer ma demande" }));
    expect(await screen.findByText("R2F-SYNTHETIC")).toBeTruthy();

    expect(transport).toHaveBeenNthCalledWith(
      2,
      expect.objectContaining({
        operation: "submit_request",
        action,
        details: action === "rectification" ? draft : null,
      }),
    );
  },
);
