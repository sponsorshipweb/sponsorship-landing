import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getAllPillars, getByPillar, PILLAR_LABELS, type Pillar } from "@/utils/mdx";
import { absUrl } from "@/utils/seo";
import { listaDeGuias, migas } from "@/utils/schema";
import JsonLd from "@/components/JsonLd";
import Breadcrumbs from "@/components/blog/Breadcrumbs";
import BlogCTA from "@/components/blog/BlogCTA";
import Lista from "@/components/blog/Lista";

export const dynamicParams = false;
export const generateStaticParams = () => getAllPillars().map((pillar) => ({ pillar }));

type Props = { params: { pillar: Pillar } };

const TEXTOS: Record<Pillar, { h1: string; bajada: string }> = {
  marcas: {
    h1: "Publicidad con influencers para marcas",
    bajada: "Cuánto cuesta, dónde encontrar creadores, cómo elegirlos y qué mirar cuando termina la campaña.",
  },
  influencers: {
    h1: "Trabajar con marcas siendo influencer",
    bajada: "Cuánto cobrar, cómo negociar y qué dejar por escrito antes de publicar.",
  },
  "figuras-publicas": {
    h1: "Publicidad para deportistas, artistas y figuras públicas",
    bajada: "Cómo ordenar propuestas de marcas cuando tu valor es tu trayectoria.",
  },
  ugc: {
    h1: "Contenido UGC: qué es y cómo cobrarlo",
    bajada: "Para quienes graban contenido para marcas sin tener que publicarlo en su cuenta.",
  },
  "pagos-seguridad": {
    h1: "Contratos, pagos y comisiones",
    bajada: "Qué tiene que decir el contrato, cuándo se paga y qué hacer si algo sale mal.",
  },
  "producto-comparativas": {
    h1: "Cómo funciona Sponsorship",
    bajada: "Los pasos, los planes con sus precios y en qué se diferencia de otras formas de trabajar.",
  },
};

export function generateMetadata({ params }: Props): Metadata {
  const t = TEXTOS[params.pillar];
  if (!t) return {};
  return { title: t.h1, description: t.bajada, alternates: { canonical: absUrl(`/pilar/${params.pillar}`) } };
}

export default function Pilar({ params }: Props) {
  const t = TEXTOS[params.pillar];
  if (!t) notFound();
  const posts = getByPillar(params.pillar);
  return (
    <div className="ancho pilar">
      <JsonLd
        nodos={[
          migas([
            { nombre: "Blog", ruta: "/" },
            { nombre: PILLAR_LABELS[params.pillar], ruta: `/pilar/${params.pillar}` },
          ]),
          listaDeGuias(posts),
        ]}
      />
      <header className="nota__cabeza">
        <Breadcrumbs items={[{ nombre: "Blog", ruta: "/" }]} />
        <h1>{t.h1}</h1>
        <p className="bajada">{t.bajada}</p>
      </header>
      <Lista posts={posts} titulo="h2" />
      <BlogCTA pillar={params.pillar} desde={`pilar-${params.pillar}`} />
    </div>
  );
}
