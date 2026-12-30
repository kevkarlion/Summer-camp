export const siteConfig = {
  name: "Patagonia Summer Camp 2027",
  shortName: "PSC 2027",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.patagoniasummercamp.com",
  locale: "es_AR",
  location: {
    name: "Villa La Angostura",
    region: "Neuquén",
    country: "Argentina",
  },
} as const;

const LOCAL_HOSTNAMES = new Set(["localhost", "127.0.0.1", "[::1]", "::1"]);

/**
 * Resolves the origin the email links must point at.
 *
 * The configured domain is the canonical one, but it may not exist yet (no DNS)
 * or the booking may come from a local run, where only the running origin is
 * reachable. Local origins win; every other host keeps the configured domain so
 * a spoofed Host header cannot redirect a family's cancellation link.
 */
export function resolveSiteOrigin(request: Request) {
  const configured = new URL(siteConfig.url).origin;

  try {
    const requestOrigin = new URL(request.url).origin;

    if (LOCAL_HOSTNAMES.has(new URL(requestOrigin).hostname)) {
      return requestOrigin;
    }
  } catch {
    return configured;
  }

  return configured;
}

export type RoutePath =  | ""
  | "/programa-ingles"
  | "/programa-ingles/adolescentes"
  | "/destino/villa-la-angostura"
  | "/itinerario-y-actividades"
  | "/seguridad-y-coordinacion"
  | "/preguntas-frecuentes"
  | "/guia-familias"
  | "/sobre-nosotros"
  | "/contacto"
  | "/programa-ingles/ninos";

export const routePaths: readonly RoutePath[] = [
  "",
  "/programa-ingles",
  "/programa-ingles/adolescentes",
  "/destino/villa-la-angostura",
  "/itinerario-y-actividades",
  "/seguridad-y-coordinacion",
  "/preguntas-frecuentes",
  "/guia-familias",
  "/sobre-nosotros",
  "/contacto",
];
