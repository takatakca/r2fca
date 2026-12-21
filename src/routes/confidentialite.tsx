import { useEffect, useState, type FormEvent } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { requestR2FPrivacyCode, submitR2FPrivacyRequest } from "@/lib/takatak/r2f-privacy.functions";

type Language = "fr" | "en" | "es";
type Action = "access" | "rectification" | "deletion" | "consent_withdrawal";

const COPY = {
  fr: {
    title: "Confidentialité et exercice de vos droits",
    intro: "Vérifiez votre adresse courriel pour demander l'accès à vos renseignements, leur rectification ou leur suppression, ou retirer votre consentement aux communications marketing.",
    email: "Adresse courriel associée à votre demande",
    send: "Envoyer un code de vérification",
    restart: "Changer d'adresse ou demander un nouveau code",
    waitBeforeRetry: "Veuillez attendre une minute avant de demander un autre code.",
    code: "Code à six chiffres",
    action: "Votre demande",
    access: "Accéder à mes renseignements",
    rectification: "Rectifier mes renseignements",
    deletion: "Demander la suppression",
    withdrawal: "Retirer mon consentement marketing",
    details: "Précisions (obligatoires pour une rectification)",
    submit: "Envoyer ma demande",
    wait: "Envoi…",
    verifySent: "Un code de vérification est envoyé à cette adresse courriel. Il expire après cinq minutes.",
    success: "Demande enregistrée",
    reference: "Référence",
    pending: "Votre demande a été reçue et doit être traitée par l'équipe autorisée.",
    fulfilled: "La demande a été traitée. Les renseignements disponibles sont affichés ci-dessous.",
    noRecords: "Aucun renseignement R2F associé à cette adresse n'a été trouvé.",
    error: "Le service de confidentialité est temporairement indisponible. Réessayez plus tard ou contactez R2F.",
    policy: "R2F RAPIDE2FIX recueille les coordonnées et renseignements de projet fournis pour traiter les demandes de service, les transmettre à TAKATAK et assurer le suivi. Les mesures de campagne sont facultatives et désactivées par défaut. Les demandes sont traitées dans le tenant R2F concerné. Responsable de la protection des renseignements personnels : la personne ayant la plus haute autorité au sein de l'entreprise, sauf délégation écrite. Pour la joindre : (514) 444-8578, 55505 Rue Irwin, LaSalle (Québec).",
    contact: "Pour toute question, contactez R2F. N'envoyez pas de documents d'identité par courriel avant d'avoir reçu des instructions sécurisées.",
    back: "Retour à l'accueil",
  },
  en: {
    title: "Privacy and exercise of your rights",
    intro: "Verify your email address to request access, correction or deletion of your information, or withdraw consent to marketing communications.",
    email: "Email address associated with your request",
    send: "Send verification code",
    restart: "Change address or request a new code",
    waitBeforeRetry: "Please wait one minute before requesting another code.",
    code: "Six-digit code",
    action: "Your request",
    access: "Access my information",
    rectification: "Correct my information",
    deletion: "Request deletion",
    withdrawal: "Withdraw marketing consent",
    details: "Details (required for corrections)",
    submit: "Submit my request",
    wait: "Sending…",
    verifySent: "A verification code is sent to this email address. It expires after five minutes.",
    success: "Request recorded",
    reference: "Reference",
    pending: "Your request was received and requires handling by the authorized team.",
    fulfilled: "The request was processed. Available information is shown below.",
    noRecords: "No R2F information was found for this address.",
    error: "The privacy service is temporarily unavailable. Try again later or contact R2F.",
    policy: "R2F RAPIDE2FIX collects contact and project information you provide to process service requests, transmit them to TAKATAK and follow up. Campaign measurement is optional and off by default. Requests are processed within the relevant R2F tenant. Privacy officer: the person with the highest authority in the business, unless this role has been delegated in writing. Contact: (514) 444-8578, 55505 Rue Irwin, LaSalle, Quebec.",
    contact: "For questions, contact R2F. Do not email identity documents before receiving secure instructions.",
    back: "Back to home",
  },
  es: {
    title: "Privacidad y ejercicio de sus derechos",
    intro: "Verifique su correo electrónico para solicitar acceso, rectificación o eliminación de sus datos, o retirar el consentimiento para comunicaciones comerciales.",
    email: "Correo electrónico asociado a su solicitud",
    send: "Enviar código de verificación",
    restart: "Cambiar dirección o solicitar un nuevo código",
    waitBeforeRetry: "Espere un minuto antes de solicitar otro código.",
    code: "Código de seis dígitos",
    action: "Su solicitud",
    access: "Acceder a mis datos",
    rectification: "Rectificar mis datos",
    deletion: "Solicitar la eliminación",
    withdrawal: "Retirar el consentimiento comercial",
    details: "Detalles (obligatorios para rectificación)",
    submit: "Enviar mi solicitud",
    wait: "Enviando…",
    verifySent: "Se envía un código de verificación a esta dirección de correo. Caduca en cinco minutos.",
    success: "Solicitud registrada",
    reference: "Referencia",
    pending: "Su solicitud fue recibida y debe ser tramitada por el equipo autorizado.",
    fulfilled: "La solicitud fue procesada. La información disponible aparece a continuación.",
    noRecords: "No se encontraron datos de R2F asociados a esta dirección.",
    error: "El servicio de privacidad no está disponible temporalmente. Inténtelo más tarde o contacte con R2F.",
    policy: "R2F RAPIDE2FIX recopila los datos de contacto y del proyecto que usted proporciona para gestionar solicitudes de servicio, transmitirlas a TAKATAK y realizar el seguimiento. La medición de campañas es opcional y está desactivada por defecto. Las solicitudes se procesan dentro del tenant R2F correspondiente. Responsable de privacidad: la persona con la máxima autoridad en la empresa, salvo delegación por escrito. Contacto: (514) 444-8578, 55505 Rue Irwin, LaSalle, Quebec.",
    contact: "Para preguntas, contacte con R2F. No envíe documentos de identidad por correo electrónico antes de recibir instrucciones seguras.",
    back: "Volver al inicio",
  },
} as const;

