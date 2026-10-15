import { Link } from "@tanstack/react-router";
import { Menu, X, Phone } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { PHONE, PHONE_HREF } from "@/lib/data";

const NAV = [
  { label: "Services", to: "/services" },
  { label: "Comment ça marche", to: "/#comment-ca-marche" },
  { label: "Conseils", to: "/conseils" },
  { label: "À propos", to: "/a-propos" },
];

export function Logo() {
  return (
    <Link to="/" className="flex items-center gap-2" aria-label="R2F RAPIDE2FIX — Accueil">
      <span className="flex h-9 w-9 items-center justify-center rounded-md bg-primary font-display text-sm font-800 font-extrabold text-primary-foreground">
        R2F
      </span>
      <span className="font-display text-lg font-extrabold tracking-tight text-foreground">
        RAPIDE<span className="text-accent">2</span>FIX
      </span>
    </Link>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        menuButton.current?.focus();
      }
    };
    document.addEventListener("keydown", onEscape);
    return () => document.removeEventListener("keydown", onEscape);
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur">
      <div className="container-site flex h-16 items-center justify-between gap-4">
        <Logo />

        <nav className="hidden items-center gap-6 lg:flex" aria-label="Navigation principale">
          {NAV.map((item) => (
            <Link
              key={item.label}
              to={item.to}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Link to="/connexion" className="text-sm font-medium text-foreground hover:text-accent">
            Connexion
          </Link>
          <Link
            to="/professionnels"
            className="rounded-md border border-border px-3 py-2 text-sm font-semibold text-foreground transition-colors hover:bg-secondary"
          >
            Je suis professionnel
          </Link>
          <Link to="/demande" className="btn-cta !py-2.5">
            Obtenir de l'aide
          </Link>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <a href={PHONE_HREF} aria-label={`Appeler ${PHONE}`} className="flex h-10 w-10 items-center justify-center rounded-md border border-border">
            <Phone className="h-4 w-4" />
          </a>
          <Link to="/demande" className="btn-cta !px-4 !py-2.5 text-sm">
            Aide
          </Link>
          <button
            ref={menuButton}
            type="button"
            onClick={() => setOpen((current) => !current)}
            aria-expanded={open}
            aria-controls="r2f-mobile-menu"
            aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
            className="flex h-10 w-10 items-center justify-center rounded-md border border-border"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <nav
        id="r2f-mobile-menu"
        hidden={!open}
        className="border-t border-border bg-background lg:hidden"
        aria-label="Menu mobile"
      >
          <div className="container-site flex flex-col gap-1 py-4">
            {NAV.map((item) => (
              <Link
                key={item.label}
                to={item.to}
                onClick={() => setOpen(false)}
                className="rounded-md px-3 py-3 text-base font-medium text-foreground hover:bg-secondary"
              >
                {item.label}
              </Link>
            ))}
            <Link to="/professionnels" onClick={() => setOpen(false)} className="rounded-md px-3 py-3 text-base font-medium text-foreground hover:bg-secondary">
              Je suis professionnel
            </Link>
            <Link to="/connexion" onClick={() => setOpen(false)} className="rounded-md px-3 py-3 text-base font-medium text-foreground hover:bg-secondary">
              Connexion
            </Link>
          </div>
      </nav>
    </header>
  );
}
