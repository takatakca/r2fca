import { createFileRoute, Link } from "@tanstack/react-router";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Section, SectionTitle, CtaBlock } from "@/components/Blocks";

export const Route = createFileRoute("/conseils")({
  head: () => ({
    meta: [
      { title: "Conseils pour votre propriété — R2F RAPIDE2FIX" },
      { name: "description", content: "Entretien, urgences, rénovation, énergie, budget : des conseils pratiques pour votre propriété au Québec." },
      { property: "og:title", content: "Conseils pour votre propriété — R2F" },
      { property: "og:description", content: "Des conseils pratiques pour votre propriété." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Conseils,
});

const ARTICLES = [
  { c: "Entretien", t: "Préparer sa maison pour l'hiver québécois", d: "Les vérifications essentielles avant le premier gel : chauffage, isolation, gouttières.", featured: true },
  { c: "Urgences", t: "Que faire en cas de fuite d'eau?", d: "Les bons réflexes pour limiter les dégâts." },
  { c: "Budget", t: "Comment planifier un budget de rénovation", d: "Éviter les mauvaises surprises, étape par étape." },
  { c: "Énergie", t: "Thermopompe : ce qu'il faut savoir", d: "Chauffage et climatisation en un seul appareil." },
  { c: "Prévention", t: "Détecter les signes de moisissure", d: "Où regarder et quand agir." },
  { c: "Extérieur", t: "Entretenir sa toiture au printemps", d: "Une inspection simple qui peut tout changer." },
];

function Conseils() {
  const featured = ARTICLES[0]!;
  const rest = ARTICLES.slice(1);
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <Section className="border-b border-border bg-secondary/40 !pb-10">
        <p className="eyebrow mb-3">Conseils</p>
        <h1 className="max-w-2xl text-4xl font-extrabold tracking-tight sm:text-5xl">Conseils pour votre propriété</h1>
        <p className="mt-4 max-w-xl text-lg text-muted-foreground">Entretien, urgences, rénovation, budget — du contenu pratique, sans jargon.</p>
      </Section>
      <Section className="!pb-0">
        <div className="flex flex-col gap-5 rounded-xl border border-border bg-card p-6 sm:p-8 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="eyebrow mb-2">Nouveau : comparateur autonome</p>
            <h2 className="text-2xl font-extrabold">Trois soumissions, une grille de comparaison.</h2>
            <p className="mt-2 max-w-xl text-sm text-muted-foreground">
              Entrez vos propres montants et contrôlez les détails écrits, les délais, les
              licences et les garanties avant de choisir. Aucune donnée envoyée.
            </p>
          </div>
          <Link to="/comparer-soumissions" className="btn-cta shrink-0">
            Comparer mes soumissions
          </Link>
        </div>
      </Section>
      <Section>
        <div className="grid gap-4 lg:grid-cols-2">
          <article className="rounded-xl border border-border bg-card p-8">
            <p className="eyebrow mb-2">{featured.c}</p>
            <h2 className="text-2xl font-extrabold leading-snug">{featured.t}</h2>
            <p className="mt-3 text-muted-foreground">{featured.d}</p>
            <p className="mt-6 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Article à venir</p>
          </article>
          <div className="grid gap-4 sm:grid-cols-2">
            {rest.map((a) => (
              <article key={a.t} className="rounded-xl border border-border bg-card p-5">
                <p className="eyebrow mb-2">{a.c}</p>
                <h3 className="font-bold leading-snug">{a.t}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{a.d}</p>
              </article>
            ))}
          </div>
        </div>
        <div className="mt-12">
          <SectionTitle title="Guides de prix" sub="Des guides détaillés arrivent bientôt." />
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {["Prix d'un plombier", "Prix d'un électricien", "Prix d'une rénovation de cuisine", "Prix d'une salle de bain", "Prix d'une toiture", "Prix d'une thermopompe"].map((g) => (
              <div key={g} className="rounded-xl border border-border bg-card p-5">
                <h3 className="font-bold">{g}</h3>
                <p className="mt-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Guide à venir</p>
              </div>
            ))}
          </div>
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
