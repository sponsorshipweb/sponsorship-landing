import type { PostFaq as Faq } from "@/utils/mdx";

/**
 * Las preguntas del frontmatter. El FAQPage se emite desde la página con este mismo array, así el
 * marcado nunca declara preguntas que no estén en pantalla. Van abiertas: son respuestas cortas y
 * esconderlas obliga a hacer clic para leer dos líneas.
 */
export default function PostFaq({ items }: { items: Faq[] }) {
  if (!items?.length) return null;
  return (
    <section className="preguntas" aria-labelledby="preguntas-titulo">
      <h2 id="preguntas-titulo">Preguntas frecuentes</h2>
      <dl>
        {items.map((f) => (
          <div key={f.q}>
            <dt>{f.q}</dt>
            <dd>{f.a}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
