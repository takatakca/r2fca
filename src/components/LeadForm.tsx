import { useEffect, useRef, useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import { CATEGORIES } from "@/lib/data";
import { submitR2FLead } from "@/lib/takatak/r2f-submit.functions";
import type { R2FSubmission } from "@/lib/takatak/r2f-contract";
import {
  isCanadianPostalCode,
  isValidR2FEmail,
  isValidR2FPhone,
  normalizeCanadianPostalCode,
  readRequestEntryAttribution,
  hasTrackingConsent,
  sanitizeAttributionSearch,
  sanitizeReferrerOrigin,
  consumeContextualRequestDraft,
} from "@/lib/takatak/r2f-input";

const NEEDS = ["J'ai un problème", "J'ai une urgence", "J'ai un projet", "J'ai besoin d'entretien", "Je cherche un service"];
const PROPERTIES = ["Maison", "Condo", "Duplex / Triplex", "Immeuble locatif", "Commerce", "Autre"];
const TIMING = ["Maintenant / urgent", "Dans les prochains jours", "Dans les prochaines semaines", "Je planifie seulement"];
const LANGS = ["Français", "English", "Español"];

const STEPS = [
  "Votre besoin", "Service", "Description", "Propriété",
  "Emplacement", "Délai", "Contact", "Confirmation",
];

type Data = {
  need: string; service: string; description: string; property: string;
  postal: string; city: string; timing: string;
  firstName: string; lastName: string; phone: string; email: string; lang: string;
  contactConsent: boolean; marketingConsent: boolean;
};

const initial: Data = {
  need: "", service: "", description: "", property: "",
  postal: "", city: "", timing: "",
  firstName: "", lastName: "", phone: "", email: "", lang: "Français",
  contactConsent: false, marketingConsent: false,
};

export function OptionGrid({ options, value, onChange, label = (v: string) => v }: { options: string[]; value: string; onChange: (v: string) => void; label?: (v: string) => string }) {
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
          {label(o)}
        </button>
      ))}
    </div>
  );
}

const inputCls =
  "w-full rounded-lg border-2 border-input bg-card px-4 py-3.5 text-base text-foreground placeholder:text-muted-foreground focus:border-accent focus:outline-none";

const NEED_TYPES: Record<string, R2FSubmission["project"]["needType"]> = {
  "J'ai un problème": "problem",
  "J'ai une urgence": "emergency",
  "J'ai un projet": "project",
  "J'ai besoin d'entretien": "maintenance",
  "Je cherche un service": "service",
};

const PROPERTY_TYPES: Record<string, R2FSubmission["project"]["propertyType"]> = {
  Maison: "house",
  Condo: "condo",
  "Duplex / Triplex": "duplex_triplex",
  "Immeuble locatif": "rental_building",
  Commerce: "commercial",
  Autre: "other",
};

const URGENCY_TYPES: Record<string, R2FSubmission["project"]["urgency"]> = {
  "Maintenant / urgent": "urgent",
  "Dans les prochains jours": "days",
  "Dans les prochaines semaines": "weeks",
  "Je planifie seulement": "planning",
};

function campaignAttribution(): R2FSubmission["attribution"] {
  if (typeof window === "undefined" || !hasTrackingConsent()) {
    return {
      sourcePage: null,
      referrer: null,
      channel: null,
      campaign: null,
      utmSource: null,
      utmMedium: null,
      utmCampaign: null,
      utmTerm: null,
      utmContent: null,
      gclid: null,
      fbclid: null,
      ttclid: null,
    };
  }

  const entry = readRequestEntryAttribution();
  const params = new URLSearchParams(entry?.search ?? sanitizeAttributionSearch(window.location.search));
  const referrerOrigin = entry?.referrer || sanitizeReferrerOrigin(document.referrer);
  const take = (key: string, max: number) => {
    const value = params.get(key)?.trim();
    return value ? value.slice(0, max) : null;
  };
  const utmSource = take("utm_source", 160);
  const utmMedium = take("utm_medium", 160);
  const utmCampaign = take("utm_campaign", 200);

  return {
    sourcePage: (entry?.sourcePage || window.location.pathname).slice(0, 300),
    referrer: referrerOrigin || null,
    channel:
      (utmMedium ?? utmSource ?? (referrerOrigin ? "referral" : "direct")).slice(
        0,
        100,
      ),
    campaign: utmCampaign?.slice(0, 160) ?? null,
    utmSource,
    utmMedium,
    utmCampaign,
    utmTerm: take("utm_term", 200),
    utmContent: take("utm_content", 200),
    gclid: take("gclid", 300),
    fbclid: take("fbclid", 300),
    ttclid: take("ttclid", 300),
  };
}

