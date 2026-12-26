import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/blog/Breadcrumbs";
import BlogCTA from "@/components/blog/BlogCTA";
import PostFaq from "@/components/blog/PostFaq";
import JsonLd from "@/components/JsonLd";
import Cotizador from "@/components/herramientas/Cotizador";
import { absUrl } from "@/utils/seo";
import { herramienta, migas, preguntas } from "@/utils/schema";

const RUTA = "/cotizador-ugc";
const TITULO = "Cotizador de videos UGC en pesos";
const DESCRIPCION =
  "Calculá cuánto cobrar por videos UGC según tus horas, tus gastos y el uso en anuncios. Copiás la cotización y se la mandás a la marca.";

export const metadata: Metadata = {
  title: TITULO,
  description: DESCRIPCION,
  alternates: { canonical: absUrl(RUTA) },
  openGraph: {
    title: TITULO, description: DESCRIPCION, url: absUrl(RUTA), locale: "es_AR", siteName: "Sponsorship",
    images: [{ url: absUrl("/og/cotizador-ugc.png"), width: 1200, height: 630 }],
  },
};

const FAQ = [
  {
    q: "¿Cómo sé cuánto vale mi hora?",
    a: "Dividí lo que necesitás ganar por mes por las horas que de verdad podés facturar. Buscar clientes y responder mensajes también lleva horas, y esas no te las paga nadie: descontalas antes de dividir.",
  },
  {
    q: "¿Cuánto se recarga por el uso en anuncios?",
    a: "Una referencia publicada por El Día el 28 de noviembre de 2026 habla de entre 30% y 50% del precio base por los derechos de uso completos. Algunos creadores los incluyen en el precio.",
  },
  {
    q: "¿Tengo que usar Sponsorship para cotizar?",
    a: "No. La herramienta es gratis y no pide registro. La comisión que suma es la de Sponsorship: si vas a cobrar por otro lado, tenelo en cuenta.",
  },
];

export default function Pagina() {
  const camino = [{ nombre: "Blog", ruta: "/" }];
  return (
    <div className="ancho pilar">
      <JsonLd nodos={[herramienta(TITULO, DESCRIPCION, RUTA), migas([...camino, { nombre: TITULO, ruta: RUTA }]), ...preguntas(FAQ)]} />
      <header className="nota__cabeza">
        <Breadcrumbs items={camino} />
        <h1>¿Cuánto cobrar por tus videos UGC?</h1>
        <p className="bajada">Poné tus horas y tus gastos. Te da un precio y un texto para mandarle a la marca.</p>
      </header>
      <Cotizador />
      <div className="prosa prosa--suelta">
        <p>
          Si querés comparar tu número con referencias publicadas, están
          en <Link href="/cuanto-cobrar-por-un-video-ugc">cuánto cobrar por un video UGC</Link>.
        </p>
      </div>
      <PostFaq items={FAQ} />
      <BlogCTA pillar="ugc" desde="cotizador" />
    </div>
  );
}
