import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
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
      { title: "Confirmation de demande — R2F RAPIDE2FIX" },
      { name: "description", content: "Confirmation d'une demande de service R2F." },
      { name: "robots", content: "noindex, nofollow" },
      { property: "og:title", content: "Confirmation de demande — R2F RAPIDE2FIX" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Confirmation,
});

function Confirmation() {
  const { ref } = Route.useSearch();
  const [verification, setVerification] = useState<"checking" | "recorded_locally" | "missing">("checking");

  useEffect(() => {
    try {
      const stored = window.sessionStorage.getItem("r2f:accepted-reference");
      setVerification(ref && stored === ref ? "recorded_locally" : "missing");
    } catch {
      setVerification("missing");
    }
  }, [ref]);

  if (verification !== "recorded_locally") {
    return (
      <div className="min-h-screen bg-secondary/40">
        <Header />
        <main className="container-site flex flex-col items-center py-16 text-center md:py-24">
          <h1 className="text-3xl font-extrabold tracking-tight">
            {verification === "checking" ? "Vérification de la confirmation" : "Confirmation non disponible"}
          </h1>
          <p role="status" className="mt-4 max-w-md text-lg text-muted-foreground">
            {verification === "checking"
              ? "Recherche de la référence conservée dans ce navigateur..."
              : "Cette page ne peut pas confirmer la réception d'une demande sur cet appareil. Remplissez le formulaire et conservez la référence remise après acceptation par le serveur."}
          </p>
          <Link to="/demande" className="btn-cta mt-8">Faire une demande</Link>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-secondary/40">
      <Header />
      <main className="container-site flex flex-col items-center py-16 text-center md:py-24">
        <span className="flex h-20 w-20 items-center justify-center rounded-full bg-accent/10">
          <CheckCircle2 className="h-10 w-10 text-accent" />
        </span>
        <h1 className="mt-6 text-3xl font-extrabold tracking-tight sm:text-4xl">Référence de réception enregistrée</h1>
        <p className="mt-4 max-w-md text-lg text-muted-foreground">
          Cette référence a été enregistrée sur cet appareil après une réponse positive du service de réception. Elle ne constitue pas un accès au dossier ni une confirmation de jumelage avec un professionnel.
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
