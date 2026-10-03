import { createFileRoute, Link } from "@tanstack/react-router";
import { CheckCircle2 } from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Section, SectionTitle, CtaBlock } from "@/components/Blocks";
import heroImg from "@/assets/hero-r2f.jpg";

export const Route = createFileRoute("/a-propos")({
  head: () => ({
    meta: [
      { title: "À propos — R2F RAPIDE2FIX" },
      { name: "description", content: "R2F RAPIDE2FIX aide les Québécois à décrire leur besoin et à trouver la bonne solution pour leur propriété." },
      { property: "og:title", content: "À propos — R2F RAPIDE2FIX" },
      { property: "og:description", content: "Une façon simple de régler les problèmes de propriété." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: APropos,
});

function APropos() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <Section className="border-b border-border bg-secondary/40">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <p className="eyebrow mb-3">À propos</p>
            <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">Un problème? Un projet? On simplifie la suite.</h1>
            <p className="mt-4 max-w-md text-lg text-muted-foreground">
              R2F RAPIDE2FIX est né d'une idée simple : personne ne devrait avoir à deviner quel professionnel appeler. Vous décrivez votre besoin — on vous aide à trouver la bonne solution.
            </p>
          </div>
          <img src={heroImg} alt="Un professionnel accueilli par un propriétaire à Montréal" width={1280} height={960} loading="lazy" className="w-full rounded-xl border border-border object-cover" />
        </div>
      </Section>
      <Section>
        <SectionTitle title="Ce en quoi on croit" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { t: "Simple d'abord", d: "Décrire un problème ne devrait jamais demander de connaître le jargon des métiers." },
            { t: "Humain avant tout", d: "Derrière chaque demande, il y a une vraie personne, une vraie maison, une vraie urgence." },
            { t: "Pensé pour le Québec", d: "Duplex, triplex, hivers rigoureux — on comprend les réalités d'ici." },
          ].map((v) => (
            <div key={v.t} className="rounded-xl border border-border bg-card p-6">
              <CheckCircle2 className="h-6 w-6 text-accent" />
              <h3 className="mt-3 text-lg font-bold">{v.t}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{v.d}</p>
            </div>
          ))}
        </div>
        <div className="mt-10">
          <Link to="/demande" className="btn-cta">Décrire mon besoin</Link>
        </div>
      </Section>
      <CtaBlock />
      <Footer />
    </div>
  );
}
