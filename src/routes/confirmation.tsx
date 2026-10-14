import { createFileRoute, Link } from "@tanstack/react-router";
import { CheckCircle2 } from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

export const Route = createFileRoute("/confirmation")({
  validateSearch: (search: Record<string, unknown>) => ({
    ref:
      typeof search["ref"] === "string" && /^[A-Z0-9]{8,50}$/.test(search["ref"])
        ? search["ref"]
        : null,
  }),
  head: () => ({
    meta: [
      { title: "Demande envoyée — R2F RAPIDE2FIX" },
      { name: "description", content: "Votre demande a bien été reçue. Nous analysons votre besoin." },
      { property: "og:title", content: "Demande envoyée — R2F RAPIDE2FIX" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Confirmation,
});

function Confirmation() {
  const { ref } = Route.useSearch();

  return (
    <div className="min-h-screen bg-secondary/40">
      <Header />
      <main className="container-site flex flex-col items-center py-16 text-center md:py-24">
        <span className="flex h-20 w-20 items-center justify-center rounded-full bg-accent/10">
          <CheckCircle2 className="h-10 w-10 text-accent" />
        </span>
        <h1 className="mt-6 text-3xl font-extrabold tracking-tight sm:text-4xl">Votre demande est envoyée.</h1>
        <p className="mt-4 max-w-md text-lg text-muted-foreground">
          Merci! Nous analysons votre besoin et nous vous recontactons selon les coordonnées fournies.
        </p>
        {ref && (
          <p className="mt-4 rounded-lg border border-border bg-card px-4 py-3 text-sm font-semibold text-foreground">
            Référence de votre demande : <span className="font-mono">{ref}</span>
          </p>
        )}
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link to="/" className="btn-cta">Retour à l'accueil</Link>
          <Link to="/conseils" className="btn-outline">Lire nos conseils</Link>
        </div>
      </main>
      <Footer />
    </div>
  );
}
