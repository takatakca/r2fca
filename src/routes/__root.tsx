import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";

import { clearRequestEntryAttribution, TRACKING_CONSENT_KEY, subscribeTrackingChoice } from "../lib/takatak/r2f-input";
import appCss from "../styles.css?url";
import { reportClientError } from "../lib/client-error-reporting";
import { HelpBubble } from "../components/HelpBubble";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page introuvable</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Cette page n'existe pas ou a été déplacée.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Retour à l'accueil
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  const router = useRouter();
  useEffect(() => {
    reportClientError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          Impossible de charger cette page
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Une erreur est survenue. Réessayez de charger la page ou retournez à l'accueil.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Réessayer
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Retour à l'accueil
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "R2F RAPIDE2FIX — Un problème? Un projet?" },
      { name: "description", content: "Décrivez votre besoin et trouvez la bonne solution pour votre propriété. Services résidentiels et commerciaux partout au Québec." },
      { property: "og:title", content: "R2F RAPIDE2FIX" },
      { property: "og:description", content: "Un problème? Un projet? Décrivez votre besoin, on s'occupe de la suite." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "icon", href: "/favicon.ico", type: "image/x-icon" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="fr-CA">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function PrivacyPreferences() {
  const [choice, setChoice] = useState<"granted" | "denied" | null>(null);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const unsubscribe = subscribeTrackingChoice(setChoice);
    setReady(true);
    return unsubscribe;
  }, []);
  function save(value: "granted" | "denied") {
    try { localStorage.setItem(TRACKING_CONSENT_KEY, value); }
    catch { return; }
    if (value === "denied") clearRequestEntryAttribution();
    setChoice(value);
  }
  return <section aria-label="Confidentialité / Privacy / Privacidad" className="container-site border-t border-border py-4 text-sm">
    <p>Mesure des campagnes facultative / Optional campaign measurement / Medición opcional de campañas.</p>
    {ready && <div className="flex flex-wrap gap-2 py-2">
      <button type="button" aria-pressed={choice === "denied"} onClick={() => save("denied")} className="btn-outline">Refuser ou retirer / Decline or withdraw / Rechazar o retirar</button>
      <button type="button" aria-pressed={choice === "granted"} onClick={() => save("granted")} className="btn-outline">Accepter / Accept / Aceptar</button>
    </div>}
    <details id="confidentialite" className="py-3">
      <summary>Politique de confidentialité / Privacy policy / Política de privacidad</summary>
      <article lang="fr" className="space-y-2 py-3">
        <h2 className="font-semibold">Confidentialité — R2F RAPIDE2FIX</h2>
        <p>Nous recueillons les coordonnées et les renseignements sur votre projet que vous fournissez afin de traiter votre demande de service et de vous contacter. Les demandes sont transmises à la plateforme TAKATAK pour leur traitement. Le consentement aux communications marketing est facultatif.</p>
        <p>La mesure des campagnes est facultative et désactivée par défaut. Vous pouvez retirer votre choix ci-dessus. La transmission des données de campagne au serveur est actuellement désactivée.</p>
        <p>Pour demander l'accès, la rectification ou la suppression de renseignements lorsque applicable, ou retirer un consentement, contactez R2F et demandez Pierre Lévesque, responsable de la protection des renseignements personnels. Ne transmettez pas de documents sensibles dans un premier message.</p>
        <a href="/contact" className="underline">Contacter R2F</a> <Link to="/confidentialite" className="ml-3 underline">Exercer mes droits</Link>
      </article>
      <article lang="en" className="space-y-2 py-3">
        <h2 className="font-semibold">Privacy — R2F RAPIDE2FIX</h2>
        <p>We collect the contact and project information you provide to process your service request and contact you. Requests are transmitted to the TAKATAK platform for processing. Consent to marketing communications is optional.</p>
        <p>Campaign measurement is optional and off by default. You can withdraw your choice above. Campaign data transmission to the server is currently disabled.</p>
        <p>To request access, correction or deletion where applicable, or withdraw consent, contact R2F and ask for Pierre Lévesque, the privacy officer. Do not send sensitive documents in your initial message.</p>
        <a href="/contact" className="underline">Contact R2F</a> <Link to="/confidentialite" className="ml-3 underline">Exercise my rights</Link>
      </article>
      <article lang="es" className="space-y-2 py-3">
        <h2 className="font-semibold">Privacidad — R2F RAPIDE2FIX</h2>
        <p>Recopilamos los datos de contacto y del proyecto que proporciona para gestionar su solicitud de servicio y comunicarnos con usted. Las solicitudes se transmiten a la plataforma TAKATAK para su tratamiento. El consentimiento para comunicaciones comerciales es opcional.</p>
        <p>La medición de campañas es opcional y está desactivada por defecto. Puede retirar su elección arriba. El envío de datos de campaña al servidor está actualmente desactivado.</p>
        <p>Para solicitar acceso, rectificación o supresión cuando corresponda, o retirar su consentimiento, contacte con R2F y solicite a Pierre Lévesque, responsable de privacidad. No envíe documentos sensibles en el primer mensaje.</p>
        <a href="/contact" className="underline">Contactar con R2F</a> <Link to="/confidentialite" className="ml-3 underline">Ejercer mis derechos</Link>
      </article>
    </details>
    <p>Responsable / Privacy officer / Responsable: Pierre Lévesque.</p>
    <div className="flex justify-end py-2"><a href="/contact" className="btn-outline">Besoin d'aide? / Need help? / ¿Necesita ayuda?</a></div>
  </section>;
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
      <Outlet />
      <PrivacyPreferences />
      <HelpBubble />
    </QueryClientProvider>
  );
}
