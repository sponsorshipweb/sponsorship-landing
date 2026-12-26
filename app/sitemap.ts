import type { MetadataRoute } from "next";
import { getAllPillars, getAllPostsMeta, getByPillar } from "@/utils/mdx";
import { absUrl } from "@/utils/seo";

/**
 * Solo páginas del blog. lastModified sale de la fecha de las notas y no de "ahora": si cada
 * publicación dijera que todo cambió, Google deja de creerle.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const fecha = (p: { updated?: string; date: string }) => p.updated || p.date;
  const ultima = (ps: { updated?: string; date: string }[]) => ps.map(fecha).sort().at(-1);
  const posts = getAllPostsMeta();
  return [
    { url: absUrl("/"), lastModified: ultima(posts) },
    { url: absUrl("/calculadora-de-comision"), lastModified: ultima(posts) },
    { url: absUrl("/cotizador-ugc"), lastModified: ultima(posts) },
    ...getAllPillars().map((p) => ({ url: absUrl(`/pilar/${p}`), lastModified: ultima(getByPillar(p)) })),
    ...posts.map((p) => ({ url: absUrl(p.url), lastModified: fecha(p) })),
  ];
}
