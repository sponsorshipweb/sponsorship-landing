import type { Pillar } from "@/utils/mdx";
import FormularioSuscripcion from "./FormularioSuscripcion";

/**
 * El pedido de mail. Lo atiende el servidor de la app, que ya tiene la clave de Brevo y la IP
 * autorizada. Sin SUSCRIPCION_URL no aparece: un formulario que no anota engaña. Las páginas son
 * estáticas, así que después de cargarla en Netlify hay que volver a desplegar.
 */
export default function Suscripcion({ pillar }: { pillar?: Pillar }) {
  const url = process.env.SUSCRIPCION_URL;
  if (!url) return null;
  return (
    <section className="mail" aria-labelledby="mail-titulo">
      <div>
        <h2 id="mail-titulo">Que los precios nuevos te lleguen por mail</h2>
        <p>Te escribimos cuando publicamos una guía, cambian los valores del mercado o hay novedades en Sponsorship.</p>
      </div>
      <FormularioSuscripcion url={url} inicial={pillar === "marcas" ? "marca" : "creador"} />
    </section>
  );
}
