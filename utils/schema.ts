import { APP_URL, ORG_DESCRIPTION, absUrl } from "./seo";
import type { Post, PostFaq, PostMeta } from "./mdx";

/** Datos estructurados del blog. Cada función devuelve un nodo para meter en un @graph. */
export const ORG_ID = `${APP_URL}/#organization`;

export const organizacion = {
  "@type": "Organization",
  "@id": ORG_ID,
  name: "Sponsorship",
  url: APP_URL,
  description: ORG_DESCRIPTION,
  areaServed: { "@type": "Country", name: "Argentina" },
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "customer support",
    email: "sponsorship.web@gmail.com",
    availableLanguage: "es",
  },
};

export const sitio = {
  "@type": "WebSite",
  "@id": `${absUrl("/")}#website`,
  name: "Blog de Sponsorship",
  url: absUrl("/"),
  inLanguage: "es-AR",
  publisher: { "@id": ORG_ID },
};

export function migas(items: { nombre: string; ruta: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((i, n) => ({
      "@type": "ListItem",
      position: n + 1,
      name: i.nombre,
      item: absUrl(i.ruta),
    })),
  };
}

export function listaDeGuias(posts: PostMeta[]) {
  return {
    "@type": "ItemList",
    itemListElement: posts.map((p, n) => ({
      "@type": "ListItem",
      position: n + 1,
      name: p.title,
      url: absUrl(p.url),
    })),
  };
}

/** Solo si las preguntas están en pantalla. */
export function preguntas(faq?: PostFaq[]) {
  if (!faq?.length) return [];
  return [
    {
      "@type": "FAQPage",
      inLanguage: "es-AR",
      mainEntity: faq.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ];
}

export function articulo(post: Post, seccion: string, imagen: string) {
  return {
    "@type": "BlogPosting",
    "@id": `${absUrl(post.url)}#nota`,
    headline: post.title,
    description: post.tldr || post.excerpt,
    image: absUrl(imagen),
    datePublished: post.date,
    dateModified: post.updated || post.date,
    author: { "@type": "Organization", name: "Equipo de Sponsorship", url: APP_URL },
    publisher: { "@id": ORG_ID },
    isPartOf: { "@id": `${absUrl("/")}#website` },
    mainEntityOfPage: absUrl(post.url),
    articleSection: seccion,
    inLanguage: "es-AR",
    ...(post.fuentes?.length ? { citation: post.fuentes.map((f) => f.url) } : {}),
  };
}

export function herramienta(nombre: string, descripcion: string, ruta: string) {
  return {
    "@type": "WebApplication",
    name: nombre,
    description: descripcion,
    url: absUrl(ruta),
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    inLanguage: "es-AR",
    isAccessibleForFree: true,
    offers: { "@type": "Offer", price: "0", priceCurrency: "ARS" },
    publisher: { "@id": ORG_ID },
  };
}
