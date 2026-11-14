import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, AlertTriangle, CheckCircle2 } from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Section, SectionTitle, CtaBlock } from "@/components/Blocks";
import { rememberContextualRequestDraft, rememberRequestEntryAttribution } from "@/lib/takatak/r2f-input";

export const Route = createFileRoute("/problemes/fuite-eau")({
  head: () => ({
    meta: [
      { title: "Fuite d'eau? Que faire — R2F RAPIDE2FIX" },
      { name: "description", content: "Vous avez une fuite d'eau? Voyez quoi faire immédiatement, quel service peut être nécessaire et quand c'est urgent." },
      { property: "og:title", content: "Fuite d'eau? — R2F RAPIDE2FIX" },
      { property: "og:description", content: "Quoi faire, quel service, quand c'est urgent." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: FuiteEau,
});

function FuiteEau() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <Section className="border-b border-border bg-secondary/40 !pb-10">
        <p className="eyebrow mb-3">Problème courant</p>
        <h1 className="max-w-2xl text-4xl font-extrabold tracking-tight sm:text-5xl">Vous avez une fuite d'eau?</h1>
        <p className="mt-4 max-w-xl text-lg text-muted-foreground">
          Agissez vite pour limiter les dégâts, puis décrivez votre situation — vous pourrez préciser le problème dans le formulaire.
        </p>
        <div className="mt-6">
          <Link to="/demande" onClick={() => {
            rememberRequestEntryAttribution();
            rememberContextualRequestDraft({ need: "J'ai une urgence", service: "Plomberie", description: "Fuite d'eau active" });
          }} className="btn-cta">Décrire ma situation <ArrowRight className="h-4 w-4" /></Link>
        </div>
      </Section>

      <Section>
        <SectionTitle title="Quoi faire tout de suite" />
        <div className="grid gap-4 md:grid-cols-3">
          {[
            { t: "Fermez l'arrivée d'eau", d: "Localisez la valve principale (souvent au sous-sol) et fermez-la pour stopper la fuite." },
            { t: "Protégez vos biens", d: "Éloignez-vous des équipements électriques mouillés. Déplacez les objets seulement si cela peut se faire sans danger." },
            { t: "Documentez", d: "Prenez des photos des dégâts — utiles pour votre assurance et pour décrire le problème." },
          ].map((s, i) => (
            <div key={s.t} className="rounded-xl border border-border bg-card p-6">
              <span className="font-display text-3xl font-extrabold text-accent">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-2 text-lg font-bold">{s.t}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{s.d}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section className="bg-secondary/40">
        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-border bg-card p-6">
            <h3 className="flex items-center gap-2 text-xl font-bold"><AlertTriangle className="h-5 w-5 text-accent" /> Quand c'est urgent</h3>
            <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
              {["L'eau coule activement et ne s'arrête pas", "L'eau approche de prises ou du panneau électrique", "Le plafond gondole ou s'affaisse", "Plusieurs logements sont touchés"].map((i) => (
                <li key={i} className="flex gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" />{i}</li>
              ))}
            </ul>
          </div>
          <div className="rounded-xl border border-border bg-card p-6">
            <h3 className="text-xl font-bold">Quel service peut être nécessaire?</h3>
            <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
              {["Plomberie — réparation de la source", "Après-sinistre — séchage et restauration", "Fondation / drain français — si l'eau vient du sol", "Moisissure — si la fuite dure depuis un moment"].map((i) => (
                <li key={i} className="flex gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" />{i}</li>
              ))}
            </ul>
            <p className="mt-4 text-sm text-muted-foreground">Pas sûr? Décrivez ce que vous voyez. La mise en relation automatique avec un professionnel n'est pas encore activée.</p>
          </div>
        </div>
        <div className="mt-8">
          <Link to="/demande" onClick={() => {
            rememberRequestEntryAttribution();
            rememberContextualRequestDraft({ need: "J'ai une urgence", service: "Plomberie", description: "Fuite d'eau active" });
          }} className="btn-cta">Commencer ma demande <ArrowRight className="h-4 w-4" /></Link>
        </div>
      </Section>

      <CtaBlock title="Une fuite d'eau? Ne laissez pas ça traîner." />
      <Footer />
    </div>
  );
}
