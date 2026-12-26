import type { Metadata } from "next";
import Link from "next/link";
import Buscador from "@/components/blog/Buscador";
import Lista from "@/components/blog/Lista";
import BlogCTA from "@/components/blog/BlogCTA";
import JsonLd from "@/components/JsonLd";
import Calculadora from "@/components/herramientas/Calculadora";
import { getAllPostsMeta, getByPillar, PILLAR_LABELS, type Pillar } from "@/utils/mdx";
import { listaDeGuias } from "@/utils/schema";

export const metadata: Metadata = {
  title: { absolute: "Publicidad con influencers en Argentina: guías y calculadoras | Sponsorship" },
};

const ORDEN: Pillar[] = [
  "marcas", "influencers", "ugc", "pagos-seguridad", "figuras-publicas", "producto-comparativas",
];

/** Por dónde empezar según quién llega. Son slugs: si se borra una guía, desaparece de acá. */
const EMPEZAR = [
  {
    titulo: "Tengo una marca",
    slugs: [
      "cuanto-cuesta-una-campana-con-influencers",
      "donde-encontrar-influencers-para-tu-marca",
      "como-armar-un-brief-de-campana",
    ],
  },
  {
    titulo: "Creo contenido",
    slugs: [
      "cuanto-cobra-un-influencer-en-argentina",
      "cuanto-cobrar-por-un-video-ugc",
      "que-pasa-si-una-marca-no-paga",
    ],
  },
];

export default function Portada() {
  const todos = getAllPostsMeta();
  const de = (slug: string) => todos.find((p) => p.slug === slug);

  return (
    <>
      <JsonLd nodos={[listaDeGuias(todos)]} />

      <section className="ancho apertura">
        <div className="apertura__texto">
          <h1>Cuánto cobrar, qué firmar y cómo se paga una campaña</h1>
          <p className="bajada">
            Guías para marcas y creadores que trabajan publicidad en redes en Argentina. Los números
            de mercado llevan fuente y fecha.
          </p>
          <div className="empezar">
            {EMPEZAR.map((g) => (
              <div key={g.titulo}>
                <h2>{g.titulo}</h2>
                <ul>
                  {g.slugs.map(de).map((p) => p && (
                    <li key={p.slug}><Link href={p.url}>{p.corto}</Link></li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div>
          <h2 className="apertura__rotulo">Cuánto te queda en Sponsorship con cada plan</h2>
          <Calculadora desde="portada" />
        </div>
      </section>

      <section className="ancho guias" aria-labelledby="guias-titulo">
        <header className="guias__cabeza">
          <h2 id="guias-titulo">Todas las guías</h2>
          <Buscador />
        </header>
        {ORDEN.map((pilar) => {
          const posts = getByPillar(pilar);
          if (!posts.length) return null;
          return (
            <section key={pilar} className="grupo" data-grupo aria-labelledby={`g-${pilar}`}>
              <h3 id={`g-${pilar}`}><Link href={`/pilar/${pilar}`}>{PILLAR_LABELS[pilar]}</Link></h3>
              <Lista posts={posts} titulo="h4" />
            </section>
          );
        })}
      </section>

      <div className="ancho"><BlogCTA desde="portada-cierre" /></div>
    </>
  );
}
