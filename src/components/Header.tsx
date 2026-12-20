import { Link } from "@tanstack/react-router";
import { Menu, X, Phone } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { PHONE, PHONE_HREF } from "@/lib/data";

type Language = "fr" | "en" | "es";
const labels = {
  fr: ["Services", "Comment ça marche", "Conseils", "À propos", "Connexion", "Je suis professionnel", "Obtenir de l'aide", "Aide", "Navigation principale", "Menu mobile", "Fermer le menu", "Ouvrir le menu", "Appeler"],
  en: ["Services", "How it works", "Advice", "About", "Sign in", "I am a professional", "Get help", "Help", "Main navigation", "Mobile menu", "Close menu", "Open menu", "Call"],
  es: ["Servicios", "Cómo funciona", "Consejos", "Acerca de", "Iniciar sesión", "Soy profesional", "Obtener ayuda", "Ayuda", "Navegación principal", "Menú móvil", "Cerrar menú", "Abrir menú", "Llamar"],
} as const;
function isLanguage(value: unknown): value is Language {
  return value === "fr" || value === "en" || value === "es";
}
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
  const [language, setLanguage] = useState<Language>("fr");
  useEffect(() => {
    let saved: string | null = null;
    try { saved = localStorage.getItem("r2f-language"); } catch { /* storage unavailable */ }
    const browser = navigator.language.toLowerCase().split("-")[0];
    const next = isLanguage(saved) ? saved : isLanguage(browser) ? browser : "fr";
    setLanguage(next);
    document.documentElement.lang = next;
  }, []);
  function changeLanguage(next: Language) {
    setLanguage(next);
    document.documentElement.lang = next;
    try { localStorage.setItem("r2f-language", next); } catch { /* storage unavailable */ }
  }
  const t = labels[language];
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

        <nav className="hidden items-center gap-6 lg:flex" aria-label={t[8]}>
          {NAV.map((item, index) => (
            <Link
              key={t[index]}
              to={item.to}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              {t[index]}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Link to="/connexion" className="text-sm font-medium text-foreground hover:text-accent">
            {t[4]}
          </Link>
          <Link
            to="/professionnels"
            className="rounded-md border border-border px-3 py-2 text-sm font-semibold text-foreground transition-colors hover:bg-secondary"
          >
            {t[5]}
          </Link>
          <Link to="/demande" className="btn-cta !py-2.5">
            {t[6]}
          </Link>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <a href={PHONE_HREF} aria-label={`${t[12]} ${PHONE}`} className="flex h-10 w-10 items-center justify-center rounded-md border border-border">
            <Phone className="h-4 w-4" />
          </a>
          <Link to="/demande" className="btn-cta !px-4 !py-2.5 text-sm">
            {t[7]}
          </Link>
          <button
            ref={menuButton}
            type="button"
            onClick={() => setOpen((current) => !current)}
            aria-expanded={open}
            aria-controls="r2f-mobile-menu"
            aria-label={open ? t[10] : t[11]}
            className="flex h-10 w-10 items-center justify-center rounded-md border border-border"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <div className="container-site flex justify-end py-1">
        <select aria-label="Langue / Language / Idioma" value={language} onChange={(event) => { if (isLanguage(event.target.value)) changeLanguage(event.target.value); }} className="rounded-md border border-border bg-background px-2 py-1 text-sm">
          <option value="fr">FR</option><option value="en">EN</option><option value="es">ES</option>
        </select>
      </div>
      <nav
        id="r2f-mobile-menu"
        hidden={!open}
        className="border-t border-border bg-background lg:hidden"
        aria-label={t[9]}
      >
          <div className="container-site flex flex-col gap-1 py-4">
            {NAV.map((item, index) => (
              <Link
                key={t[index]}
                to={item.to}
                onClick={() => setOpen(false)}
                className="rounded-md px-3 py-3 text-base font-medium text-foreground hover:bg-secondary"
              >
                {t[index]}
              </Link>
            ))}
            <Link to="/professionnels" onClick={() => setOpen(false)} className="rounded-md px-3 py-3 text-base font-medium text-foreground hover:bg-secondary">
              {t[5]}
            </Link>
            <Link to="/connexion" onClick={() => setOpen(false)} className="rounded-md px-3 py-3 text-base font-medium text-foreground hover:bg-secondary">
              {t[4]}
            </Link>
          </div>
      </nav>
    </header>
  );
}
