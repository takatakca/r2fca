import { createFileRoute, Link } from "@tanstack/react-router";
import { Phone, MapPin, Clock } from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Section, Faq } from "@/components/Blocks";
import { ADDRESS, PHONE, PHONE_HREF } from "@/lib/data";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — R2F RAPIDE2FIX" },
      { name: "description", content: "Contactez R2F RAPIDE2FIX : 55505 Rue Irwin, LaSalle QC — (514) 444-8578. Ouvert 24 heures." },
      { property: "og:title", content: "Contact — R2F RAPIDE2FIX" },
      { property: "og:description", content: "Ouvert 24 heures — (514) 444-8578." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Contact,
});

const inputCls = "w-full rounded-lg border-2 border-input bg-card px-4 py-3.5 text-base placeholder:text-muted-foreground focus:border-accent focus:outline-none";

function Contact() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <Section className="border-b border-border bg-secondary/40 !pb-10">
        <p className="eyebrow mb-3">Contact</p>
        <h1 className="max-w-2xl text-4xl font-extrabold tracking-tight sm:text-5xl">Parlez-nous de votre besoin</h1>
      </Section>
      <Section>
        <div className="grid gap-10 lg:grid-cols-2">
          <div className="space-y-4">
            <a href={PHONE_HREF} className="flex items-center gap-4 rounded-xl border border-border bg-card p-5 transition-colors hover:border-accent">
              <Phone className="h-6 w-6 text-accent" />
              <div><p className="font-bold">{PHONE}</p><p className="text-sm text-muted-foreground">Appelez-nous directement</p></div>
            </a>
            <div className="flex items-center gap-4 rounded-xl border border-border bg-card p-5">
              <MapPin className="h-6 w-6 text-accent" />
              <div><p className="font-bold">{ADDRESS}</p><p className="text-sm text-muted-foreground">Notre adresse</p></div>
            </div>
            <div className="flex items-center gap-4 rounded-xl border border-border bg-card p-5">
              <Clock className="h-6 w-6 text-accent" />
              <div><p className="font-bold">Ouvert 24 heures</p><p className="text-sm text-muted-foreground">7 jours sur 7</p></div>
            </div>
            <p className="text-sm text-muted-foreground">
              Pour une demande de service, le plus rapide reste le{" "}
              <Link to="/demande" className="font-semibold text-accent hover:underline">formulaire en ligne</Link>.
            </p>
          </div>
          <form onSubmit={(e) => e.preventDefault()} className="space-y-4 rounded-xl border border-border bg-card p-6 sm:p-8">
            <h2 className="text-xl font-bold">Nous écrire</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <input placeholder="Prénom" className={inputCls} aria-label="Prénom" />
              <input placeholder="Nom" className={inputCls} aria-label="Nom" />
            </div>
            <input type="email" placeholder="Courriel" className={inputCls} aria-label="Courriel" />
            <textarea rows={4} placeholder="Votre message..." className={inputCls} aria-label="Votre message" />
            <button type="submit" className="btn-cta w-full">Envoyer le message</button>
          </form>
        </div>
        <div className="mt-16">
          <h2 className="mb-6 text-2xl font-extrabold tracking-tight">Questions fréquentes</h2>
          <Faq items={[
            { q: "Comment soumettre une demande de service?", a: "Utilisez le formulaire « Décrire mon besoin » : quelques étapes simples, une décision à la fois." },
            { q: "Quelles régions desservez-vous?", a: "Montréal, Laval, Longueuil, Brossard, Terrebonne, Repentigny, Québec, Gatineau, Sherbrooke, Trois-Rivières et plus." },
            { q: "Êtes-vous ouverts la fin de semaine?", a: "Oui — R2F est ouvert 24 heures, 7 jours sur 7." },
            { q: "Je suis un professionnel, comment rejoindre R2F?", a: "Visitez la page Professionnels pour découvrir comment recevoir des occasions de projets dans votre secteur." },
          ]} />
        </div>
      </Section>
      <Footer />
    </div>
  );
}
