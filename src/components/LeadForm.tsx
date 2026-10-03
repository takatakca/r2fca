import { useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Camera, CheckCircle2 } from "lucide-react";
import { CATEGORIES } from "@/lib/data";

const NEEDS = ["J'ai un problème", "J'ai une urgence", "J'ai un projet", "J'ai besoin d'entretien", "Je cherche un service"];
const PROPERTIES = ["Maison", "Condo", "Duplex / Triplex", "Immeuble locatif", "Commerce", "Autre"];
const TIMING = ["Maintenant / urgent", "Dans les prochains jours", "Dans les prochaines semaines", "Je planifie seulement"];
const LANGS = ["Français", "English"];

const STEPS = [
  "Votre besoin", "Service", "Description", "Propriété",
  "Emplacement", "Délai", "Contact", "Confirmation",
];

type Data = {
  need: string; service: string; description: string; property: string;
  postal: string; city: string; timing: string;
  firstName: string; lastName: string; phone: string; email: string; lang: string;
};

const initial: Data = {
  need: "", service: "", description: "", property: "",
  postal: "", city: "", timing: "",
  firstName: "", lastName: "", phone: "", email: "", lang: "Français",
};

function OptionGrid({ options, value, onChange }: { options: string[]; value: string; onChange: (v: string) => void }) {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {options.map((o) => (
        <button
          key={o}
          type="button"
          onClick={() => onChange(o)}
          aria-pressed={value === o}
          className={`rounded-lg border-2 px-4 py-4 text-left text-base font-semibold transition-colors ${
            value === o
              ? "border-accent bg-accent/5 text-foreground"
              : "border-border bg-card text-foreground hover:border-primary/40"
          }`}
        >
          {o}
        </button>
      ))}
    </div>
  );
}

const inputCls =
  "w-full rounded-lg border-2 border-input bg-card px-4 py-3.5 text-base text-foreground placeholder:text-muted-foreground focus:border-accent focus:outline-none";

