import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { LeadForm } from "@/components/LeadForm";

export const Route = createFileRoute("/demande")({
  head: () => ({
    meta: [
      { title: "Décrire mon besoin — R2F RAPIDE2FIX" },
      { name: "description", content: "Décrivez votre problème ou votre projet en quelques étapes simples. On vous aide à trouver la bonne solution." },
      { property: "og:title", content: "Décrire mon besoin — R2F RAPIDE2FIX" },
      { property: "og:description", content: "Quelques étapes simples pour décrire votre besoin." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Demande,
});

function Demande() {
  return (
    <div className="min-h-screen bg-secondary/40">
      <Header />
      <main className="container-site py-10 md:py-14">
        <div className="mx-auto mb-8 max-w-2xl text-center">
          <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Décrivez votre besoin</h1>
          <p className="mt-3 text-muted-foreground">Quelques étapes simples. Une décision à la fois.</p>
        </div>
        <LeadForm />
      </main>
      <Footer />
    </div>
  );
}
