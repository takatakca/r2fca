import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Section, SectionTitle, Faq, CtaBlock } from "@/components/Blocks";
import { CITIES } from "@/lib/data";
import plomberieImg from "@/assets/plomberie.jpg";
import { rememberContextualRequestDraft, rememberRequestEntryAttribution } from "@/lib/takatak/r2f-input";

export const Route = createFileRoute("/services/plomberie")({
  head: () => ({
    meta: [
      { title: "Plomberie — Besoin d'un plombier? | R2F RAPIDE2FIX" },
      { name: "description", content: "Fuite, toilette bouchée, chauffe-eau, urgence de plomberie? Décrivez votre besoin et trouvez la bonne solution partout au Québec." },
      { property: "og:title", content: "Plomberie — R2F RAPIDE2FIX" },
      { property: "og:description", content: "Besoin d'un plombier? Décrivez votre besoin en quelques étapes." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Plomberie,
});

function Plomberie() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <Section className="border-b border-border bg-secondary/40">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <p className="eyebrow mb-3">Plomberie</p>
            <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">Besoin d'un plombier?</h1>
            <p className="mt-4 max-w-md text-lg text-muted-foreground">
              Fuite, blockage, installation ou urgence — décrivez votre situation et on vous oriente vers la bonne solution.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Link
                to="/demande"
                onClick={() => {
                  rememberRequestEntryAttribution();
                  rememberContextualRequestDraft({ need: "Je cherche un service", service: "Plomberie" });
                }}
                className="btn-cta"
              >Décrire mon besoin <ArrowRight className="h-4 w-4" /></Link>
            </div>
          </div>
          <img
            src={plomberieImg}
            alt="Réparation d'une tuyauterie d'évier par un plombier"
            width={1024}
            height={768}
            loading="lazy"
            className="w-full rounded-xl border border-border object-cover"
          />
        </div>
      </Section>

      <Section>
        <SectionTitle title="Problèmes de plomberie courants" />
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {["Toilette bouchée", "Fuite d'eau", "Chauffe-eau défectueux", "Robinet qui coule", "Drain bloqué", "Tuyau gelé ou brisé", "Basse pression d'eau", "Odeur d'égout", "Installation de plomberie"].map((p) => (
            <Link
              key={p}
              to="/demande"
              onClick={() => {
                rememberRequestEntryAttribution();
                rememberContextualRequestDraft({ need: "J'ai un problème", service: "Plomberie", description: p });
              }}
              className="rounded-xl border border-border bg-card px-5 py-4 text-sm font-semibold transition-colors hover:border-accent"
            >
              {p}
            </Link>
          ))}
        </div>
      </Section>

      <Section className="bg-secondary/40">
        <SectionTitle title="Urgence ou travail planifié?" />
        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-border bg-card p-6">
            <h3 className="text-xl font-bold">Urgence</h3>
            <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
              {["Fuite active ou dégât des eaux", "Tuyau brisé", "Toilette qui déborde"].map((i) => (
                <li key={i} className="flex gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" />{i}</li>
              ))}
            </ul>
            <p className="mt-4 text-sm text-muted-foreground">Décrivez rapidement la situation et indiquez le degré d'urgence. En cas de danger immédiat, contactez les services d'urgence appropriés.</p>
          </div>
          <div className="rounded-xl border border-border bg-card p-6">
            <h3 className="text-xl font-bold">Travail planifié</h3>
            <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
              {["Remplacement de chauffe-eau", "Rénovation de salle de bain", "Nouvelle installation"].map((i) => (
                <li key={i} className="flex gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" />{i}</li>
              ))}
            </ul>
            <p className="mt-4 text-sm text-muted-foreground">Planifiez au bon moment et comparez vos options sans pression.</p>
          </div>
        </div>
      </Section>

      <Section>
        <SectionTitle title="Votre secteur" sub="Précisez votre ville afin de décrire votre besoin de plomberie, sans garantie de disponibilité locale immédiate." />
        <div className="flex flex-wrap gap-2.5">
          {CITIES.map((c) => (
            <Link
              key={c}
              to="/demande"
              onClick={() => {
                rememberRequestEntryAttribution();
                rememberContextualRequestDraft({ need: "Je cherche un service", service: "Plomberie", city: c });
              }}
              className="rounded-full border border-border bg-card px-4 py-2 text-sm font-semibold transition-colors hover:border-accent hover:text-accent"
            >
              Plombier à {c}
            </Link>
          ))}
        </div>
      </Section>

      <Section className="bg-secondary/40">
        <SectionTitle title="Questions fréquentes" />
        <Faq items={[
          { q: "Comment ça fonctionne?", a: "Décrivez votre situation dans le formulaire. Une confirmation est affichée uniquement si notre service de réception accepte réellement votre demande. La mise en relation avec des professionnels reste en préparation." },
          { q: "Est-ce que R2F fait les travaux directement?", a: "R2F vous aide à trouver la bonne solution pour votre propriété. Selon la demande, celle-ci peut être orientée vers le service approprié." },
          { q: "Combien coûte un plombier?", a: "Les prix varient selon le type de travail, l'urgence et la région. Un guide de prix sera bientôt disponible dans notre section Conseils." },
          { q: "Que faire en cas de fuite d'eau urgente?", a: "Fermez l'arrivée d'eau principale si possible, puis décrivez votre situation dans notre formulaire en choisissant « J'ai une urgence »." },
        ]} />
      </Section>

      <Section>
        <SectionTitle title="Services connexes" />
        <div className="flex flex-wrap gap-2.5">
          {["Chauffage", "Salle de bain", "Drain français", "Après-sinistre", "Fondation", "Rénovation générale"].map((s) => (
            <Link key={s} to="/services" className="rounded-full border border-border bg-card px-4 py-2 text-sm font-semibold transition-colors hover:border-accent hover:text-accent">{s}</Link>
          ))}
        </div>
      </Section>

      <CtaBlock title="Un problème de plomberie?" />
      <Footer />
    </div>
  );
}