export function LeadForm() {
  const [step, setStep] = useState(0);
  const [data, setData] = useState<Data>(initial);
  const navigate = useNavigate();
  const set = (k: keyof Data) => (v: string) => setData((d) => ({ ...d, [k]: v }));

  const canContinue = [
    data.need !== "",
    data.service !== "",
    data.description.trim().length > 3,
    data.property !== "",
    data.postal.trim().length >= 3 && data.city.trim().length > 1,
    data.timing !== "",
    data.firstName.trim() && data.lastName.trim() && data.phone.trim().length >= 10 && data.email.includes("@"),
    true,
  ][step];

  const next = () => {
    if (step === 7) {
      navigate({ to: "/confirmation" });
      return;
    }
    setStep((s) => Math.min(s + 1, 7));
  };

  return (
    <div className="mx-auto w-full max-w-2xl">
      {/* Progress */}
      <div className="mb-8">
        <div className="mb-2 flex items-center justify-between text-xs font-semibold text-muted-foreground">
          <span>Étape {step + 1} de 8 — {STEPS[step]}</span>
          <span>{Math.round(((step + 1) / 8) * 100)}%</span>
        </div>
        <div className="h-2 overflow-hidden rounded-full bg-secondary">
          <div
            className="h-full rounded-full bg-accent transition-all duration-300"
            style={{ width: `${((step + 1) / 8) * 100}%` }}
          />
        </div>
      </div>

      <div className="rounded-xl border border-border bg-card p-6 sm:p-8">
        {step === 0 && (
          <div className="space-y-5">
            <h2 className="text-2xl font-bold">Comment peut-on vous aider?</h2>
            <OptionGrid options={NEEDS} value={data.need} onChange={set("need")} />
          </div>
        )}

        {step === 1 && (
          <div className="space-y-5">
            <h2 className="text-2xl font-bold">Quel type de service?</h2>
            <div className="grid max-h-80 gap-2 overflow-y-auto pr-1 sm:grid-cols-2">
              {CATEGORIES.map((c) => (
                <button
                  key={c.label}
                  type="button"
                  onClick={() => set("service")(c.label)}
                  aria-pressed={data.service === c.label}
                  className={`rounded-lg border-2 px-4 py-3 text-left text-sm font-semibold transition-colors ${
                    data.service === c.label
                      ? "border-accent bg-accent/5"
                      : "border-border bg-card hover:border-primary/40"
                  }`}
                >
                  {c.label}
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-5">
            <h2 className="text-2xl font-bold">Décrivez votre besoin</h2>
            <textarea
              value={data.description}
              onChange={(e) => set("description")(e.target.value)}
              rows={5}
              placeholder="Ex. : Ma toilette est bouchée depuis ce matin..."
              className={inputCls}
            />
            <button
              type="button"
              className="flex w-full items-center justify-center gap-2 rounded-lg border-2 border-dashed border-input px-4 py-6 text-sm font-semibold text-muted-foreground transition-colors hover:border-accent hover:text-foreground"
            >
              <Camera className="h-5 w-5" />
              Ajouter des photos (optionnel)
            </button>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-5">
            <h2 className="text-2xl font-bold">Quel type de propriété?</h2>
            <OptionGrid options={PROPERTIES} value={data.property} onChange={set("property")} />
          </div>
        )}

        {step === 4 && (
          <div className="space-y-5">
            <h2 className="text-2xl font-bold">Où avez-vous besoin du service?</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="postal" className="mb-1.5 block text-sm font-semibold">Code postal</label>
                <input id="postal" value={data.postal} onChange={(e) => set("postal")(e.target.value)} placeholder="H8N 1A1" className={inputCls} />
              </div>
              <div>
                <label htmlFor="city" className="mb-1.5 block text-sm font-semibold">Ville</label>
                <input id="city" value={data.city} onChange={(e) => set("city")(e.target.value)} placeholder="LaSalle" className={inputCls} />
              </div>
            </div>
          </div>
        )}

        {step === 5 && (
          <div className="space-y-5">
            <h2 className="text-2xl font-bold">Quand avez-vous besoin d'aide?</h2>
            <OptionGrid options={TIMING} value={data.timing} onChange={set("timing")} />
          </div>
        )}

        {step === 6 && (
          <div className="space-y-5">
            <h2 className="text-2xl font-bold">Comment peut-on vous joindre?</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="fn" className="mb-1.5 block text-sm font-semibold">Prénom</label>
                <input id="fn" value={data.firstName} onChange={(e) => set("firstName")(e.target.value)} className={inputCls} autoComplete="given-name" />
              </div>
              <div>
                <label htmlFor="ln" className="mb-1.5 block text-sm font-semibold">Nom</label>
                <input id="ln" value={data.lastName} onChange={(e) => set("lastName")(e.target.value)} className={inputCls} autoComplete="family-name" />
              </div>
              <div>
                <label htmlFor="ph" className="mb-1.5 block text-sm font-semibold">Téléphone</label>
                <input id="ph" type="tel" value={data.phone} onChange={(e) => set("phone")(e.target.value)} placeholder="514 000 0000" className={inputCls} autoComplete="tel" />
              </div>
              <div>
                <label htmlFor="em" className="mb-1.5 block text-sm font-semibold">Courriel</label>
                <input id="em" type="email" value={data.email} onChange={(e) => set("email")(e.target.value)} placeholder="vous@exemple.com" className={inputCls} autoComplete="email" />
              </div>
            </div>
            <div>
              <span className="mb-1.5 block text-sm font-semibold">Langue préférée</span>
              <div className="flex gap-3">
                {LANGS.map((l) => (
                  <button
                    key={l}
                    type="button"
                    onClick={() => set("lang")(l)}
                    aria-pressed={data.lang === l}
                    className={`rounded-lg border-2 px-5 py-2.5 text-sm font-semibold ${
                      data.lang === l ? "border-accent bg-accent/5" : "border-border"
                    }`}
                  >
                    {l}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {step === 7 && (
          <div className="space-y-5">
            <div className="flex items-center gap-3">
              <CheckCircle2 className="h-8 w-8 text-accent" />
              <h2 className="text-2xl font-bold">Votre demande est prête.</h2>
            </div>
            <dl className="space-y-3 rounded-lg border border-border bg-secondary/50 p-5 text-sm">
              {[
                ["Besoin", data.need],
                ["Service", data.service],
                ["Description", data.description],
                ["Propriété", data.property],
                ["Lieu", `${data.city} (${data.postal})`],
                ["Délai", data.timing],
                ["Contact", `${data.firstName} ${data.lastName} — ${data.phone}`],
                ["Courriel", data.email],
              ].map(([k, v]) => (
                <div key={k} className="flex gap-3">
                  <dt className="w-28 shrink-0 font-semibold text-muted-foreground">{k}</dt>
                  <dd className="text-foreground">{v || "—"}</dd>
                </div>
              ))}
            </dl>
          </div>
        )}

        <div className="mt-8 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => setStep((s) => Math.max(s - 1, 0))}
            disabled={step === 0}
            className="btn-outline disabled:opacity-40"
          >
            <ArrowLeft className="h-4 w-4" /> Retour
          </button>
          <button type="button" onClick={next} disabled={!canContinue} className="btn-cta disabled:opacity-40">
            {step === 7 ? "Envoyer ma demande" : "Continuer"} <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
