/**
 * SITE_URL incluye el /blog a proposito.
 *
 * basePath prefija los links que genera Next, pero NO las URLs absolutas que armamos a mano:
 * el sitemap, los canonical, el JSON-LD y las metadatas de Open Graph son strings nuestros.
 * Si SITE_URL fuera solo el dominio, cada articulo le declararia a Google una direccion
 * canonica que no existe (sponsorship.com.ar/como-empezar-... en vez de /blog/como-empezar-...).
 *
 * Definir NEXT_PUBLIC_SITE_URL en Vercel con este mismo valor.
 */
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") || "https://sponsorship.com.ar/blog";

/** URL de la app (registro / login), distinta del sitio publico. Vive en la raiz del dominio. */
export const APP_URL = "https://sponsorship.com.ar";
export const REGISTER_URL = `${APP_URL}/auth/register`;

/**
 * Descripcion oficial de Sponsorship. **Texto maestro**: tiene que decir exactamente lo mismo
 * que el llms.txt y que la descripcion de la portada, los dos en el proyecto de la app. Una
 * descripcion distinta en cada lugar confunde a Google y a los modelos de lenguaje sobre cual
 * es la buena, y eso es peor que una descripcion mediocre repetida igual en todos lados.
 *
 * Si cambia aca, cambia tambien en sponsorship_front_react/public/llms.txt y en el
 * index.html de la app.
 */
export const ORG_DESCRIPTION =
  "Marketplace argentino que conecta marcas con influencers, figuras públicas y creadores UGC. " +
  "Da la infraestructura para negociar, contratar y cobrar una campaña de publicidad; " +
  "no representa comercialmente a ninguna de las partes.";

/** Convierte una ruta relativa en absoluta contra SITE_URL. */
export function absUrl(path: string = "/"): string {
  if (/^https?:\/\//i.test(path)) return path;
  // "/" es la portada del blog: su canonical es SITE_URL pelado, sin barra al final, porque
  // Next sirve /blog y no /blog/ (trailingSlash esta en false).
  if (path === "/" || path === "") return SITE_URL;
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}
