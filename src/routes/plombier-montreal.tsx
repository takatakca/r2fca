import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, MapPin } from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Section, SectionTitle, Faq, CtaBlock } from "@/components/Blocks";

export const Route = createFileRoute("/plombier-montreal")({
  head: () => ({
    meta: [
      { title: "Plombier à Montréal — R2F RAPIDE2FIX" },
      { name: "description", content: "Besoin d'un plombier à Montréal? Décrivez votre besoin et trouvez la bonne solution dans votre secteur." },
      { property: "og:title", content: "Plombier à Montréal — R2F RAPIDE2FIX" },
      { property: "og:description", content: "Décrivez votre besoin, on vous oriente dans votre secteur de Montréal." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: PlombierMontreal,
});

const AREAS = ["LaSalle", "Verdun", "Plateau-Mont-Royal", "Rosemont", "Villeray", "NDG", "Hochelaga", "Ahuntsic", "Saint-Laurent", "Rivière-des-Prairies"];

function PlombierMontreal() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <Section className="border-b border-border bg-secondary/40 !pb-10">
        <p className="eyebrow mb-3 flex items-center gap-1.5"><MapPin className="h-4 w-4" /> Montréal</p>
        <h1 className="max-w-2xl text-4xl font-extrabold tracking-tight sm:text-5xl">Besoin d'un plombier à Montréal?</h1>
        <p className="mt-4 max-w-xl text-lg text-muted-foreground">
          Urgence ou projet planifié — décrivez votre situation et on vous oriente vers la bonne solution dans votre secteur.
        </p>
        <div className="mt-6">
          <Link to="/demande" className="btn-cta">Décrire mon besoin <ArrowRight className="h-4 w-4" /></Link>
        </div>
      </Section>

      <Section>
        <SectionTitle title="Besoins fréquents à Montréal" sub="Duplex, triplex et condos ont leurs particularités — surtout en hiver." />
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {["Tuyaux gelés en hiver", "Fuite dans un duplex ou triplex", "Chauffe-eau à remplacer", "Drain bloqué", "Toilette bouchée", "Travaux avant ou après un déménagement"].map((p) => (
            <Link key={p} to="/demande" className="rounded-xl border border-border bg-card px-5 py-4 text-sm font-semibold transition-colors hover:border-accent">{p}</Link>
          ))}
        </div>
      </Section>

      <Section className="bg-secondary/40">
        <SectionTitle title="Secteurs desservis" />
        <div className="flex flex-wrap gap-2.5">
          {AREAS.map((a) => (
            <span key={a} className="rounded-full border border-border bg-card px-4 py-2 text-sm font-semibold">{a}</span>
          ))}
        </div>
      </Section>

      <Section>
        <SectionTitle title="Comment ça fonctionne" />
        <div className="grid gap-6 md:grid-cols-3">
          {[
            { n: "01", t: "Décrivez votre besoin", d: "Quelques questions simples, une décision à la fois." },
            { n: "02", t: "Nous identifions la bonne solution", d: "Votre demande est orientée selon votre situation et votre secteur de Montréal." },
            { n: "03", t: "Vous êtes mis en relation", d: "Selon votre demande et votre délai, on vous connecte à la bonne ressource." },
          ].map((s) => (
            <div key={s.n} className="rounded-xl border border-border bg-card p-6">
              <span className="font-display text-3xl font-extrabold text-accent">{s.n}</span>
              <h3 className="mt-2 text-lg font-bold">{s.t}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{s.d}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section className="bg-secondary/40">
        <SectionTitle title="Questions fréquentes" />
        <Faq items={[
          { q: "Desservez-vous tout l'île de Montréal?", a: "Oui, les demandes sont acceptées dans tous les arrondissements de Montréal, ainsi qu'à Laval, Longueuil, Brossard et les environs." },
          { q: "Et en dehors de Montréal?", a: "R2F accepte aussi les demandes dans plusieurs autres régions du Québec, dont Québec, Gatineau, Sherbrooke et Trois-Rivières." },
          { q: "Que faire en urgence de plomberie?", a: "Fermez l'arrivée d'eau si possible, puis soumettez votre demande en choisissant « J'ai une urgence »." },
        ]} />
      </Section>

      <CtaBlock title="Un problème de plomberie à Montréal?" />
      <Footer />
    </div>
  );
}
