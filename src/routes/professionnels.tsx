import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Section, SectionTitle } from "@/components/Blocks";
import proImg from "@/assets/pro-r2f.jpg";
import { PHONE_HREF } from "@/lib/data";

export const Route = createFileRoute("/professionnels")({
  head: () => ({
    meta: [
      { title: "Professionnels — Programme partenaire en préparation | R2F" },
      { name: "description", content: "Entrepreneurs et professionnels : découvrez le futur programme partenaire R2F, actuellement en préparation." },
      { property: "og:title", content: "Rejoindre R2F — Professionnels" },
      { property: "og:description", content: "Programme partenaire R2F en préparation." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Professionnels,
});

function Professionnels() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <Section className="border-b border-border bg-primary text-primary-foreground">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <p className="eyebrow mb-3">Professionnels</p>
            <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">
              Programme partenaire R2F en préparation.
            </h1>
            <p className="mt-4 max-w-md text-lg text-primary-foreground/70">
              L'inscription professionnelle et la transmission automatique des projets ne sont pas encore activées. Contactez notre équipe pour en discuter.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href={PHONE_HREF} className="btn-cta">Parler à l'équipe R2F <ArrowRight className="h-4 w-4" /></a>
            </div>
          </div>
          <img
            src={proImg}
            alt="Un entrepreneur devant sa camionnette de service"
            width={1280}
            height={960}
            loading="lazy"
            className="w-full rounded-xl border border-primary-foreground/15 object-cover"
          />
        </div>
      </Section>

      <Section>
        <SectionTitle title="Comment ça fonctionne" />
        <p className="mb-6 text-sm text-muted-foreground">L'inscription autonome est en préparation. Pour devenir partenaire, communiquez avec notre équipe par téléphone.</p>
        <div className="grid gap-6 md:grid-cols-3">
          {[
            { n: "01", t: "Choisissez vos services", d: "Indiquez les types de travaux que vous offrez : plomberie, électricité, ménage, toiture, HVAC et plus." },
            { n: "02", t: "Choisissez votre territoire", d: "Définissez les secteurs où vous voulez recevoir des occasions." },
            { n: "03", t: "Recevez des occasions", d: "Une fois l'intégration TAKATAK/FLEXS autorisée et active, les occasions pourront être proposées selon votre secteur." },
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
        <SectionTitle title="Pour qui?" />
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {["Entrepreneurs généraux", "Plombiers", "Électriciens", "Services de ménage", "Couvreurs", "Techniciens HVAC", "Peintres", "Paysagistes"].map((p) => (
            <div key={p} className="flex items-center gap-2 rounded-xl border border-border bg-card px-4 py-3.5 text-sm font-semibold">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-accent" /> {p}
            </div>
          ))}
        </div>
        <div className="mt-8">
          <a href={PHONE_HREF} className="btn-cta">Nous contacter <ArrowRight className="h-4 w-4" /></a>
        </div>
      </Section>
      <Footer />
    </div>
  );
}
