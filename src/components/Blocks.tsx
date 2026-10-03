import { useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { ChevronDown } from "lucide-react";

export function Section({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <section className={`section-pad ${className}`}><div className="container-site">{children}</div></section>;
}

export function SectionTitle({ eyebrow, title, sub }: { eyebrow?: string; title: string; sub?: string }) {
  return (
    <div className="mb-10 max-w-2xl">
      {eyebrow && <p className="eyebrow mb-3">{eyebrow}</p>}
      <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">{title}</h2>
      {sub && <p className="mt-3 text-lg text-muted-foreground">{sub}</p>}
    </div>
  );
}

export function Faq({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="divide-y divide-border rounded-xl border border-border bg-card">
      {items.map((item, i) => (
        <div key={item.q}>
          <button
            type="button"
            onClick={() => setOpen(open === i ? null : i)}
            aria-expanded={open === i}
            className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-base font-semibold text-foreground"
          >
            {item.q}
            <ChevronDown className={`h-5 w-5 shrink-0 text-muted-foreground transition-transform ${open === i ? "rotate-180" : ""}`} />
          </button>
          {open === i && <p className="px-5 pb-5 text-sm leading-relaxed text-muted-foreground">{item.a}</p>}
        </div>
      ))}
    </div>
  );
}

export function CtaBlock({ title = "Vous avez quelque chose à réparer, améliorer ou entretenir?" }: { title?: string }) {
  return (
    <Section className="bg-primary">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-3xl font-extrabold tracking-tight text-primary-foreground sm:text-4xl">{title}</h2>
        <p className="mt-4 text-lg text-primary-foreground/70">
          Décrivez votre besoin en quelques étapes. C'est simple et rapide.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link to="/demande" className="btn-cta">Décrire mon besoin</Link>
          <Link
            to="/services"
            className="inline-flex items-center justify-center rounded-md border border-primary-foreground/30 px-6 py-3.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-foreground/10"
          >
            Explorer les services
          </Link>
        </div>
      </div>
    </Section>
  );
}