function createRequestId(): string {
  return globalThis.crypto?.randomUUID?.() ??
    `r2f-${Date.now()}-${Math.random().toString(36).slice(2, 12)}`;
}

export function LeadForm() {
  const [locale, setLocale] = useState("fr");
  useEffect(() => {
    const sync = () => setLocale(document.documentElement.lang.slice(0, 2));
    sync();
    const observer = new MutationObserver(sync);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
    return () => observer.disconnect();
  }, []);
  const tr = (fr: string, en: string, es: string) => locale === "es" ? es : locale === "en" ? en : fr;
  const translations: Record<string, [string, string]> = {...{"Urgence":["Emergency","Urgencia"],"Plomberie":["Plumbing","Fontanería"],"Électricité":["Electrical","Electricidad"],"Ménage":["Cleaning","Limpieza"],"Rénovation":["Renovation","Renovación"],"Chauffage & climatisation":["Heating & cooling","Calefacción y climatización"],"Toiture":["Roofing","Techos"],"Fondation":["Foundation","Cimientos"],"Portes & fenêtres":["Doors & windows","Puertas y ventanas"],"Peinture":["Painting","Pintura"],"Plancher":["Flooring","Pisos"],"Extérieur":["Outdoor","Exterior"],"Homme à tout faire":["Handyman","Reparaciones generales"],"Après-sinistre":["Disaster restoration","Restauración tras siniestros"],"Commercial":["Commercial","Comercial"],"Autres services":["Other services","Otros servicios"]},"J'ai un problème":["I have a problem","Tengo un problema"],"J'ai une urgence":["I have an emergency","Tengo una urgencia"],"J'ai un projet":["I have a project","Tengo un proyecto"],"J'ai besoin d'entretien":["I need maintenance","Necesito mantenimiento"],"Je cherche un service":["I need a service","Busco un servicio"],"Maison":["House","Casa"],"Condo":["Condo","Condominio"],"Duplex / Triplex":["Duplex / Triplex","Dúplex / Tríplex"],"Immeuble locatif":["Rental building","Edificio de alquiler"],"Commerce":["Business","Comercio"],"Autre":["Other","Otro"],"Maintenant / urgent":["Now / urgent","Ahora / urgente"],"Dans les prochains jours":["In the next few days","En los próximos días"],"Dans les prochaines semaines":["In the next few weeks","En las próximas semanas"],"Je planifie seulement":["Just planning","Solo estoy planificando"],"Votre besoin":["Your need","Su necesidad"],"Service":["Service","Servicio"],"Description":["Description","Descripción"],"Propriété":["Property","Propiedad"],"Emplacement":["Location","Ubicación"],"Délai":["Timing","Plazo"],"Contact":["Contact","Contacto"],"Confirmation":["Confirmation","Confirmación"],"Besoin":["Need","Necesidad"],"Lieu":["Location","Lugar"],"Courriel":["Email","Correo electrónico"]};
  const label = (value: string = "") => { const pair = translations[value]; return pair ? tr(value, pair[0], pair[1]) : value; };
  const [step, setStep] = useState(0);
  const [data, setData] = useState<Data>(initial);
  useEffect(() => {
    const preferred = locale === "es" ? "Español" : locale === "en" ? "English" : "Français";
    setData((current) => current.lang === "Français" ? { ...current, lang: preferred } : current);
  }, [locale]);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [acceptedReference, setAcceptedReference] = useState<string | null>(null);
  const requestIdRef = useRef<string | null>(null);
  // Keep the exact JSON payload stable across retries for TAKATAK idempotency.
  const requestPayloadRef = useRef<R2FSubmission | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    // Restore the visitor's homepage description in this actual service request.
    try {
      const description = window.sessionStorage.getItem("r2f:lead-draft");
      window.sessionStorage.removeItem("r2f:lead-draft");
      const contextual = consumeContextualRequestDraft();
      if (description?.trim() || contextual) {
        setData((current) => ({
          ...current,
          need: contextual?.need || current.need,
          service: contextual?.service || current.service,
          description: description?.trim().slice(0, 4000) || contextual?.description || current.description,
          city: contextual?.city || current.city,
        }));
      }
    } catch {
      // Disabled browser storage must not prevent a request.
    }
  }, []);

  const invalidatePendingRequest = () => {
    requestIdRef.current = null;
    requestPayloadRef.current = null;
    setSubmitError(null);
  };

  const set = (k: keyof Data) => (v: string) => {
    invalidatePendingRequest();
    setData((d) => ({ ...d, [k]: v }));
  };

  const canContinue = [
    data.need !== "",
    data.service !== "",
    data.description.trim().length >= 4 && data.description.trim().length <= 4000,
    data.property !== "",
    isCanadianPostalCode(data.postal) &&
      data.city.trim().length >= 2 && data.city.trim().length <= 120,
    data.timing !== "",
    Boolean(
      data.firstName.trim() &&
        data.lastName.trim() &&
        data.firstName.trim().length <= 80 &&
        data.lastName.trim().length <= 80 &&
        (isValidR2FPhone(data.phone) || isValidR2FEmail(data.email)) &&
        (!data.phone.trim() || isValidR2FPhone(data.phone)) &&
        (!data.email.trim() || isValidR2FEmail(data.email)) &&
        data.contactConsent,
    ),
    true,
  ][step];

  const next = async () => {
    if (step !== 7) {
      setStep((current) => Math.min(current + 1, 7));
      return;
    }

    if (submitting) return;

    const needType = NEED_TYPES[data.need];
    const propertyType = PROPERTY_TYPES[data.property];
    const urgency = URGENCY_TYPES[data.timing];

    if (!needType || !propertyType || !urgency || !data.contactConsent) {
      setSubmitError(tr("Certaines informations de la demande sont incomplètes.", "Some request information is incomplete.", "Faltan datos de la solicitud."));
      return;
    }

    // Never replay an attributed payload after withdrawal. Keep the original
    // idempotency key and stop rather than risk duplicate requests.
    if (requestPayloadRef.current && !hasTrackingConsent() &&
        Object.values(requestPayloadRef.current.attribution).some(value => value !== null)) {
      setSubmitError(tr("Le consentement a été retiré. Pour éviter un doublon, contactez-nous pour vérifier la réception de votre demande avant un nouvel envoi.", "Consent was withdrawn. Contact us to verify receipt before resending to avoid duplicates.", "Se retiró el consentimiento. Contáctenos para verificar la recepción antes de reenviar y evitar duplicados."));
      return;
    }
    const requestId = requestIdRef.current ?? createRequestId();
    requestIdRef.current = requestId;
    setSubmitting(true);
    setSubmitError(null);

    const payload: R2FSubmission = requestPayloadRef.current ?? {
        requestId,
        contact: {
          firstName: data.firstName.trim(),
          lastName: data.lastName.trim(),
          email: data.email.trim().toLowerCase() || null,
          phone: data.phone.trim() || null,
          preferredLanguage: data.lang === "English" ? "en" : data.lang === "Español" ? "es" : "fr",
        },
        project: {
          needType,
          serviceCategory: data.service,
          serviceSubcategory: null,
          problemType: null,
          market: data.property === "Commerce" ? "commercial" : "residential",
          propertyType,
          urgency,
          city: data.city.trim(),
          postalCode: normalizeCanadianPostalCode(data.postal),
          description: data.description.trim(),
          budgetCents: null,
        },
        attribution: campaignAttribution(),
        consent: {
          contact: true,
          marketing: data.marketingConsent,
          capturedAt: new Date().toISOString(),
        },
      };
    requestPayloadRef.current = payload;

    const result = await submitR2FLead({ data: payload }).catch(() => ({
      ok: false as const,
      code: "temporarily_unavailable" as const,
      retryable: true,
    }));

    setSubmitting(false);

    if (!result.ok) {
      setSubmitError(
        result.code === "not_configured"
          ? tr("Le service de réception des demandes n'est pas encore disponible. Votre demande n'a pas été transmise. Vous pouvez nous contacter par téléphone.", "Request intake is unavailable. Your request was not sent. Please contact us by phone.", "La recepción de solicitudes no está disponible. Su solicitud no se envió. Contáctenos por teléfono.")
          : result.code === "conflict"
            ? tr("Cette demande a changé durant l'envoi. Revenez à une étape précédente, vérifiez vos informations, puis réessayez.", "This request changed during submission. Go back, check your information and retry.", "La solicitud cambió durante el envío. Retroceda, revise los datos e inténtelo de nuevo.")
            : result.code === "rate_limited"
              ? tr("Le service reçoit trop de demandes pour le moment. Réessayez plus tard.", "Too many requests. Try again later.", "Demasiadas solicitudes. Inténtelo más tarde.")
              : result.retryable
                ? tr("Le serveur n'a pas confirmé la réception. Réessayez sans modifier votre demande pour éviter les doublons.", "The server did not confirm receipt. Retry without changing your request to avoid duplicates.", "El servidor no confirmó la recepción. Reintente sin modificar la solicitud para evitar duplicados.")
                : tr("La demande a été refusée. Vérifiez vos informations et réessayez.", "The request was rejected. Check your information and retry.", "Se rechazó la solicitud. Revise sus datos e inténtelo de nuevo."),
      );
      return;
    }

    // An accepted reference is the only state that can produce success UI.
    setAcceptedReference(result.reference);
    try {
      window.sessionStorage.setItem("r2f:accepted-reference", result.reference);
      await navigate({
        to: "/confirmation",
        search: { ref: result.reference },
      });
    } catch {
      // Storage/navigation can be blocked; the in-form success is still accurate.
    }
  };

  if (acceptedReference) {
    return (
      <div className="mx-auto w-full max-w-2xl rounded-xl border border-border bg-card p-8 text-center" role="status">
        <CheckCircle2 className="mx-auto h-12 w-12 text-accent" aria-hidden="true" />
        <h2 className="mt-4 text-2xl font-extrabold">{tr("Votre demande a été reçue.", "Your request has been received.", "Hemos recibido su solicitud.")}</h2>
        <p className="mt-3 text-muted-foreground">
          Référence TAKATAK : <strong className="font-mono text-foreground">{acceptedReference}</strong>
        </p>
        <p className="mt-3 text-sm text-muted-foreground">
          {tr("Conservez cette référence pour votre suivi.", "Keep this reference for follow-up.", "Conserve esta referencia para el seguimiento.")}
        </p>
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-2xl">
      {/* Progress */}
      <div className="mb-8">
        <div className="mb-2 flex items-center justify-between text-xs font-semibold text-muted-foreground">
          <span>{tr("Étape", "Step", "Paso")} {step + 1} {tr("de", "of", "de")} 8 — {label(STEPS[step])}</span>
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
            <h2 className="text-2xl font-bold">{tr("Comment peut-on vous aider?", "How can we help?", "¿Cómo podemos ayudarle?")}</h2>
            <OptionGrid label={label} options={NEEDS} value={data.need} onChange={set("need")} />
          </div>
        )}

        {step === 1 && (
          <div className="space-y-5">
            <h2 className="text-2xl font-bold">{tr("Quel type de service?", "What type of service?", "¿Qué tipo de servicio?")}</h2>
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
                  {label(c.label)}
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-5">
            <h2 className="text-2xl font-bold">{tr("Décrivez votre besoin", "Describe your need", "Describa su necesidad")}</h2>
            <textarea
              value={data.description}
              onChange={(e) => set("description")(e.target.value)}
              rows={5}
              maxLength={4000}
              placeholder={tr("Ex. : Ma toilette est bouchée depuis ce matin...", "E.g. My toilet has been blocked since this morning...", "Ej.: Mi inodoro está atascado desde esta mañana...")}
              className={inputCls}
            />
            <p className="rounded-lg border border-border bg-secondary/40 px-4 py-3 text-sm text-muted-foreground">
              L'ajout de photos n'est pas encore disponible. Décrivez le problème; notre équipe pourra demander des images au besoin.
            </p>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-5">
            <h2 className="text-2xl font-bold">{tr("Quel type de propriété?", "What type of property?", "¿Qué tipo de propiedad?")}</h2>
            <OptionGrid label={label} options={PROPERTIES} value={data.property} onChange={set("property")} />
          </div>
        )}

        {step === 4 && (
          <div className="space-y-5">
            <h2 className="text-2xl font-bold">{tr("Où avez-vous besoin du service?", "Where do you need service?", "¿Dónde necesita el servicio?")}</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="postal" className="mb-1.5 block text-sm font-semibold">{tr("Code postal", "Postal code", "Código postal")}</label>
                <input id="postal" value={data.postal} onChange={(e) => set("postal")(e.target.value.toUpperCase().slice(0, 12))}
                  onBlur={() => set("postal")(normalizeCanadianPostalCode(data.postal))}
                  autoComplete="postal-code"
                  maxLength={12}
                  aria-describedby="postal-help"
                  placeholder="H8N 1A1" className={inputCls} />
                <p id="postal-help" className="mt-1 text-xs text-muted-foreground">
                  {tr("Code postal canadien complet (ex. H8N 1A1).", "Full Canadian postal code (e.g. H8N 1A1).", "Código postal canadiense completo (ej. H8N 1A1).")}
                </p>
              </div>
              <div>
                <label htmlFor="city" className="mb-1.5 block text-sm font-semibold">{tr("Ville", "City", "Ciudad")}</label>
                <input id="city" value={data.city} onChange={(e) => set("city")(e.target.value)} maxLength={120} autoComplete="address-level2" placeholder="LaSalle" className={inputCls} />
              </div>
            </div>
          </div>
        )}

        {step === 5 && (
          <div className="space-y-5">
            <h2 className="text-2xl font-bold">{tr("Quand avez-vous besoin d'aide?", "When do you need help?", "¿Cuándo necesita ayuda?")}</h2>
            <OptionGrid label={label} options={TIMING} value={data.timing} onChange={set("timing")} />
          </div>
        )}

        {step === 6 && (
          <div className="space-y-5">
            <h2 className="text-2xl font-bold">{tr("Comment peut-on vous joindre?", "How can we contact you?", "¿Cómo podemos contactarle?")}</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="fn" className="mb-1.5 block text-sm font-semibold">{tr("Prénom", "First name", "Nombre")}</label>
                <input id="fn" value={data.firstName} onChange={(e) => set("firstName")(e.target.value)} maxLength={80} className={inputCls} autoComplete="given-name" />
              </div>
              <div>
                <label htmlFor="ln" className="mb-1.5 block text-sm font-semibold">{tr("Nom", "Last name", "Apellido")}</label>
                <input id="ln" value={data.lastName} onChange={(e) => set("lastName")(e.target.value)} maxLength={80} className={inputCls} autoComplete="family-name" />
              </div>
              <div>
                <label htmlFor="ph" className="mb-1.5 block text-sm font-semibold">{tr("Téléphone", "Phone", "Teléfono")}</label>
                <input id="ph" type="tel" value={data.phone} onChange={(e) => set("phone")(e.target.value)} maxLength={40} placeholder="514 000 0000" className={inputCls} autoComplete="tel" />
              </div>
              <div>
                <label htmlFor="em" className="mb-1.5 block text-sm font-semibold">{tr("Courriel", "Email", "Correo electrónico")}</label>
                <input id="em" type="email" value={data.email} onChange={(e) => set("email")(e.target.value)} maxLength={254} placeholder="vous@exemple.com" className={inputCls} autoComplete="email" />
              </div>
            </div>
            <p className="text-sm text-muted-foreground">
              {tr("Indiquez un numéro de téléphone ou un courriel valide (les deux sont facultatifs séparément).", "Enter a valid phone number or email (each is individually optional).", "Indique un teléfono o correo válido (cada uno es opcional por separado).")}
            </p>
            <div>
              <span className="mb-1.5 block text-sm font-semibold">{tr("Langue préférée", "Preferred language", "Idioma preferido")}</span>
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
            <div className="space-y-3 rounded-lg border border-border bg-secondary/40 p-4">
              <label className="flex items-start gap-3 text-sm text-foreground">
                <input
                  type="checkbox"
                  checked={data.contactConsent}
                  onChange={(event) => {
                    invalidatePendingRequest();
                    setData((current) => ({
                      ...current,
                      contactConsent: event.target.checked,
                    }));
                  }}
                  className="mt-0.5 h-4 w-4 accent-[var(--accent)]"
                />
                <span>
                  {tr("J'autorise R2F à utiliser les renseignements fournis pour traiter ma demande et me contacter à ce sujet.", "I authorize R2F to use the information provided to process my request and contact me about it.", "Autorizo a R2F a utilizar los datos proporcionados para gestionar mi solicitud y contactarme al respecto.")}
                </span>
              </label>
              <label className="flex items-start gap-3 text-sm text-muted-foreground">
                <input
                  type="checkbox"
                  checked={data.marketingConsent}
                  onChange={(event) => {
                    invalidatePendingRequest();
                    setData((current) => ({
                      ...current,
                      marketingConsent: event.target.checked,
                    }));
                  }}
                  className="mt-0.5 h-4 w-4 accent-[var(--accent)]"
                />
                <span>
                  Je souhaite aussi recevoir des nouvelles ou offres de R2F. Cette option est facultative.
                </span>
              </label>
            </div>
          </div>
        )}

        {step === 7 && (
          <div className="space-y-5">
            <div className="flex items-center gap-3">
              <CheckCircle2 className="h-8 w-8 text-accent" />
              <h2 className="text-2xl font-bold">{tr("Votre demande est prête.", "Your request is ready.", "Su solicitud está lista.")}</h2>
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
              ].map(([k = "", v = ""]) => (
                <div key={k} className="flex gap-3">
                  <dt className="w-28 shrink-0 font-semibold text-muted-foreground">{label(k)}</dt>
                  <dd className="text-foreground">{(["Besoin", "Service", "Propriété", "Délai"].includes(k) ? label(v) : v) || "—"}</dd>
                </div>
              ))}
            </dl>
          </div>
        )}

        {submitError && (
          <p role="alert" className="mt-6 rounded-lg border border-destructive/30 bg-destructive/5 px-4 py-3 text-sm font-medium text-destructive">
            {submitError}
          </p>
        )}

        <div className="mt-8 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => setStep((s) => Math.max(s - 1, 0))}
            disabled={step === 0 || submitting}
            className="btn-outline disabled:opacity-40"
          >
            <ArrowLeft className="h-4 w-4" /> {tr("Retour", "Back", "Atrás")}
          </button>
          <button
            type="button"
            onClick={() => void next()}
            disabled={!canContinue || submitting}
            className="btn-cta disabled:opacity-40"
          >
            {submitting
              ? tr("Envoi en cours...", "Sending...", "Enviando...")
              : step === 7
                ? tr("Envoyer ma demande", "Send my request", "Enviar mi solicitud")
                : tr("Continuer", "Continue", "Continuar")}{" "}
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
