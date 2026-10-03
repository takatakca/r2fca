import { createFileRoute, Link } from "@tanstack/react-router";
import { Mail, MessageSquare } from "lucide-react";
import { Logo } from "@/components/Header";

export const Route = createFileRoute("/connexion")({
  head: () => ({
    meta: [
      { title: "Connexion — R2F RAPIDE2FIX" },
      { name: "description", content: "Connectez-vous à votre compte R2F." },
      { property: "og:title", content: "Connexion — R2F RAPIDE2FIX" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Connexion,
});

function Connexion() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-secondary/40 px-4 py-12">
      <div className="w-full max-w-sm">
        <div className="mb-8 flex justify-center"><Logo /></div>
        <div className="rounded-xl border border-border bg-card p-8">
          <h1 className="text-center text-2xl font-extrabold tracking-tight">Connexion</h1>
          <p className="mt-2 text-center text-sm text-muted-foreground">Accédez à votre compte R2F</p>
          <div className="mt-6 space-y-3">
            <button type="button" className="btn-outline w-full">
              <svg className="h-4 w-4" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 11v3.6h5.1c-.5 2.4-2.6 3.6-5.1 3.6a5.6 5.6 0 1 1 0-11.2c1.4 0 2.7.5 3.7 1.4l2.7-2.7A9 9 0 1 0 12 21c5.2 0 8.9-3.7 8.9-9 0-.4 0-.8-.1-1.1H12z"/></svg>
              Continuer avec Google
            </button>
            <button type="button" className="btn-outline w-full"><Mail className="h-4 w-4" /> Continuer par courriel</button>
            <button type="button" className="btn-outline w-full"><MessageSquare className="h-4 w-4" /> Continuer par SMS</button>
          </div>
          <div className="my-5 flex items-center gap-3 text-xs text-muted-foreground">
            <span className="h-px flex-1 bg-border" /> ou <span className="h-px flex-1 bg-border" />
          </div>
          <button type="button" className="btn-cta w-full">Créer un compte</button>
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
