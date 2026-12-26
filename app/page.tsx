import type { Metadata } from "next";
import Link from "next/link";
import Buscador from "@/components/blog/Buscador";
import Lista from "@/components/blog/Lista";
import BlogCTA from "@/components/blog/BlogCTA";
import Suscripcion from "@/components/blog/Suscripcion";
import JsonLd from "@/components/JsonLd";
import Calculadora from "@/components/herramientas/Calculadora";
import { getAllPostsMeta, getByPillar, PILLAR_LABELS, type Pillar } from "@/utils/mdx";
import { listaDeGuias } from "@/utils/schema";
import { registerUrl } from "@/utils/seo";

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

const PASOS = [
  ["Se encuentran", "La marca publica lo que busca o explora perfiles. El creador se postula o recibe la propuesta."],
  ["Acuerdan", "Negocian piezas, fechas y precio. Cada versión queda guardada y con la final se firma el contrato."],
  ["Se paga", "Por Mercado Pago, directo a quien cobra. Todo al principio o por cada publicación."],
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

      <section className="ancho que-es" aria-labelledby="que-es-titulo">
        <div>
          <h2 id="que-es-titulo">Sponsorship junta a marcas y creadores, con contrato y pago en el mismo lugar</h2>
          <p>
            Crear la cuenta es gratis. La comisión se cobra solo cuando hay un contrato: de 10% a 5%,
            según el plan de quien cobra.
          </p>
          <p className="que-es__botones">
            <a className="btn" href={registerUrl("portada-marca", "marca")}>Busco creadores</a>
            <a className="btn btn--borde" href={registerUrl("portada-creador")}>Creo contenido</a>
          </p>
          <p><Link href="/como-usar-sponsorship">Cómo funciona, paso a paso</Link></p>
        </div>
        <ol>
          {PASOS.map(([titulo, texto]) => <li key={titulo}><h3>{titulo}</h3><p>{texto}</p></li>)}
        </ol>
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
              <div>
                <Lista posts={posts} titulo="h4" />
                {posts.length > 3 && (
                  <Link className="grupo__todas" href={`/pilar/${pilar}`}>Ver las {posts.length} guías</Link>
                )}
              </div>
            </section>
          );
        })}
      </section>

      <div className="ancho">
        <Suscripcion />
        <BlogCTA desde="portada-cierre" />
      </div>
    </>
  );
}
