import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, ClipboardCheck, ExternalLink, Printer, RotateCcw, ShieldCheck } from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Section } from "@/components/Blocks";
import { compareQuoteTotals, formatQuoteCents, parseQuoteTotal } from "@/lib/quote-comparison";

export const Route = createFileRoute("/comparer-soumissions")({
  head: () => ({
    meta: [
      { title: "Comparer trois soumissions — outil gratuit R2F RAPIDE2FIX" },
      {
        name: "description",
        content: "Comparez vous-même jusqu'à trois soumissions de travaux au Québec : prix, détails écrits, licences, assurances, calendrier et garanties. Aucun renseignement transmis.",
      },
      { property: "og:title", content: "Comparateur de soumissions — R2F RAPIDE2FIX" },
      { property: "og:description", content: "Un comparateur indépendant, privé et sans inscription pour les travaux de propriété." },
      { property: "og:type", content: "website" },
    ],
  }),
  component: CompareQuotes,
});

type CheckKey = "scope" | "licence" | "insurance" | "calendar" | "warranty";
type Quote = {
  total: string;
  startDate: string;
} & Record<CheckKey, boolean>;

const ITEMS: { key: CheckKey; label: string }[] = [
  { key: "scope", label: "Travaux, matériaux et exclusions détaillés par écrit" },
  { key: "licence", label: "Licence pertinente vérifiée par moi-même, si requise" },
  { key: "insurance", label: "Preuve d'assurance vérifiée, si applicable" },
  { key: "calendar", label: "Dates et conditions de réalisation écrites" },
  { key: "warranty", label: "Garantie et modalités de paiement précisées" },
];

const newQuotes = (): Quote[] =>
  Array.from({ length: 3 }, () => ({
    total: "",
    startDate: "",
    scope: false,
    licence: false,
    insurance: false,
    calendar: false,
    warranty: false,
  }));

