import { createFileRoute, Link } from "@tanstack/react-router";
import { ShieldCheck, Phone } from "lucide-react";
import { Logo } from "@/components/Header";
import { PHONE, PHONE_HREF } from "@/lib/data";

export const Route = createFileRoute("/connexion")({
  head: () => ({
    meta: [
      { title: "Accès professionnel — R2F RAPIDE2FIX" },
      { name: "description", content: "Informations sur l'activation de l'accès professionnel R2F." },
      { name: "robots", content: "noindex, nofollow" },
      { property: "og:title", content: "Accès professionnel — R2F RAPIDE2FIX" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Connexion,
});

function Connexion() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-secondary/40 px-4 py-12">
      <div className="w-full max-w-md">
        <div className="mb-8 flex justify-center"><Logo /></div>
        <div className="space-y-5 rounded-xl border border-border bg-card p-8">
          <ShieldCheck className="h-8 w-8 text-accent" aria-hidden="true" />
          <h1 className="text-2xl font-extrabold tracking-tight">Accès professionnel en préparation</h1>
          <p className="text-sm leading-relaxed text-muted-foreground">
            L'authentification des comptes R2F par GROUPE TAKATAK n'est pas encore activée.
            Nous n'acceptons pas d'identifiants ni de création de compte sur cette page.
          </p>
          <a href={PHONE_HREF} className="btn-cta w-full"><Phone className="h-4 w-4" /> Nous joindre — {PHONE}</a>
          <Link to="/professionnels" className="btn-outline w-full">Découvrir l'espace professionnels</Link>
        </div>
        <p className="mt-6 text-center text-xs text-muted-foreground">
          Propulsé par <span className="font-bold">GROUPE TAKATAK</span>
        </p>
        <p className="mt-4 text-center text-sm">
          <Link to="/" className="font-semibold text-accent hover:underline">← Retour à l'accueil</Link>
        </p>
      </div>
    </div>
  );
}
