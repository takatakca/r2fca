import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import {
  Siren, Wrench, Zap, Sparkles, Hammer, Thermometer, Home as HomeIcon, Layers,
  DoorOpen, PaintRoller, LayoutGrid, Trees, Drill, LifeBuoy, Building2, Ellipsis,
  ArrowRight, Phone, CalendarDays, CalendarRange, Repeat, MapPin, CheckCircle2,
} from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Section, SectionTitle } from "@/components/Blocks";
import { CATEGORIES, CITIES, PROBLEMS, HERO_EXAMPLES, SERVICES, PHONE, PHONE_HREF } from "@/lib/data";
import heroImg from "@/assets/hero-r2f.jpg";
import proImg from "@/assets/pro-r2f.jpg";
import { rememberRequestEntryAttribution, rememberContextualRequestDraft } from "@/lib/takatak/r2f-input";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "R2F RAPIDE2FIX — Un problème? Un projet? Décrivez votre besoin." },
      { name: "description", content: "Plomberie, électricité, ménage, rénovation et plus. Décrivez votre besoin et trouvez la bonne solution pour votre propriété au Québec." },
      { property: "og:title", content: "R2F RAPIDE2FIX — Un problème? Un projet?" },
      { property: "og:description", content: "Décrivez votre besoin et trouvez la bonne solution pour votre propriété." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const ICONS: Record<string, typeof Wrench> = {
  siren: Siren, wrench: Wrench, zap: Zap, sparkles: Sparkles, hammer: Hammer,
  thermometer: Thermometer, home: HomeIcon, layers: Layers, "door-open": DoorOpen,
  "paint-roller": PaintRoller, grid: LayoutGrid, trees: Trees, tool: Drill,
  "life-buoy": LifeBuoy, building: Building2, ellipsis: Ellipsis,
};

function HeroForm() {
  const [value, setValue] = useState("");
  const navigate = useNavigate();
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        rememberRequestEntryAttribution();
        try {
          if (value.trim()) window.sessionStorage.setItem("r2f:lead-draft", value.trim().slice(0, 4000));
        } catch {
          // Request flow remains usable if session storage is disabled.
        }
        navigate({ to: "/demande" });
      }}
      className="rounded-xl border border-border bg-card p-4 shadow-sm sm:p-5"
    >
      <label htmlFor="hero-need" className="sr-only">Décrivez votre problème ou votre projet</label>
      <textarea
        id="hero-need"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        rows={3}
        placeholder="Décrivez votre problème ou votre projet..."
        className="w-full resize-none rounded-lg border-2 border-input bg-background px-4 py-3 text-base placeholder:text-muted-foreground focus:border-accent focus:outline-none"
      />
      <div className="mt-3 flex flex-wrap gap-2">
        {HERO_EXAMPLES.slice(0, 3).map((ex) => (
          <button
            key={ex}
            type="button"
            onClick={() => setValue(ex)}
            className="rounded-full border border-border bg-secondary px-3 py-1.5 text-xs font-medium text-secondary-foreground transition-colors hover:border-accent"
          >
            {ex}
          </button>
        ))}
      </div>
      <div className="mt-4 flex flex-col gap-3 sm:flex-row">
        <button type="submit" className="btn-cta flex-1">
          Trouver la bonne solution <ArrowRight className="h-4 w-4" />
        </button>
        <Link to="/services" className="btn-outline">Voir les services</Link>
      </div>
      <p className="mt-3 flex items-center gap-1.5 text-xs text-muted-foreground">
        <CheckCircle2 className="h-3.5 w-3.5 text-accent" />
        Décrivez votre besoin gratuitement, sans engagement.
      </p>
    </form>
  );
}

