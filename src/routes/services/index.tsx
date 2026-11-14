import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Section, SectionTitle, CtaBlock } from "@/components/Blocks";
import { SERVICES } from "@/lib/data";
import { rememberContextualRequestDraft, rememberRequestEntryAttribution } from "@/lib/takatak/r2f-input";

export const Route = createFileRoute("/services/")({
  head: () => ({
    meta: [
      { title: "Tous les services — R2F RAPIDE2FIX" },
      { name: "description", content: "Plomberie, électricité, ménage, rénovation, toiture, HVAC et bien plus. Un seul endroit pour tous vos besoins de propriété au Québec." },
      { property: "og:title", content: "Tous les services — R2F RAPIDE2FIX" },
      { property: "og:description", content: "Un seul endroit pour tous vos besoins de propriété." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Services,
});

function Services() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <Section className="border-b border-border bg-secondary/40 !pb-10">
        <p className="eyebrow mb-3">Services</p>
        <h1 className="max-w-2xl text-4xl font-extrabold tracking-tight sm:text-5xl">
          Un seul endroit pour vos besoins de propriété
        </h1>
        <p className="mt-4 max-w-xl text-lg text-muted-foreground">
          Résidentiel, locatif ou commercial. Choisissez un service — ou décrivez simplement votre problème.
        </p>
        <div className="mt-6">
          <Link to="/demande" className="btn-cta">Décrire mon besoin <ArrowRight className="h-4 w-4" /></Link>
        </div>
      </Section>
      <Section>
        <SectionTitle title="Toutes les catégories" />
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s) => (
            <Link
              key={s}
              to={s === "Plomberie" ? "/services/plomberie" : "/demande"}
              onClick={() => {
                if (s !== "Plomberie") {
                  rememberRequestEntryAttribution();
                  rememberContextualRequestDraft({ need: "Je cherche un service", service: s });
                }
              }}
              className="group flex items-center justify-between rounded-xl border border-border bg-card px-5 py-4 transition-colors hover:border-accent"
            >
              <span className="font-semibold">{s}</span>
              <ArrowRight className="h-4 w-4 text-muted-foreground transition-colors group-hover:text-accent" />
            </Link>
          ))}
        </div>
      </Section>
      <CtaBlock />
      <Footer />
    </div>
  );
}