export const Route = createFileRoute("/confidentialite")({
  head: () => ({ meta: [
    { title: "Confidentialité et droits — R2F RAPIDE2FIX" },
    { name: "description", content: "Politique de confidentialité et formulaire sécurisé d'exercice des droits R2F." },
    { name: "robots", content: "noindex, follow" },
  ] }),
  component: PrivacyRequestPage,
});

function PrivacyRequestPage() {
  const [language, setLanguage] = useState<Language>("fr");
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [challengeId, setChallengeId] = useState("");
  const [requestId, setRequestId] = useState("");
  const [action, setAction] = useState<Action>("access");
  const [details, setDetails] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [verificationSent, setVerificationSent] = useState(false);
  const [reference, setReference] = useState("");
  const [status, setStatus] = useState("");
  const [records, setRecords] = useState<unknown[]>([]);
  const [manual, setManual] = useState(false);
  const t = COPY[language];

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

  async function sendCode(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    setBusy(true); setError("");
    const result = await requestR2FPrivacyCode({ data: { email, language } }).catch(() => ({ ok: false as const, code: "temporarily_unavailable" as const, retryable: true }));
    setBusy(false);
    if (!result.ok) { setError(result.code === "rate_limited" ? t.waitBeforeRetry : t.error); return; }
    const id = result.data["challengeId"];
    const idempotencyKey = result.requestId;
    if (typeof id !== "string" || typeof idempotencyKey !== "string") { setError(t.error); return; }
    setChallengeId(id);
    setRequestId(idempotencyKey);
    setVerificationSent(true);
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    setBusy(true); setError("");
    const result = await submitR2FPrivacyRequest({ data: {
      email, language, requestId, challengeId, code, action,
      details: action === "rectification" ? details || undefined : undefined,
    } }).catch(() => ({ ok: false as const, code: "temporarily_unavailable" as const, retryable: true }));
    setBusy(false);
    if (!result.ok) { setError(t.error); return; }
    const data = result.data;
    setReference(typeof data["reference"] === "string" ? data["reference"] : "");
    setStatus(typeof data["status"] === "string" ? data["status"] : "received");
    setManual(data["requiresManualCompletion"] === true);
    setRecords(Array.isArray(data["records"]) ? data["records"] : []);
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container-site max-w-3xl py-10 sm:py-16">
        <div className="rounded-2xl border border-border bg-card p-5 shadow-sm sm:p-8">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-accent">R2F RAPIDE2FIX · Loi 25</p>
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight">{t.title}</h1>
          <p className="mt-3 text-muted-foreground">{t.intro}</p>
          <section className="mt-6 rounded-lg bg-secondary/50 p-4 text-sm leading-relaxed">
            <p>{t.policy}</p>
            <p className="mt-2">{t.contact}</p>
            <Link to="/contact" className="mt-2 inline-block font-semibold text-accent hover:underline">{language === "fr" ? "Contacter R2F" : language === "en" ? "Contact R2F" : "Contactar con R2F"}</Link>
          </section>

          {reference ? (
            <section className="mt-8 rounded-xl border border-border p-5" aria-live="polite">
              <h2 className="text-xl font-bold">{t.success}</h2>
              <p className="mt-2">{t.reference}: <strong>{reference}</strong></p>
              <p className="mt-2">{status === "fulfilled" && !manual ? t.fulfilled : t.pending}</p>
              {action === "access" && status === "fulfilled" && records.length > 0 && (
                <pre className="mt-4 max-h-96 overflow-auto rounded-lg bg-secondary p-4 text-xs">{JSON.stringify(records, null, 2)}</pre>
              )}
              {action === "access" && status === "fulfilled" && records.length === 0 && <p className="mt-3 text-sm">{t.noRecords}</p>}
            </section>
          ) : (
            <form className="mt-8 space-y-5" onSubmit={verificationSent ? submit : sendCode} aria-busy={busy}>
              <div>
                <label className="mb-2 block text-sm font-semibold" htmlFor="privacy-email">{t.email}</label>
                <input id="privacy-email" type="email" required maxLength={254} autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} disabled={busy || verificationSent} className="w-full rounded-lg border border-input bg-background px-4 py-3" />
              </div>
              {verificationSent && (
                <>
                  <p className="rounded-lg bg-secondary/50 p-3 text-sm">{t.verifySent}</p>
                  <div>
                    <label className="mb-2 block text-sm font-semibold" htmlFor="privacy-code">{t.code}</label>
                    <input id="privacy-code" inputMode="numeric" pattern="[0-9]{6}" maxLength={6} required disabled={busy} value={code} onChange={(event) => setCode(event.target.value.replace(/\D/g, "").slice(0, 6))} className="w-full rounded-lg border border-input bg-background px-4 py-3" />
                  </div>
                  <div>
                    <label className="mb-2 block text-sm font-semibold" htmlFor="privacy-action">{t.action}</label>
                    <select id="privacy-action" disabled={busy} value={action} onChange={(event) => setAction(event.target.value as Action)} className="w-full rounded-lg border border-input bg-background px-4 py-3">
                      <option value="access">{t.access}</option>
                      <option value="rectification">{t.rectification}</option>
                      <option value="deletion">{t.deletion}</option>
                      <option value="consent_withdrawal">{t.withdrawal}</option>
                    </select>
                  </div>
                  {action === "rectification" && (
                    <div>
                      <label className="mb-2 block text-sm font-semibold" htmlFor="privacy-details">{t.details}</label>
                      <textarea id="privacy-details" required maxLength={4000} disabled={busy} value={details} onChange={(event) => setDetails(event.target.value)} rows={4} className="w-full rounded-lg border border-input bg-background px-4 py-3" />
                    </div>
                  )}
                </>
              )}
              {error && <p role="alert" className="text-sm font-medium text-destructive">{error}</p>}
              <button type="submit" disabled={busy} className="btn-cta w-full disabled:opacity-60">{busy ? t.wait : verificationSent ? t.submit : t.send}</button>
              {verificationSent && (
                <button type="button" disabled={busy} onClick={() => {
                  setVerificationSent(false);
                  setChallengeId("");
                  setRequestId("");
                  setCode("");
                  setError("");
                }} className="w-full text-sm font-semibold text-accent hover:underline">{t.restart}</button>
              )}
            </form>
          )}
          <div className="mt-8 border-t border-border pt-5">
            <Link to="/" className="text-sm font-semibold text-accent hover:underline">← {t.back}</Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