function Index() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* HERO */}
      <section className="border-b border-border bg-background">
        <div className="container-site grid gap-10 py-10 md:py-16 lg:grid-cols-2 lg:items-center">
          <div>
            <h1 className="text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl">
              Un problème?<br />Un projet?<br />
              <span className="text-accent">RAPIDE2FIX.</span>
            </h1>
            <p className="mt-4 max-w-md text-lg text-muted-foreground">
              Décrivez ce dont vous avez besoin pour votre maison ou votre propriété. Nous vous aidons à trouver la bonne solution.
            </p>
            <div className="mt-6">
              <HeroForm />
            </div>
          </div>
          <div className="relative">
            <img
              src={heroImg}
              alt="Un professionnel accueilli par un propriétaire devant un duplex de Montréal"
              width={1280}
              height={960}
              className="w-full rounded-xl border border-border object-cover"
            />
            <div className="absolute bottom-4 left-4 rounded-lg bg-card/95 px-4 py-3 shadow-sm backdrop-blur">
              <p className="text-sm font-bold">Parlez-nous de votre besoin</p>
              <a href={PHONE_HREF} className="text-sm font-semibold text-accent">{PHONE}</a>
            </div>
          </div>
        </div>
      </section>

      {/* CATEGORY BAR */}
      <Section className="bg-secondary/40">
        <SectionTitle eyebrow="Accès rapide" title="De quoi avez-vous besoin?" />
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {CATEGORIES.map((c) => {
            const Icon = ICONS[c.icon] ?? Wrench;
            return (
              <Link
                key={c.label}
                to="/demande"
                onClick={() => {
                  rememberRequestEntryAttribution();
                  rememberContextualRequestDraft({
                    need: c.label === "Urgence" ? "J'ai une urgence" : "Je cherche un service",
                    service: c.label,
                  });
                }}
                className="group flex items-center gap-3 rounded-xl border border-border bg-card p-4 transition-colors hover:border-accent"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-secondary text-primary transition-colors group-hover:bg-accent group-hover:text-accent-foreground">
                  <Icon className="h-5 w-5" />
                </span>
                <span className="text-sm font-semibold leading-tight">{c.label}</span>
              </Link>
            );
          })}
        </div>
        <div className="mt-6">
          <Link to="/services" className="inline-flex items-center gap-1.5 text-sm font-bold text-accent hover:underline">
            Voir tous les services <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </Section>

      {/* URGENCY */}
      <Section>
        <SectionTitle eyebrow="Urgent ou planifié" title="Besoin d'aide rapidement?" sub="Que ce soit une urgence ou un projet planifié, décrivez votre situation et on vous oriente." />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: Siren, t: "Urgent", d: "Fuite d'eau, panne de chauffage en hiver, dégât des eaux — décrivez la situation immédiatement." },
            { icon: CalendarDays, t: "Cette semaine", d: "Réparation à faire bientôt? Prise défectueuse, robinet qui coule, ménage avant une visite." },
            { icon: CalendarRange, t: "Projet planifié", d: "Cuisine, salle de bain, sous-sol, toiture — planifiez votre projet au bon moment." },
            { icon: Repeat, t: "Maintenance", d: "Entretien régulier, déneigement, ménage, inspection — pour garder votre propriété en bon état." },
          ].map((c) => (
            <div key={c.t} className="rounded-xl border border-border bg-card p-5">
              <c.icon className="h-6 w-6 text-accent" />
              <h3 className="mt-3 text-lg font-bold">{c.t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{c.d}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* HOW IT WORKS */}
      <Section className="bg-primary text-primary-foreground" >
        <div id="comment-ca-marche">
          <div className="mb-10 max-w-2xl">
            <p className="eyebrow mb-3">Comment ça marche</p>
            <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Trois étapes. C'est tout.</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {[
              { n: "01", t: "Décrivez votre besoin", d: "Quelques questions simples, une décision à la fois. Aucun jargon technique requis." },
              { n: "02", t: "Nous identifions la bonne solution", d: "Votre demande est analysée et orientée vers le service approprié à votre situation." },
              { n: "03", t: "Mise en relation en préparation", d: "Une fois les intégrations validées, l'orientation vers les professionnels pourra être activée selon votre secteur." },
            ].map((s) => (
              <div key={s.n} className="rounded-xl border border-primary-foreground/15 p-6">
                <span className="font-display text-4xl font-extrabold text-accent">{s.n}</span>
                <h3 className="mt-3 text-xl font-bold">{s.t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-primary-foreground/70">{s.d}</p>
              </div>
            ))}
          </div>
          <div className="mt-8">
            <Link to="/demande" className="btn-cta">Commencer maintenant</Link>
          </div>
        </div>
      </Section>

      {/* SERVICES GRID */}
      <Section>
        <SectionTitle eyebrow="Services" title="Un seul endroit pour vos besoins de propriété" sub="Résidentiel, locatif ou commercial — décrivez votre besoin, on s'occupe de l'orientation." />
        <div className="flex flex-wrap gap-2.5">
          {SERVICES.map((s) => (
            <Link
              key={s}
              to={s === "Plomberie" ? "/services/plomberie" : "/services"}
              className="rounded-full border border-border bg-card px-4 py-2 text-sm font-semibold text-foreground transition-colors hover:border-accent hover:text-accent"
            >
              {s}
            </Link>
          ))}
        </div>
      </Section>

      {/* PROBLEM-FIRST */}
      <Section className="bg-secondary/40">
        <SectionTitle eyebrow="Par problème" title="Vous ne savez pas quel professionnel appeler?" sub="C'est normal. Décrivez le problème — pas besoin de connaître le métier." />
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {PROBLEMS.map((p) => (
            <Link
              key={p}
              to="/demande"
              onClick={() => {
                rememberRequestEntryAttribution();
                rememberContextualRequestDraft({ need: "J'ai un problème", description: p });
              }}
              className="rounded-xl border border-border bg-card p-4 text-sm font-semibold leading-snug transition-colors hover:border-accent"
            >
              « {p} »
            </Link>
          ))}
        </div>
        <div className="mt-6">
          <Link to="/demande" className="btn-cta">Décrire mon problème</Link>
        </div>
      </Section>

      {/* TRUST */}
      <Section>
        <SectionTitle title="Une façon simple de commencer votre projet." />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            "Décrivez votre besoin en quelques étapes",
            "Votre demande peut être orientée vers le service approprié",
            "Service disponible pour plusieurs types de propriétés",
            "Expérience pensée pour le Québec",
          ].map((t) => (
            <div key={t} className="flex items-start gap-3 rounded-xl border border-border bg-card p-5">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
              <p className="text-sm font-semibold leading-snug">{t}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* LOCAL */}
      <Section className="bg-secondary/40">
        <SectionTitle eyebrow="Régions" title="Des services près de chez vous" sub="Montréal, la Rive-Sud, la Rive-Nord et partout au Québec." />
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {CITIES.map((c) => (
            <Link
              key={c}
              to="/demande"
              onClick={() => {
                rememberRequestEntryAttribution();
                rememberContextualRequestDraft({ need: "Je cherche un service", city: c });
              }}
              className="flex items-center gap-2 rounded-xl border border-border bg-card px-4 py-3.5 text-sm font-semibold transition-colors hover:border-accent"
            >
              <MapPin className="h-4 w-4 text-accent" /> {c}
            </Link>
          ))}
        </div>
      </Section>

      {/* PROFESSIONALS */}
      <Section>
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <p className="eyebrow mb-3">Professionnels</p>
            <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Vous offrez des services?</h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Recevez des occasions de projets correspondant à vos services et à votre secteur.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Link to="/professionnels" className="btn-cta">Rejoindre R2F</Link>
              <Link to="/professionnels" className="btn-outline">Découvrir comment ça fonctionne</Link>
            </div>
          </div>
          <img
            src={proImg}
            alt="Un entrepreneur devant sa camionnette de service dans un quartier résidentiel de Montréal"
            width={1280}
            height={960}
            loading="lazy"
            className="w-full rounded-xl border border-border object-cover"
          />
        </div>
      </Section>

      {/* GUIDES + ADVICE */}
      <Section className="bg-secondary/40">
        <SectionTitle eyebrow="Planification" title="Planifiez votre projet" sub="Comparez vos offres vous-même : les guides de prix détaillés sont encore en préparation." />
        <Link
          to="/comparer-soumissions"
          className="mb-6 flex flex-col gap-4 rounded-xl border-2 border-accent bg-card p-6 transition-colors hover:bg-secondary/60 sm:flex-row sm:items-center sm:justify-between"
        >
          <div>
            <p className="eyebrow mb-2">Comparateur gratuit — disponible</p>
            <h3 className="text-xl font-extrabold">Comparez jusqu'à trois soumissions de travaux</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Vos prix, délais et vérifications, réunis en une seule page. Sans compte et sans envoi.
            </p>
          </div>
          <span className="inline-flex items-center gap-2 text-sm font-bold text-accent">
            Comparer mes offres <ArrowRight className="h-4 w-4" />
          </span>
        </Link>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {["Prix d'un plombier", "Prix d'un électricien", "Prix d'une rénovation de cuisine", "Prix d'une salle de bain", "Prix d'une toiture", "Prix d'un grand ménage"].map((g) => (
            <div key={g} className="rounded-xl border border-border bg-card p-5">
              <h3 className="font-bold">{g}</h3>
              <p className="mt-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Guide à venir</p>
            </div>
          ))}
        </div>
        <div className="mt-12">
          <h3 className="mb-6 text-2xl font-extrabold tracking-tight">Conseils pour votre propriété</h3>
          <div className="grid gap-4 md:grid-cols-3">
            <Link to="/conseils" className="rounded-xl border border-border bg-card p-6 transition-colors hover:border-accent md:row-span-1">
              <p className="eyebrow mb-2">Entretien</p>
              <h4 className="text-lg font-bold leading-snug">Préparer sa maison pour l'hiver québécois</h4>
              <p className="mt-2 text-sm text-muted-foreground">Les vérifications essentielles avant le premier gel.</p>
            </Link>
            {[
              { c: "Urgences", t: "Que faire en cas de fuite d'eau?" },
              { c: "Budget", t: "Comment planifier un budget de rénovation" },
            ].map((a) => (
              <Link key={a.t} to="/conseils" className="rounded-xl border border-border bg-card p-6 transition-colors hover:border-accent">
                <p className="eyebrow mb-2">{a.c}</p>
                <h4 className="text-lg font-bold leading-snug">{a.t}</h4>
              </Link>
            ))}
          </div>
        </div>
      </Section>

      {/* FINAL CTA */}
      <Section className="bg-primary">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-extrabold tracking-tight text-primary-foreground sm:text-4xl">
            Vous avez quelque chose à réparer, améliorer ou entretenir?
          </h2>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link to="/demande" className="btn-cta">Décrire mon besoin</Link>
            <Link to="/services" className="inline-flex items-center justify-center rounded-md border border-primary-foreground/30 px-6 py-3.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-foreground/10">
              Explorer les services
            </Link>
          </div>
          <p className="mt-6 flex items-center justify-center gap-2 text-sm text-primary-foreground/70">
            <Phone className="h-4 w-4" /> Parlez-nous de votre besoin — <a href={PHONE_HREF} className="font-semibold text-accent">{PHONE}</a>
          </p>
        </div>
      </Section>

      <Footer />
    </div>
  );
}