function CompareQuotes() {
  const [quotes, setQuotes] = useState<Quote[]>(newQuotes);
  const result = compareQuoteTotals(quotes.map((quote) => quote.total));

  function change<K extends keyof Quote>(position: number, key: K, value: Quote[K]) {
    setQuotes((previous) =>
      previous.map((quote, index) => (index === position ? { ...quote, [key]: value } : quote)),
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <Section className="border-b border-border bg-secondary/40 !pb-12">
        <Link to="/conseils" className="mb-5 inline-flex items-center gap-2 text-sm font-semibold text-accent hover:underline">
          <ArrowLeft className="h-4 w-4" /> Retour aux conseils
        </Link>
        <p className="eyebrow mb-3">Outil propriétaire gratuit</p>
        <h1 className="max-w-3xl text-4xl font-extrabold tracking-tight sm:text-5xl">
          Comparez vos soumissions, pas seulement les prix.
        </h1>
        <p className="mt-5 max-w-3xl text-lg leading-relaxed text-muted-foreground">
          Saisissez jusqu'à trois offres que vous avez réellement reçues. Comparez leur montant,
          les délais annoncés et les points à confirmer avant de confier vos travaux à un entrepreneur.
        </p>
        <div className="mt-6 flex flex-wrap gap-3 text-sm font-semibold">
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2">
            <ShieldCheck className="h-4 w-4 text-accent" /> Sans compte et sans transmission
          </span>
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2">
            <ClipboardCheck className="h-4 w-4 text-accent" /> Données uniquement dans cette page
          </span>
        </div>
      </Section>

      <Section>
        <div className="mb-8 max-w-3xl">
          <h2 className="text-2xl font-extrabold">Vos trois offres</h2>
          <p className="mt-2 text-muted-foreground">
            Utilisez le montant total <strong>taxes comprises</strong> pour toutes les offres. Un écart de prix
            ne signifie pas que les travaux, les matériaux ou la couverture sont équivalents.
          </p>
        </div>

        <div className="grid gap-5 lg:grid-cols-3">
          {quotes.map((quote, index) => {
            const totalCents = parseQuoteTotal(quote.total);
            const completed = ITEMS.filter(({ key }) => quote[key]).length;
            const lowest =
              totalCents !== null &&
              result.enteredCount >= 2 &&
              result.lowestPositions.includes(index);

            return (
              <section
                key={index}
                aria-labelledby={`offre-${index}`}
                className={`rounded-xl border-2 bg-card p-5 sm:p-6 ${lowest ? "border-accent" : "border-border"}`}
              >
                <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                  <h3 id={`offre-${index}`} className="text-xl font-extrabold">
                    Offre {String.fromCharCode(65 + index)}
                  </h3>
                  {lowest && (
                    <span className="rounded-full bg-secondary px-3 py-1 text-xs font-semibold text-foreground">
                      Montant le plus bas saisi
                    </span>
                  )}
                </div>

                <label htmlFor={`quote-total-${index}`} className="mb-1.5 block text-sm font-bold">
                  Montant total, taxes incluses ($ CA)
                </label>
                <input
                  id={`quote-total-${index}`}
                  type="text"
                  inputMode="decimal"
                  autoComplete="off"
                  maxLength={18}
                  placeholder="Ex. 12500,00"
                  value={quote.total}
                  onChange={(event) => change(index, "total", event.target.value)}
                  aria-invalid={Boolean(quote.total.trim()) && totalCents === null}
                  aria-describedby={`quote-total-help-${index}`}
                  className="w-full rounded-lg border-2 border-input bg-background px-3 py-3 text-base focus:border-accent focus:outline-none"
                />
                <p id={`quote-total-help-${index}`} className="mt-1.5 min-h-9 text-xs text-muted-foreground">
                  {quote.total.trim() && totalCents === null
                    ? "Entrez un montant positif valide, avec au maximum deux décimales."
                    : totalCents !== null
                      ? `Montant retenu : ${formatQuoteCents(totalCents)}`
                      : "Saisie facultative. Aucun montant inventé."}
                </p>

                <label htmlFor={`quote-date-${index}`} className="mb-1.5 mt-4 block text-sm font-bold">
                  Délai ou date prévus
                </label>
                <input
                  id={`quote-date-${index}`}
                  type="text"
                  maxLength={80}
                  autoComplete="off"
                  placeholder="Ex. Début dans trois semaines"
                  value={quote.startDate}
                  onChange={(event) => change(index, "startDate", event.target.value)}
                  className="w-full rounded-lg border-2 border-input bg-background px-3 py-3 text-base focus:border-accent focus:outline-none"
                />

                <fieldset className="mt-6">
                  <legend className="text-sm font-extrabold">
                    Points que vous avez vous-même confirmés
                  </legend>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {completed} sur {ITEMS.length} points cochés. Cela ne signifie pas que R2F a vérifié l'entrepreneur.
                  </p>
                  <div className="mt-3 space-y-3">
                    {ITEMS.map((item) => (
                      <label key={item.key} className="flex cursor-pointer items-start gap-3 text-sm leading-snug">
                        <input
                          type="checkbox"
                          checked={quote[item.key]}
                          onChange={(event) => change(index, item.key, event.target.checked)}
                          className="mt-0.5 h-4 w-4 shrink-0 accent-accent"
                        />
                        <span>{item.label}</span>
                      </label>
                    ))}
                  </div>
                </fieldset>
              </section>
            );
          })}
        </div>

        <div className="mt-8 rounded-xl border border-border bg-secondary/40 p-6 sm:p-8" aria-live="polite">
          <h2 className="text-2xl font-extrabold">Lecture de vos montants</h2>
          {result.enteredCount >= 2 &&
            result.lowestCents !== null &&
            result.highestCents !== null &&
            result.spreadCents !== null ? (
              <div className="mt-5 grid gap-4 sm:grid-cols-3">
                <div className="rounded-lg bg-card p-4">
                  <p className="text-sm text-muted-foreground">Plus bas montant saisi</p>
                  <p className="mt-1 text-xl font-extrabold">{formatQuoteCents(result.lowestCents)}</p>
                </div>
                <div className="rounded-lg bg-card p-4">
                  <p className="text-sm text-muted-foreground">Plus haut montant saisi</p>
                  <p className="mt-1 text-xl font-extrabold">{formatQuoteCents(result.highestCents)}</p>
                </div>
                <div className="rounded-lg bg-card p-4">
                  <p className="text-sm text-muted-foreground">Écart entre ces montants</p>
                  <p className="mt-1 text-xl font-extrabold">{formatQuoteCents(result.spreadCents)}</p>
                </div>
              </div>
            ) : (
              <p className="mt-3 text-muted-foreground">
                Ajoutez au moins deux montants valides pour afficher leur écart.
              </p>
            )}
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
            Cet outil ne classe pas la qualité des entrepreneurs et ne constitue ni une
            recommandation, ni une certification, ni une garantie de prix. Confirmez notamment
            les inclusions, les exclusions et les conditions de paiement par écrit.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <button type="button" className="btn-outline" onClick={() => setQuotes(newQuotes())}>
              <RotateCcw className="h-4 w-4" /> Effacer les trois offres
            </button>
            <button type="button" className="btn-outline" onClick={() => window.print()}>
              <Printer className="h-4 w-4" /> Imprimer ma comparaison
            </button>
          </div>
        </div>

        <aside className="mt-8 rounded-xl border border-border bg-card p-6 sm:p-8">
          <h2 className="text-xl font-extrabold">Avant de signer un contrat au Québec</h2>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            Vérifiez vous-même, lorsque les travaux l'exigent, que la licence couvre le type
            de travaux et qu'elle est valide auprès de la Régie du bâtiment du Québec.
            Demandez des pièces écrites pour l'assurance, l'étendue des travaux et la garantie.
          </p>
          <a
            href="https://www.rbq.gouv.qc.ca/"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-accent hover:underline"
          >
            Consulter le site officiel de la RBQ
            <ExternalLink className="h-4 w-4" />
          </a>
          <p className="mt-3 text-xs text-muted-foreground">
            R2F ne vérifie pas ces licences automatiquement dans cet outil, ne fournit pas
            de soumissions et n'offre aucune garantie des travaux par cette page.
            Aucun contenu n'est sauvegardé ou envoyé à R2F par le comparateur.
          </p>
        </aside>

        <div className="mt-10 flex flex-wrap gap-3">
          <Link to="/demande" className="btn-cta">
            Décrire un besoin de service <ArrowRight className="h-4 w-4" />
          </Link>
          <Link to="/conseils" className="btn-outline">Voir les conseils</Link>
        </div>
      </Section>
      <Footer />
    </div>
  );
}
