import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { MessageCircle, X, Phone } from "lucide-react";
import { PHONE_HREF } from "@/lib/data";

type Language = "fr" | "en" | "es";
const COPY = {
  fr: { open: "Besoin d'aide?", close: "Fermer l'aide", title: "Comment pouvons-nous vous aider?", call: "Appeler R2F", contact: "Nous contacter" },
  en: { open: "Need help?", close: "Close help", title: "How can we help?", call: "Call R2F", contact: "Contact us" },
  es: { open: "¿Necesita ayuda?", close: "Cerrar ayuda", title: "¿Cómo podemos ayudarle?", call: "Llamar a R2F", contact: "Contactarnos" },
} as const;

export function HelpBubble() {
  const [language, setLanguage] = useState<Language>("fr");
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const sync = () => {
      const value = document.documentElement.lang.slice(0, 2);
      if (value === "fr" || value === "en" || value === "es") setLanguage(value);
    };
    sync();
    const observer = new MutationObserver(sync);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
    return () => observer.disconnect();
  }, []);
  const t = COPY[language];
  return (
    <div className="fixed right-4 bottom-20 z-40 md:bottom-6" style={{ bottom: "calc(env(safe-area-inset-bottom, 0px) + 5rem)" }}>
      {open && (
        <section className="mb-3 w-[min(18rem,calc(100vw-2rem))] rounded-xl border border-border bg-card p-4 shadow-xl" aria-label={t.title}>
          <div className="mb-3 flex items-center justify-between gap-3">
            <h2 className="text-sm font-bold">{t.title}</h2>
            <button type="button" onClick={() => setOpen(false)} aria-label={t.close} className="rounded-md p-1 hover:bg-secondary"><X size={18} /></button>
          </div>
          <div className="grid gap-2">
            <a href={PHONE_HREF} className="btn-cta flex items-center justify-center gap-2"><Phone size={16}/>{t.call}</a>
            <Link to="/contact" onClick={() => setOpen(false)} className="btn-outline flex items-center justify-center">{t.contact}</Link>
          </div>
        </section>
      )}
      <button type="button" aria-expanded={open} aria-label={open ? t.close : t.open} onClick={() => setOpen((value) => !value)} className="ml-auto flex min-h-11 items-center gap-2 rounded-full border border-border bg-card px-4 py-3 text-sm font-semibold text-foreground shadow-lg transition hover:border-accent hover:text-accent">
        {open ? <X size={18}/> : <MessageCircle size={18}/>}
        <span>{t.open}</span>
      </button>
    </div>
  );
}
