import { fireEvent, render, screen, waitFor, cleanup } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { LeadForm } from "./LeadForm";

const { submitMock, navigateMock } = vi.hoisted(() => ({
  submitMock: vi.fn(),
  navigateMock: vi.fn(),
}));

vi.mock("@/lib/takatak/r2f-submit.functions", () => ({
  submitR2FLead: submitMock,
}));

vi.mock("@tanstack/react-router", async () => {
  const actual = await vi.importActual<typeof import("@tanstack/react-router")>(
    "@tanstack/react-router",
  );
  return { ...actual, useNavigate: () => navigateMock };
});

afterEach(() => {
  cleanup();
  document.documentElement.lang = "fr";
  vi.clearAllMocks();
  window.sessionStorage.clear();
});

function next() {
  fireEvent.click(screen.getByRole("button", { name: /Continuer/ }));
}

function fillRequest() {
  fireEvent.click(screen.getByRole("button", { name: "J'ai un problème" }));
  next();
  fireEvent.click(screen.getByRole("button", { name: "Plomberie" }));
  next();
  fireEvent.change(
    screen.getByPlaceholderText("Ex. : Ma toilette est bouchée depuis ce matin..."),
    { target: { value: "Une conduite fuit sous mon lavabo depuis ce matin." } },
  );
  next();
  fireEvent.click(screen.getByRole("button", { name: "Maison" }));
  next();
  fireEvent.change(screen.getByLabelText("Code postal"), {
    target: { value: "H8N1A1" },
  });
  fireEvent.change(screen.getByLabelText("Ville"), {
    target: { value: "Montréal" },
  });
  next();
  fireEvent.click(screen.getByRole("button", { name: "Dans les prochains jours" }));
  next();
  fireEvent.change(screen.getByLabelText("Prénom"), {
    target: { value: "Marie" },
  });
  fireEvent.change(screen.getByLabelText("Nom"), {
    target: { value: "Tremblay" },
  });
  fireEvent.change(screen.getByLabelText("Courriel"), {
    target: { value: "marie@example.test" },
  });
  fireEvent.click(screen.getByLabelText(/J'autorise R2F/));
  next();
}

describe("R2F request retries", () => {
  it("reuses exact idempotent payload on temporary upstream failures", async () => {
    submitMock.mockResolvedValue({
      ok: false,
      code: "temporarily_unavailable",
      retryable: true,
    });
    render(<LeadForm />);
    fillRequest();

    fireEvent.click(screen.getByRole("button", { name: /Envoyer ma demande/ }));
    await waitFor(() => expect(submitMock).toHaveBeenCalledTimes(1));
    await screen.findByText(/Le serveur n'a pas confirmé la réception/);

    fireEvent.click(screen.getByRole("button", { name: /Envoyer ma demande/ }));
    await waitFor(() => expect(submitMock).toHaveBeenCalledTimes(2));

    expect(submitMock.mock.calls[1]?.[0]).toEqual(submitMock.mock.calls[0]?.[0]);
    expect(submitMock.mock.calls[0]?.[0]?.data?.contact?.email).toBe("marie@example.test");
    expect(submitMock.mock.calls[0]?.[0]?.data?.project?.postalCode).toBe("H8N 1A1");
    expect(navigateMock).not.toHaveBeenCalled();
  });
});

describe("lead form language display", () => {
  it.each([
    ["fr", "J'ai un problème", "Continuer", "Plomberie", "Maison", "Code postal", "Ville", "Dans les prochains jours", "Prénom", "Nom", "Courriel", "Envoyer ma demande"],
    ["en", "I have a problem", "Continue", "Plumbing", "House", "Postal code", "City", "In the next few days", "First name", "Last name", "Email", "Send my request"],
    ["es", "Tengo un problema", "Continuar", "Fontanería", "Casa", "Código postal", "Ciudad", "En los próximos días", "Nombre", "Apellido", "Correo electrónico", "Enviar mi solicitud"],
  ])("renders all eight steps in %s", (lang, need, nextLabel, service, property, postal, city, timing, first, last, email, send) => {
    document.documentElement.lang = lang;
    render(<LeadForm />);
    fireEvent.click(screen.getByRole("button", { name: need }));
    fireEvent.click(screen.getByRole("button", { name: nextLabel }));
    fireEvent.click(screen.getByRole("button", { name: service }));
    const advance = () => fireEvent.click(screen.getByRole("button", { name: nextLabel }));
    advance();
    fireEvent.change(screen.getByRole("textbox"), { target: { value: "Test description for plumbing" } });
    advance();
    fireEvent.click(screen.getByRole("button", { name: property }));
    advance();
    fireEvent.change(screen.getByLabelText(postal), { target: { value: "H8N1A1" } });
    fireEvent.change(screen.getByLabelText(city), { target: { value: "Montréal" } });
    advance();
    fireEvent.click(screen.getByRole("button", { name: timing }));
    advance();
    fireEvent.change(screen.getByLabelText(first), { target: { value: "Marie" } });
    fireEvent.change(screen.getByLabelText(last), { target: { value: "Test" } });
    fireEvent.change(screen.getByLabelText(email), { target: { value: "test@example.test" } });
    fireEvent.click(screen.getAllByRole("checkbox")[0]!);
    advance();
    expect(screen.getByRole("button", { name: send })).toBeTruthy();
    expect(submitMock).not.toHaveBeenCalled();
  });
});
