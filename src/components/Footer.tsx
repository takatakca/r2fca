import { Link } from "@tanstack/react-router";
import { ADDRESS, PHONE, PHONE_HREF } from "@/lib/data";
import { rememberRequestEntryAttribution, rememberContextualRequestDraft } from "@/lib/takatak/r2f-input";

const COLS: { title: string; links: { label: string; to: string }[] }[] = [
  {
    title: "R2F",
    links: [
      { label: "À propos", to: "/a-propos" },
      { label: "Comment ça marche", to: "/#comment-ca-marche" },
      { label: "Contact", to: "/contact" },
    ],
  },
  {
    title: "Services",
    links: [
      { label: "Plomberie", to: "/services/plomberie" },
      { label: "Électricité", to: "/services" },
      { label: "Ménage", to: "/services" },
      { label: "Rénovation", to: "/services" },
      { label: "Toiture", to: "/services" },
      { label: "Tous les services", to: "/services" },
    ],
  },
  {
    title: "Propriétaires",
    links: [
      { label: "Décrire mon besoin", to: "/demande" },
      { label: "Trouver un service", to: "/services" },
      { label: "Conseils", to: "/conseils" },
      { label: "FAQ", to: "/contact" },
    ],
  },
  {
    title: "Professionnels",
    links: [
      { label: "Rejoindre R2F", to: "/professionnels" },
      { label: "Connexion", to: "/connexion" },
      { label: "Comment ça marche", to: "/professionnels" },
    ],
  },
  {
    title: "Régions",
    links: [
      { label: "Montréal", to: "/demande" },
      { label: "Laval", to: "/demande" },
      { label: "Longueuil", to: "/demande" },
      { label: "Québec", to: "/demande" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-border bg-primary text-primary-foreground">
      <div className="container-site py-12">
        <div className="grid gap-10 md:grid-cols-[1.2fr_repeat(5,1fr)]">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <span className="flex h-9 w-9 items-center justify-center rounded-md bg-accent font-display text-sm font-extrabold text-accent-foreground">
                R2F
              </span>
              <span className="font-display text-lg font-extrabold tracking-tight">
                RAPIDE<span className="text-accent">2</span>FIX
              </span>
            </div>
            <p className="max-w-xs text-sm text-primary-foreground/70">
              Un problème? Un projet? Décrivez votre besoin et trouvez la bonne solution pour votre propriété.
            </p>
            <div className="space-y-1 text-sm text-primary-foreground/80">
              <p>{ADDRESS}</p>
              <a href={PHONE_HREF} className="block font-semibold hover:text-accent">{PHONE}</a>
            </div>
          </div>
          {COLS.map((col) => (
            <div key={col.title}>
              <h3 className="mb-3 text-xs font-bold uppercase tracking-widest text-primary-foreground/60">
                {col.title}
              </h3>
              <ul className="space-y-2">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link
                      to={l.to}
                      onClick={() => {
                        if (col.title === "Régions") {
                          rememberRequestEntryAttribution();
                          rememberContextualRequestDraft({ need: "Je cherche un service", city: l.label });
                        }
                      }}
                      className="text-sm text-primary-foreground/80 transition-colors hover:text-accent"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-primary-foreground/15 pt-6 text-xs text-primary-foreground/60 md:flex-row md:items-center">
          <p>© 2026 R2F RAPIDE2FIX — r2f.ca</p>
          <div className="flex gap-5">
            <Link to="/confidentialite" className="hover:text-accent">Confidentialité et exercice de vos droits · Privacy and your rights · Privacidad y sus derechos</Link>
            <Link to="/contact" className="hover:text-accent">Questions sur les conditions / Terms</Link>
          </div>
          <p className="font-semibold">Service en français</p>
        </div>
      </div>
    </footer>
  );
}
