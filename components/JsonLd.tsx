/** Escapa "<" para que ningún texto pueda cerrar la etiqueta. */
export default function JsonLd({ nodos }: { nodos: object[] }) {
  const json = JSON.stringify({ "@context": "https://schema.org", "@graph": nodos });
  return (
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json.replace(/</g, "\\u003c") }} />
  );
}
