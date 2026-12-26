import { mostrarSuscripcion } from "@/utils/suscripcion";
import type { Pillar } from "@/utils/mdx";
import FormularioSuscripcion from "./FormularioSuscripcion";

/** El pedido de mail. No aparece hasta que Brevo esté conectado: un formulario que no anota engaña. */
export default function Suscripcion({ pillar }: { pillar?: Pillar }) {
  if (!mostrarSuscripcion()) return null;
  return (
    <section className="mail" aria-labelledby="mail-titulo">
      <div>
        <h2 id="mail-titulo">Que los precios nuevos te lleguen por mail</h2>
        <p>Te escribimos cuando publicamos una guía, cambian los valores del mercado o hay novedades en Sponsorship.</p>
      </div>
      <FormularioSuscripcion inicial={pillar === "marcas" ? "marca" : "creador"} />
    </section>
  );
}
