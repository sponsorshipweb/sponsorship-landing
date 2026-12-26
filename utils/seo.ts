/**
 * SITE_URL incluye el /blog a propósito.
 *
 * basePath prefija los links que genera Next, pero NO las URLs absolutas que armamos a mano: el
 * sitemap, los canonical, el JSON-LD y Open Graph. Si SITE_URL fuera solo el dominio, cada
 * artículo le declararía a Google una dirección que no existe.
 *
 * En Netlify se define NEXT_PUBLIC_SITE_URL con este mismo valor.
 */
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") || "https://sponsorship.com.ar/blog";

/** La app (registro, ingreso). Vive en la raíz del dominio. */
export const APP_URL = "https://sponsorship.com.ar";
export const LOGIN_URL = `${APP_URL}/auth/login`;

export type TipoCuenta = "marca" | "influencer" | "figura" | "ugc" | "agencia";

/**
 * Link al registro. Lleva el tipo de cuenta y de qué nota viene la persona.
 *
 * No usa utm_*: el blog y la app son el mismo dominio, y un utm en un link interno le pisa a la
 * analítica el origen verdadero (Google, Instagram). `tipo` queda listo para que el registro lo
 * preseleccione; mientras no lo lea, no molesta.
 */
export function registerUrl(desde: string, tipo?: TipoCuenta): string {
  const p = new URLSearchParams();
  if (tipo) p.set("tipo", tipo);
  p.set("desde", `blog-${desde}`);
  return `${APP_URL}/auth/register?${p}`;
}

/**
 * Descripción oficial de Sponsorship. **Texto maestro**: tiene que decir lo mismo, palabra por
 * palabra, que el llms.txt y el index.html de la app. Si cambia acá, cambia también allá.
 */
export const ORG_DESCRIPTION =
  "Marketplace argentino que conecta marcas con influencers, figuras públicas y creadores UGC. " +
  "Da la infraestructura para negociar, contratar y cobrar una campaña de publicidad; " +
  "no representa comercialmente a ninguna de las partes.";

/** Convierte una ruta relativa en absoluta contra SITE_URL. */
export function absUrl(path: string = "/"): string {
  if (/^https?:\/\//i.test(path)) return path;
  if (path === "/" || path === "") return SITE_URL;
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

/** "2026-12-25" a "25 de diciembre de 2026". Sin Date: la zona horaria correría el día. */
export function fechaLarga(iso?: string): string {
  const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(iso || "");
  if (!m) return "";
  const meses = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto",
    "septiembre", "octubre", "noviembre", "diciembre"];
  return `${Number(m[3])} de ${meses[Number(m[2]) - 1]} de ${m[1]}`;
}
