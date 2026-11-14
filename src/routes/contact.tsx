import { createFileRoute, Link } from "@tanstack/react-router";
import { Phone, MapPin } from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Section, Faq } from "@/components/Blocks";
import { ADDRESS, PHONE, PHONE_HREF } from "@/lib/data";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — R2F RAPIDE2FIX" },
      { name: "description", content: "Contactez R2F RAPIDE2FIX à LaSalle au (514) 444-8578 ou décrivez votre besoin en ligne." },
      { property: "og:title", content: "Contact — R2F RAPIDE2FIX" },
      { property: "og:description", content: "Coordonnées R2F et demande de service au Québec." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Contact,
});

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
            <p className="text-sm text-muted-foreground">
              Pour une demande de service, le plus rapide reste le{" "}
              <Link to="/demande" className="font-semibold text-accent hover:underline">formulaire en ligne</Link>.
            </p>
          </div>
          <div className="space-y-5 rounded-xl border border-border bg-card p-6 sm:p-8">
            <h2 className="text-xl font-bold">Faire une demande en ligne</h2>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Pour toute demande liée à vos travaux, utilisez le formulaire de service sécurisé.
              Il vous donnera une référence seulement si l'envoi est accepté.
            </p>
            <Link to="/demande" className="btn-cta w-full">Décrire mon besoin</Link>
            <p className="text-sm text-muted-foreground">
              Pour une urgence, appelez directement le <a href={PHONE_HREF} className="font-semibold text-accent hover:underline">{PHONE}</a>.
            </p>
          </div>
        </div>
        <div className="mt-16">
          <h2 className="mb-6 text-2xl font-extrabold tracking-tight">Questions fréquentes</h2>
          <Faq items={[
            { q: "Comment soumettre une demande de service?", a: "Utilisez le formulaire « Décrire mon besoin » : quelques étapes simples, une décision à la fois." },
            { q: "Quelles régions desservez-vous?", a: "Montréal, Laval, Longueuil, Brossard, Terrebonne, Repentigny, Québec, Gatineau, Sherbrooke, Trois-Rivières et plus." },
            { q: "Comment obtenir de l’aide?", a: "Vous pouvez décrire votre besoin dans le formulaire ou appeler le numéro indiqué. Les heures de réponse ne sont pas garanties." },
            { q: "Je suis un professionnel, comment rejoindre R2F?", a: "Visitez la page Professionnels pour découvrir comment recevoir des occasions de projets dans votre secteur." },
          ]} />
        </div>
      </Section>
      <Footer />
    </div>
  );
}
